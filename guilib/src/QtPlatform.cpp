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

#include "rtabmap/gui/QtPlatform.h"

#include <QApplication>
#include <QCoreApplication>
#include <QFont>
#include <QFontDatabase>
#include <QFontMetrics>
#include <QLibraryInfo>
#include <QResource>
#include <QString>
#include <QStringList>
#include <QTranslator>

static void initGuiResources()
{
	Q_INIT_RESOURCE(GuiLib);
}

static bool installTranslation(QCoreApplication & app, const QString & name, const QString & directory)
{
	QTranslator * translator = new QTranslator(&app);
	if(translator->load(name, directory) && app.installTranslator(translator))
	{
		return true;
	}
	delete translator;
	return false;
}

namespace rtabmap {

void installGuiTranslations(QCoreApplication & app)
{
	if(qgetenv("RTABMAP_LANGUAGE").toLower() == "en")
	{
		return;
	}

	initGuiResources();

#if QT_VERSION >= QT_VERSION_CHECK(6, 0, 0)
	const QString qtTranslations = QLibraryInfo::path(QLibraryInfo::TranslationsPath);
#else
	const QString qtTranslations = QLibraryInfo::location(QLibraryInfo::TranslationsPath);
#endif
#if QT_VERSION >= QT_VERSION_CHECK(5, 0, 0)
	installTranslation(app, QString::fromLatin1("qtbase_zh_CN"), qtTranslations);
#else
	installTranslation(app, QString::fromLatin1("qt_zh_CN"), qtTranslations);
#endif

	if(installTranslation(app, QString::fromLatin1("rtabmap_zh_CN.qm"),
			QString::fromLatin1(":/rtabmap/translations")))
	{
#if QT_VERSION >= QT_VERSION_CHECK(5, 2, 0)
		// Native file dialogs use the operating system's language.
		app.setAttribute(Qt::AA_DontUseNativeDialogs);
#endif

		if(qobject_cast<QApplication *>(&app))
		{
			QFont font = QApplication::font();
			if(!QFontMetrics(font).inFont(QChar(0x4e2d)))
			{
				const int id = QFontDatabase::addApplicationFont(QString::fromLatin1(":/rtabmap/translations/rtabmap-zh.ttf"));
				const QStringList families = QFontDatabase::applicationFontFamilies(id);
				if(!families.isEmpty())
				{
					font.setFamily(families.front());
					QApplication::setFont(font);
				}
			}
		}
	}
}

} // namespace rtabmap
