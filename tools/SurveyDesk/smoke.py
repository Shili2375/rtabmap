# Copyright (c) 2010-2026, Mathieu Labbe - IntRoLab - Universite de Sherbrooke
# All rights reserved.
#
# Redistribution and use in source and binary forms, with or without
# modification, are permitted provided that the following conditions are met:
#     * Redistributions of source code must retain the above copyright
#       notice, this list of conditions and the following disclaimer.
#     * Redistributions in binary form must reproduce the above copyright
#       notice, this list of conditions and the following disclaimer in the
#       documentation and/or other materials provided with the distribution.
#     * Neither the name of the Universite de Sherbrooke nor the
#       names of its contributors may be used to endorse or promote products
#       derived from this software without specific prior written permission.
#
# THIS SOFTWARE IS PROVIDED BY THE COPYRIGHT HOLDERS AND CONTRIBUTORS "AS IS" AND
# ANY EXPRESS OR IMPLIED WARRANTIES, INCLUDING, BUT NOT LIMITED TO, THE IMPLIED
# WARRANTIES OF MERCHANTABILITY AND FITNESS FOR A PARTICULAR PURPOSE ARE
# DISCLAIMED. IN NO EVENT SHALL THE COPYRIGHT HOLDER OR CONTRIBUTORS BE LIABLE FOR ANY
# DIRECT, INDIRECT, INCIDENTAL, SPECIAL, EXEMPLARY, OR CONSEQUENTIAL DAMAGES
# (INCLUDING, BUT NOT LIMITED TO, PROCUREMENT OF SUBSTITUTE GOODS OR SERVICES;
# LOSS OF USE, DATA, OR PROFITS; OR BUSINESS INTERRUPTION) HOWEVER CAUSED AND
# ON ANY THEORY OF LIABILITY, WHETHER IN CONTRACT, STRICT LIABILITY, OR TORT
# (INCLUDING NEGLIGENCE OR OTHERWISE) ARISING IN ANY WAY OUT OF THE USE OF THIS
# SOFTWARE, EVEN IF ADVISED OF THE POSSIBILITY OF SUCH DAMAGE.

"""Exercise the packaged UI and the external engine against an isolated database copy."""
import hashlib
import json
import shutil
import tempfile
import time
import traceback
from pathlib import Path


def verify(app, factory, source):
    result = {"ok":False}
    try:
        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp)
            db = root/"测试项目.db"
            shutil.copyfile(source,db)
            digest = hashlib.sha256(db.read_bytes()).digest()
            desk = factory(root/"config")
            desk.timer.stop()
            desk.problem = lambda text:result.update(error=str(text))

            def drain():
                start = time.monotonic()
                while desk.pending:
                    app.processEvents()
                    desk.tick()
                    if time.monotonic()-start>180:
                        raise TimeoutError(str(desk.pending))
                    time.sleep(.025)
                if "error" in result:
                    raise RuntimeError(result["error"])

            desk.add(db)
            drain()
            result["nodes"] = desk.info["total"]
            desk.monitor(db)
            desk.session = root/"input.csv"
            desk.session.write_text("1,-1,-1\n0,0.01,5.0\n")
            desk.tick()
            drain()
            if "跟踪丢失" not in desk.log.toPlainText() or "移动过快" not in desk.live.text():
                raise ValueError("monitor")
            desk.unwatch()
            desk.versions()
            desk.restore()
            drain()
            if desk.current==db:
                raise ValueError("restore")
            desk.enqueue(db)
            desk.enqueue(desk.current)
            desk.start_batch()
            drain()
            if len(desk.outputs)!=2:
                raise ValueError(str([desk.jobs.item(i).text() for i in range(2)]))
            desk.jobs.setCurrentRow(0)
            desk.edit_job()
            drain()
            desk.filter(True)
            drain()
            result["points"] = len(desk.view.points)
            result["ground"] = int(desk.view.ground.sum())
            desk.remove_ground()
            desk.undo()
            desk.filter(False)
            drain()
            result["after_filter"] = int(desk.view.active.sum())
            for i in range(4):
                desk.switch(i)
                app.processEvents()
                if desk.grab().isNull():
                    raise ValueError("render")
            result["outputs"] = len(desk.outputs)
            result["source_preserved"] = hashlib.sha256(db.read_bytes()).digest()==digest
            result["ok"] = result["source_preserved"] and result["points"]>0
            desk.close()
    except Exception:
        result["error"] = traceback.format_exc()
    dest = Path(tempfile.gettempdir())/"SurveyDesk-verification.json"
    dest.write_text(json.dumps(result,ensure_ascii=False,indent=2),encoding="utf8")
    return 0 if result["ok"] else 1
