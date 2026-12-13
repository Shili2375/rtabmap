/*
Copyright (c) 2010-2026, Mathieu Labbe - IntRoLab - Universite de Sherbrooke
All rights reserved.

Redistribution and use in source and binary forms, with or without
modification, are permitted provided that the following conditions are met:
    * Redistributions of source code must retain the above copyright
      notice, this list of conditions and the following disclaimer.
    * Redistributions in binary form must reproduce the above copyright
      notice, this list of conditions and the following disclaimer in the
      documentation and/or other materials provided with the distribution.
    * Neither the name of the Universite de Sherbrooke nor the
      names of its contributors may be used to endorse or promote products
      derived from this software without specific prior written permission.

THIS SOFTWARE IS PROVIDED BY THE COPYRIGHT HOLDERS AND CONTRIBUTORS "AS IS" AND
ANY EXPRESS OR IMPLIED WARRANTIES, INCLUDING, BUT NOT LIMITED TO, THE IMPLIED
WARRANTIES OF MERCHANTABILITY AND FITNESS FOR A PARTICULAR PURPOSE ARE
DISCLAIMED. IN NO EVENT SHALL THE COPYRIGHT HOLDER OR CONTRIBUTORS BE LIABLE FOR ANY
DIRECT, INDIRECT, INCIDENTAL, SPECIAL, EXEMPLARY, OR CONSEQUENTIAL DAMAGES
(INCLUDING, BUT NOT LIMITED TO, PROCUREMENT OF SUBSTITUTE GOODS OR SERVICES;
LOSS OF USE, DATA, OR PROFITS; OR BUSINESS INTERRUPTION) HOWEVER CAUSED AND
ON ANY THEORY OF LIABILITY, WHETHER IN CONTRACT, STRICT LIABILITY, OR TORT
(INCLUDING NEGLIGENCE OR OTHERWISE) ARISING IN ANY WAY OUT OF THE USE OF THIS
SOFTWARE, EVEN IF ADVISED OF THE POSSIBILITY OF SUCH DAMAGE.
*/

#include "DatabaseTools.h"

#include <QAction>
#include <QCoreApplication>
#include <QDialogButtonBox>
#include <QDir>
#include <QFileInfo>
#include <QHeaderView>
#include <QLabel>
#include <QLineEdit>
#include <QMessageBox>
#include <QPushButton>
#include <QSettings>
#include <QShortcut>
#include <QTableWidget>
#include <QTemporaryFile>
#include <QVBoxLayout>
#ifdef Q_OS_WIN
#include <qt_windows.h>
#else
#include <cerrno>
#include <cstdio>
#endif

