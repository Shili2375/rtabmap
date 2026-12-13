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

#ifndef RTABMAP_DATABASETOOLS_H_
#define RTABMAP_DATABASETOOLS_H_

#include <QDialog>
#include <QMenu>
#include <functional>
#include <map>
#include <string>

class QLabel;
class QLineEdit;
class QPushButton;
class QTableWidget;

namespace rtabmap {

// Move a closed database without deleting a previous destination first.
enum DatabaseSaveResult { SaveFailed, Saved, SavedWithTemporaryCopy };
DatabaseSaveResult saveClosedDatabase(const QString & source, const QString & target);

class RecentDatabases : public QMenu
{
	Q_OBJECT
public:
	RecentDatabases(QMenu * fileMenu, QAction * openAction, const std::function<void(const QString &)> & open);
	static void remember(const QString & path);

private Q_SLOTS:
	void syncAction();
	void refresh();
	void activate(QAction * action);

private:
	QAction * openAction_;
	std::function<void(const QString &)> open_;
};

class ParameterReview : public QDialog
{
	Q_OBJECT
public:
	typedef std::map<std::string, std::string> Values;
	ParameterReview(QWidget * parent, const Values & current, const Values & changes,
			const Values & arguments, const Values & stored,
			const std::function<std::string(const std::string &)> & describe);
	Values selection() const;

private Q_SLOTS:
	void filterRows();
	void updateCount();
	void selectVisible();
	void deselectVisible();
	void showDescription();

private:
	void checkVisible(Qt::CheckState state);
	QLineEdit * search_;
	QTableWidget * table_;
	QLabel * count_;
	QLabel * description_;
	QPushButton * apply_;
	Values changes_;
};

} // namespace rtabmap

#endif
