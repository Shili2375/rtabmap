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
#include <QDir>
#include <QFile>
#include <QLineEdit>
#include <QSettings>
#include <QTableWidget>
#include <QTemporaryDir>
#include <QtTest/QtTest>
#ifdef Q_OS_WIN
#include <qt_windows.h>
#endif

namespace rtabmap {

class DatabaseToolsTest : public QObject
{
	Q_OBJECT

private:
	QTemporaryDir settings_;

	static QByteArray contents(const QString & path)
	{
		QFile file(path);
		return file.open(QIODevice::ReadOnly) ? file.readAll() : QByteArray();
	}

	static void writeFile(const QString & path, const QByteArray & data)
	{
		QFile file(path);
		QVERIFY(file.open(QIODevice::WriteOnly));
		QCOMPARE(file.write(data), qint64(data.size()));
	}

private Q_SLOTS:
	void initTestCase()
	{
		QVERIFY(settings_.isValid());
		QSettings::setPath(QSettings::IniFormat, QSettings::UserScope, settings_.path());
	}

	void failedSavePreservesDestination()
	{
		QTemporaryDir dir;
		QVERIFY(dir.isValid());
		const QString source = dir.filePath("missing.db");
		const QString target = dir.filePath("old.db");
		writeFile(target, "old map");
		QCOMPARE(saveClosedDatabase(source, target), SaveFailed);
		QCOMPARE(contents(target), QByteArray("old map"));
		writeFile(source, "");
		QCOMPARE(saveClosedDatabase(source, target), SaveFailed);
		QCOMPARE(contents(target), QByteArray("old map"));
		QCOMPARE(saveClosedDatabase(target, target), SaveFailed);
		QCOMPARE(contents(target), QByteArray("old map"));
	}

	void activeJournalPreservesBothFiles()
	{
		QTemporaryDir dir;
		QVERIFY(dir.isValid());
		const QString source = dir.filePath("new.db");
		const QString target = dir.filePath("old.db");
		writeFile(source, "new");
		writeFile(target, "old");
		const QStringList journals = QStringList() << source + "-journal" << target + "-wal" << target + "-shm";
		for(const QString & path : journals)
		{
			writeFile(path, "journal");
			QCOMPARE(saveClosedDatabase(source, target), SaveFailed);
			QCOMPARE(contents(source), QByteArray("new"));
			QCOMPARE(contents(target), QByteArray("old"));
			QVERIFY(QFile::remove(path));
		}
	}

	void saveAndReplace()
	{
		QTemporaryDir dir;
		QTemporaryDir other(QDir::currentPath() + "/test-save-XXXXXX");
		QVERIFY(dir.isValid() && other.isValid());
		const QString source = dir.filePath("rtabmap.tmp.db");
		const QByteArray data(2*1024*1024 + 7, 'a');
		const QStringList targets = QStringList() << dir.filePath("new.db") << dir.filePath("old.db") << other.filePath("old.db");
		for(const QString & target : targets)
		{
			writeFile(source, data);
			if(target.endsWith("old.db"))
			{
				writeFile(target, "previous");
			}
			QCOMPARE(saveClosedDatabase(source, target), Saved);
			QCOMPARE(contents(target), data);
			QVERIFY(!QFile::exists(source));
		}
	}

	void lockedDestinationPreservesBothFiles()
	{
#ifdef Q_OS_WIN
		QTemporaryDir dir;
		QTemporaryDir other(QDir::currentPath() + "/test-locked-XXXXXX");
		QVERIFY(dir.isValid() && other.isValid());
		const QString source = dir.filePath("rtabmap.tmp.db");
		const QString target = other.filePath(QString::fromUtf8("\xe5\x9c\xb0\xe5\x9b\xbe.db"));
		writeFile(source, "updated map");
		writeFile(target, "previous map");
		const QString native = QDir::toNativeSeparators(target);
		HANDLE lock = CreateFileW(reinterpret_cast<LPCWSTR>(native.utf16()), GENERIC_READ,
				FILE_SHARE_READ, 0, OPEN_EXISTING, FILE_ATTRIBUTE_NORMAL, 0);
		QVERIFY(lock != INVALID_HANDLE_VALUE);
		const DatabaseSaveResult result = saveClosedDatabase(source, target);
		CloseHandle(lock);
		QCOMPARE(result, SaveFailed);
		QCOMPARE(contents(target), QByteArray("previous map"));
		QCOMPARE(contents(source), QByteArray("updated map"));
		QCOMPARE(int(QDir(other.path()).entryList(QDir::Files | QDir::Hidden).size()), 1);
		QCOMPARE(saveClosedDatabase(source, target), Saved);
		QCOMPARE(contents(target), QByteArray("updated map"));
#else
		QSKIP("Windows file sharing semantics");
#endif
	}