namespace rtabmap {
namespace {

bool hasJournal(const QString & path)
{
	return QFile::exists(path + "-wal") || QFile::exists(path + "-shm") || QFile::exists(path + "-journal");
}

// The OS can replace a file in one operation on the same volume. In
// particular, never let Windows fall back to an in-place copy.
bool replaceFile(const QString & source, const QString & target, bool & crossDevice)
{
#ifdef Q_OS_WIN
	const QString from = QDir::toNativeSeparators(source);
	const QString to = QDir::toNativeSeparators(target);
	if(MoveFileExW(reinterpret_cast<LPCWSTR>(from.utf16()), reinterpret_cast<LPCWSTR>(to.utf16()),
			MOVEFILE_REPLACE_EXISTING))
	{
		return true;
	}
	crossDevice = GetLastError() == ERROR_NOT_SAME_DEVICE;
#else
	if(std::rename(QFile::encodeName(source).constData(), QFile::encodeName(target).constData()) == 0)
	{
		return true;
	}
	crossDevice = errno == EXDEV;
#endif
	return false;
}

// Destroy the QTemporaryFile before replacing the target. Its close()
// alone can retain a Windows handle that prevents renaming the file.
QString stageCopy(const QString & source, const QString & folder, qint64 size)
{
	QFile input(source);
	QTemporaryFile staged(folder + "/.rtabmap-XXXXXX");
	if(!input.open(QIODevice::ReadOnly) || !staged.open())
	{
		return QString();
	}
	QByteArray buffer(1024 * 1024, 0);
	qint64 bytes;
	while((bytes = input.read(buffer.data(), buffer.size())) > 0)
	{
		if(staged.write(buffer.constData(), bytes) != bytes)
		{
			return QString();
		}
	}
	if(bytes < 0 || staged.pos() != size || !staged.flush())
	{
		return QString();
	}
	input.close();
	const QString stagedPath = staged.fileName();
	staged.close();
	if(staged.error() != QFile::NoError)
	{
		return QString();
	}
	staged.setAutoRemove(false);
	return stagedPath;
}

const char historyKey[] = "RecentDatabases/paths";
const int historyLimit = 10;

QStringList recentPaths()
{
	QSettings settings(QSettings::IniFormat, QSettings::UserScope, "RTAB-Map", "DatabaseHistory");
	settings.sync();
	return settings.value(historyKey).toStringList().mid(0, historyLimit);
}

void writePaths(const QStringList & list)
{
	QSettings settings(QSettings::IniFormat, QSettings::UserScope, "RTAB-Map", "DatabaseHistory");
	settings.setValue(historyKey, QStringList(list.mid(0, historyLimit)));
}

} // namespace

DatabaseSaveResult saveClosedDatabase(const QString & source, const QString & target)
{
	const QFileInfo from(source);
	const QFileInfo to(target);
	if(!from.isFile() || from.size() == 0 || from.isSymLink() || target.isEmpty() ||
			to.isSymLink() || (to.exists() && (!to.isFile() || to == from)) ||
			hasJournal(source) || hasJournal(target))
	{
		return SaveFailed;
	}

	bool crossDevice = false;
	if(replaceFile(source, target, crossDevice))
	{
		return Saved;
	}
	if(!crossDevice)
	{
		return SaveFailed;
	}

	// Stage cross-volume saves beside the destination. An interrupted or
	// short copy must leave both the original and the old map untouched.
	const QString stagedPath = stageCopy(source, to.absolutePath(), from.size());
	if(stagedPath.isEmpty())
	{
		return SaveFailed;
	}
	if(hasJournal(source) || hasJournal(target) || !replaceFile(stagedPath, target, crossDevice))
	{
		QFile::remove(stagedPath);
		return SaveFailed;
	}
	return QFile::remove(source) ? Saved : SavedWithTemporaryCopy;
}

RecentDatabases::RecentDatabases(QMenu * fileMenu, QAction * openAction,
		const std::function<void(const QString &)> & open) :
	QMenu(tr("Recent databases"), fileMenu),
	openAction_(openAction),
	open_(open)
{
	const QList<QAction *> actions = fileMenu->actions();
	fileMenu->insertMenu(actions.value(actions.indexOf(openAction) + 1), this);
	connect(openAction, SIGNAL(changed()), this, SLOT(syncAction()));
	connect(this, SIGNAL(aboutToShow()), this, SLOT(refresh()));
	connect(this, SIGNAL(triggered(QAction*)), this, SLOT(activate(QAction*)));
	syncAction();
}

void RecentDatabases::syncAction()
{
	menuAction()->setVisible(openAction_->isVisible());
	menuAction()->setEnabled(openAction_->isEnabled());
}

void RecentDatabases::remember(const QString & path)
{
	const QFileInfo file(path);
	if(!file.isFile() || file.fileName() == "rtabmap.tmp.db" || file.suffix() != "db")
	{
		return;
	}
	const QString absolute = file.absoluteFilePath();
	QStringList paths = recentPaths();
	for(int i=paths.size()-1; i>=0; --i)
	{
#ifdef Q_OS_WIN
		if(paths.at(i).compare(absolute, Qt::CaseInsensitive) == 0)
#else
		if(paths.at(i) == absolute)
#endif
		{
			paths.removeAt(i);
		}
	}
	paths.prepend(absolute);
	writePaths(paths);
}

void RecentDatabases::refresh()
{
	clear();
	const QStringList paths = recentPaths();
	if(paths.isEmpty())
	{
		addAction(tr("No recent databases"))->setEnabled(false);
		return;
	}
	// Avoid filesystem queries on disconnected drives when opening the menu.
	for(int i=0; i<paths.size(); ++i)
	{
		const QFileInfo file(paths.at(i));
		QString text = file.fileName() + "    " + QDir::toNativeSeparators(file.absolutePath());
		QAction * action = addAction(QString("&%1  ").arg((i+1)%10) + text.replace("&", "&&"));
		action->setData(paths.at(i));
	}
	addSeparator();
	addAction(tr("Clear history"));
}

void RecentDatabases::activate(QAction * action)
{
	if(!openAction_->isEnabled() || !openAction_->isVisible() || !action->isEnabled() || action->isSeparator())
	{
		return;
	}
	const QString path = action->data().toString();
	if(path.isEmpty())
	{
		writePaths(QStringList());
	}
	else if(!QFileInfo(path).isFile())
	{
		if(QMessageBox::question(parentWidget(), tr("Database unavailable"),
				tr("Cannot find %1. Remove it from the history?").arg(QDir::toNativeSeparators(path)),
				QMessageBox::Yes | QMessageBox::No, QMessageBox::No) == QMessageBox::Yes)
		{
			QStringList paths = recentPaths();
			paths.removeAll(path);
			writePaths(paths);
		}
	}
	else
	{
		open_(path);
	}
}

ParameterReview::ParameterReview(QWidget * parent, const Values & current, const Values & changes,
		const Values & arguments, const Values & stored,
		const std::function<std::string(const std::string &)> & describe) :
	QDialog(parent),
	search_(new QLineEdit(this)),
	table_(new QTableWidget(int(changes.size()), 4, this)),
	count_(new QLabel(this)),
	description_(new QLabel(this)),
	changes_(changes)
{
	setWindowTitle(tr("Review parameter changes"));
	QVBoxLayout * layout = new QVBoxLayout(this);
	QLabel * hint = new QLabel(tr("Choose which values to use when opening this database. Unchecked parameters keep their current values."), this);
	hint->setWordWrap(true);
	layout->addWidget(hint);
	QHBoxLayout * filters = new QHBoxLayout();
	search_->setPlaceholderText(tr("Search parameters, descriptions or values"));
#if QT_VERSION >= QT_VERSION_CHECK(5, 2, 0)
	search_->setClearButtonEnabled(true);
#endif
	QShortcut * find = new QShortcut(QKeySequence::Find, this);
	connect(find, SIGNAL(activated()), search_, SLOT(setFocus()));
	connect(find, SIGNAL(activated()), search_, SLOT(selectAll()));
	filters->addWidget(search_, 1);
	QPushButton * all = new QPushButton(tr("Select visible"), this);
	QPushButton * none = new QPushButton(tr("Deselect visible"), this);
	filters->addWidget(all);
	filters->addWidget(none);
	layout->addLayout(filters);

	table_->setHorizontalHeaderLabels(QStringList() << tr("Parameter") << tr("Current value") << tr("New value") << tr("Source"));
	table_->verticalHeader()->hide();
	table_->horizontalHeader()->setStretchLastSection(true);
	table_->setAlternatingRowColors(true);
	table_->setSelectionBehavior(QAbstractItemView::SelectRows);
	table_->setSelectionMode(QAbstractItemView::SingleSelection);
	table_->setEditTriggers(QAbstractItemView::NoEditTriggers);
	const int em = fontMetrics().height();
	table_->verticalHeader()->setDefaultSectionSize(em + 12);
	table_->setColumnWidth(0, 17*em);
	table_->setColumnWidth(1, 8*em);
	table_->setColumnWidth(2, 8*em);
	int row = 0;
	for(Values::const_iterator it=changes.begin(); it!=changes.end(); ++it, ++row)
	{
		const QString key = QString::fromStdString(it->first);
		QString description = QCoreApplication::translate("ParameterDescriptions", it->first.c_str());
		if(description == key)
		{
			description = QString::fromStdString(describe(it->first));
		}
		QTableWidgetItem * item = new QTableWidgetItem(key);
		item->setCheckState(Qt::Checked);
		item->setToolTip(description);
		table_->setItem(row, 0, item);
		table_->setItem(row, 1, new QTableWidgetItem(QString::fromStdString(current.at(it->first))));
		table_->setItem(row, 2, new QTableWidgetItem(QString::fromStdString(it->second)));
		table_->setItem(row, 3, new QTableWidgetItem(arguments.count(it->first) ? tr("Argument") :
				(stored.count(it->first) ? tr("Database") : tr("Default"))));
		for(int col=1; col<=2; ++col)
		{
			table_->item(row, col)->setToolTip(table_->item(row, col)->text());
		}
	}
	layout->addWidget(table_, 1);
	description_->setWordWrap(true);
	description_->setTextFormat(Qt::PlainText);
	description_->setTextInteractionFlags(Qt::TextSelectableByMouse);
	description_->setMinimumHeight(3*em);
	layout->addWidget(description_);
	QHBoxLayout * footer = new QHBoxLayout();
	footer->addWidget(count_, 1);
	QDialogButtonBox * buttons = new QDialogButtonBox(this);
	apply_ = buttons->addButton(tr("Apply selected"), QDialogButtonBox::AcceptRole);
	buttons->addButton(tr("Keep current values"), QDialogButtonBox::RejectRole);
	footer->addWidget(buttons);
	layout->addLayout(footer);
	connect(buttons, SIGNAL(accepted()), this, SLOT(accept()));
	connect(buttons, SIGNAL(rejected()), this, SLOT(reject()));
	connect(all, SIGNAL(clicked()), this, SLOT(selectVisible()));
	connect(none, SIGNAL(clicked()), this, SLOT(deselectVisible()));
	connect(search_, SIGNAL(textChanged(QString)), this, SLOT(filterRows()));
	connect(table_, SIGNAL(itemChanged(QTableWidgetItem*)), this, SLOT(updateCount()));
	connect(table_, SIGNAL(itemSelectionChanged()), this, SLOT(showDescription()));
	resize(45*em, 28*em);
	filterRows();
	search_->setFocus();
}

void ParameterReview::showDescription()
{
	const int row = table_->currentRow();
	description_->setText(row >= 0 ? table_->item(row, 0)->toolTip() : tr("No matching parameters"));
}

void ParameterReview::filterRows()
{
	const QString query = search_->text().trimmed();
	int first = -1;
	for(int row=0; row<table_->rowCount(); ++row)
	{
		bool match = table_->item(row, 0)->toolTip().contains(query, Qt::CaseInsensitive);
		for(int col=0; !match && col<table_->columnCount(); ++col)
		{
			match = table_->item(row, col)->text().contains(query, Qt::CaseInsensitive);
		}
		table_->setRowHidden(row, !match);
		if(match && first < 0)
		{
			first = row;
		}
	}
	table_->setCurrentCell(first, 0);
	showDescription();
	updateCount();
}

void ParameterReview::updateCount()
{
	int visible = 0;
	int checked = 0;
	for(int row=0; row<table_->rowCount(); ++row)
	{
		visible += !table_->isRowHidden(row);
		checked += table_->item(row, 0)->checkState() == Qt::Checked;
	}
	// Enter in the search box should not apply hidden rows.
	apply_->setDefault(search_->text().isEmpty());
	count_->setText(tr("%1 shown / %2 total, %3 selected").arg(visible).arg(table_->rowCount()).arg(checked));
	apply_->setEnabled(checked > 0);
}

void ParameterReview::checkVisible(Qt::CheckState state)
{
	table_->blockSignals(true);
	for(int row=0; row<table_->rowCount(); ++row)
	{
		if(!table_->isRowHidden(row))
		{
			table_->item(row, 0)->setCheckState(state);
		}
	}
	table_->blockSignals(false);
	updateCount();
}

void ParameterReview::selectVisible() { checkVisible(Qt::Checked); }
void ParameterReview::deselectVisible() { checkVisible(Qt::Unchecked); }

ParameterReview::Values ParameterReview::selection() const
{
	Values selected;
	if(result() == QDialog::Accepted)
	{
		for(int row=0; row<table_->rowCount(); ++row)
		{
			QTableWidgetItem * key = table_->item(row, 0);
			if(key->checkState() == Qt::Checked)
			{
				const std::string name = key->text().toStdString();
				selected[name] = changes_.at(name);
			}
		}
	}
	return selected;
}

} // namespace rtabmap