	void historyFollowsOpenAction()
	{
		QTemporaryDir dir;
		QVERIFY(dir.isValid());
		QMenu file;
		QAction * open = file.addAction("Open");
		QString opened;
		RecentDatabases history(&file, open, [&](const QString & path){ opened = path; });
		for(int i=0; i<12; ++i)
		{
			const QString path = dir.filePath(QString("A&B%1.db").arg(i));
			writeFile(path, "map");
			history.remember(path);
		}
		const QString wanted = dir.filePath("A&B5.db");
		history.remember(wanted);
		const QString temporary = dir.filePath("rtabmap.tmp.db");
		writeFile(temporary, "temp");
		history.remember(temporary);
		QVERIFY(QMetaObject::invokeMethod(&history, "refresh"));
		QCOMPARE(int(history.actions().size()), 12); // ten paths, separator and clear
		QCOMPARE(history.actions().first()->data().toString(), wanted);
		QCOMPARE(history.actions().at(1)->data().toString(), dir.filePath("A&B11.db"));
		open->setEnabled(false);
		QVERIFY(!history.menuAction()->isEnabled());
		history.actions().first()->trigger();
		QVERIFY(opened.isEmpty());
		open->setEnabled(true);
		open->setVisible(false);
		QVERIFY(!history.menuAction()->isVisible());
		open->setVisible(true);
		history.actions().first()->trigger();
		QCOMPARE(opened, wanted);
		history.actions().last()->trigger();
		QVERIFY(QMetaObject::invokeMethod(&history, "refresh"));
		QCOMPARE(int(history.actions().size()), 1);
		QVERIFY(!history.actions().first()->isEnabled());
		QVERIFY(QFile::exists(wanted));
	}

	void filterAndApply()
	{
		const ParameterReview::Values current = {{"A/One","1"}, {"B/Two","2"}, {"C/Three","3"}};
		const ParameterReview::Values changes = {{"A/One","4"}, {"B/Two","5"}, {"C/Three","6"}};
		ParameterReview review(0, current, changes, {{"A/One","4"}}, {{"B/Two","5"}},
				[](const std::string & key){ return key == "B/Two" ? "noise threshold" : "other"; });
		QLineEdit * search = review.findChild<QLineEdit *>();
		QTableWidget * table = review.findChild<QTableWidget *>();
		QVERIFY(search && table);
		QCOMPARE(table->item(0, 3)->text(), QString("Argument"));
		QCOMPARE(table->item(1, 3)->text(), QString("Database"));
		QCOMPARE(table->item(2, 3)->text(), QString("Default"));
		search->setText("NOISE");
		QTest::keyClick(search, Qt::Key_Return);
		QVERIFY(review.result() != QDialog::Accepted);
		QVERIFY(table->isRowHidden(0) && !table->isRowHidden(1) && table->isRowHidden(2));
		QVERIFY(QMetaObject::invokeMethod(&review, "deselectVisible"));
		search->setText("A/one");
		QCOMPARE(table->currentRow(), 0);
		search->setText("6");
		QCOMPARE(table->currentRow(), 2);
		search->setText("missing");
		QCOMPARE(table->currentRow(), -1);
		search->clear();
		review.reject();
		QVERIFY(review.selection().empty());
		review.accept();
		const ParameterReview::Values expected = {{"A/One","4"}, {"C/Three","6"}};
		QVERIFY(review.selection() == expected);
	}
};

} // namespace rtabmap

QTEST_MAIN(rtabmap::DatabaseToolsTest)
#include "test_database_tools.moc"
