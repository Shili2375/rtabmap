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

"""CPU point preview, hit testing and editing tools."""
import math
from pathlib import Path

import numpy as np
from PySide6.QtCore import Qt, Signal, QRectF, QPointF
from PySide6.QtGui import QPainter, QColor, QImage, QPen, QPolygonF
from PySide6.QtWidgets import QWidget
from survey import area


class CloudView(QWidget):
    changed = Signal(str)
    measured = Signal(str)

    def __init__(self):
        super().__init__()
        self.setMinimumSize(410,300)
        self.points = self.previous = self.ground = None
        self.mode = "旋转"
        self.limit = 180000
        self.drag = None
        self.samples = []
        self.image = None
        self.cache = None

    def load(self,path,data):
        self.path = Path(path)
        self.points,self.colors = data
        self.active = np.ones(len(self.points),bool)
        self.ground = None
        self.previous = None
        low,high = self.points.min(0),self.points.max(0)
        self.center = (low+high)/2
        self.span = max(.01,np.linalg.norm(high-low))
        self.reset_camera()

    def reset_camera(self):
        self.yaw,self.pitch = 0.,0.
        self.zoom = 1.
        self.pan = np.zeros(2)
        self.samples = []
        self.invalidate()

    def invalidate(self):
        self.image = None
        self.update()

    def project(self, p):
        c,s = math.cos(self.yaw),math.sin(self.yaw)
        v,w = math.cos(self.pitch),math.sin(self.pitch)
        rot = np.array(((c,-s,0),(-v*s,-v*c,w),(w*s,w*c,v)),dtype="f4")
        xyz = (p-self.center)@rot.T
        xyz[:,:2] *= min(self.width(),self.height())*self.zoom/self.span
        xyz[:,:2] += np.array((self.width(),self.height()))/2+self.pan
        return xyz

    def render(self):
        w,h = self.width(),self.height()
        idx = np.flatnonzero(self.active)
        stride = max(1,math.ceil(len(idx)/self.limit))
        chosen = idx[::stride]
        p = self.project(self.points[chosen])
        x,y = p[:,0].round().astype(int),p[:,1].round().astype(int)
        ok = (x>=0)&(x<w)&(y>=0)&(y<h)
        ids = np.flatnonzero(ok)
        ids = ids[np.argsort(p[ids,2])]
        pix = np.full((h,w),-1,np.int32)
        pix[y[ids],x[ids]] = chosen[ids]
        self.cache = pix
        img = np.full((h,w,3),(18,34,48),np.uint8)
        yy,xx = np.nonzero(pix>=0)
        k = pix[yy,xx]
        if self.colors is None:
            z = np.clip(.5+(self.points[k,2]-self.center[2])/self.span,0,1)
            rgb = np.column_stack((45+200*z,225-z*50,240-150*z)).astype('u1')
        else:
            rgb = self.colors[k].copy()
        if self.ground is not None:
            rgb[self.ground[k]] = (55,233,165)
        img[yy,np.minimum(xx+1,w-1)] = rgb
        img[np.minimum(yy+1,h-1),xx] = rgb
        img[yy,xx] = rgb
        self.image = QImage(img.data,w,h,w*3,QImage.Format_RGB888).copy()
        self.changed.emit(f"保留 {len(idx):,} / {len(self.points):,} 点　·　预览 {len(chosen):,} 点　·　缩放 {self.zoom:.1f}×")

    def paintEvent(self,e):
        p = QPainter(self)
        p.fillRect(self.rect(),QColor("#122230"))
        if self.points is None:
            p.setPen(QColor("#c8e3e3"))
            p.drawText(self.rect(),Qt.AlignCenter,"打开 PLY 点云，或在批量任务中导出点云")
            return
        if self.image is None or self.image.size()!=self.size():
            self.render()
        p.drawImage(0,0,self.image)
        p.setRenderHint(QPainter.Antialiasing)
        p.setPen(QPen(QColor("#ffb452"),2))
        if self.drag and self.mode.startswith("框选"):
            p.drawRect(QRectF(*self.drag).normalized())
        if self.samples:
            uv = self.project(np.asarray(self.samples))
            line = QPolygonF([QPointF(float(x),float(y)) for x,y,_ in uv])
            for pt in line:
                p.drawEllipse(pt,4,4)
            if self.mode=="面积" and len(line)>2:
                p.drawPolygon(line)
            else:
                p.drawPolyline(line)

    def wheelEvent(self,e):
        if self.points is not None:
            self.zoom = min(100,max(.1,self.zoom*1.2**(e.angleDelta().y()/120)))
            self.invalidate()

    def edit(self,mask):
        if not mask.any():
            self.changed.emit("操作将清空点云，已取消")
            return
        self.previous = self.active
        self.active = mask
        self.samples = []
        self.ground = None
        self.invalidate()

    def mousePressEvent(self,e):
        if self.points is None:
            return
        if e.button()==Qt.LeftButton and self.mode in ("距离","面积"):
            if self.image is None:
                self.render()
            x,y = e.position().toPoint().toTuple()
            top,left = max(0,y-9),max(0,x-9)
            yy,xx = np.nonzero(self.cache[top:y+10,left:x+10]>=0)
            if not len(xx):
                self.changed.emit("附近没有显示点，请放大或提高预览密度")
                return
            i = np.argmin((xx+left-x)**2+(yy+top-y)**2)
            self.samples.append(self.points[self.cache[yy[i]+top,xx[i]+left]].copy())
            if self.mode=="距离" and len(self.samples)==2:
                self.finish()
            else:
                self.changed.emit(f"已选 {len(self.samples)} 个点，面积测量请按边界顺序选点后点击完成")
            self.update()
        else:
            self.drag = (e.position(),e.position())

    def finish(self):
        if self.mode=="距离" and len(self.samples)==2:
            result = f"三维距离 {math.dist(*self.samples):.3f} m"
        elif self.mode=="面积" and len(self.samples)>=3:
            result = f"水平投影面积 {area(self.samples):.3f} m²"
        else:
            self.changed.emit("距离需两点，面积至少三点")
            return
        self.measured.emit(self.path.name+" · "+result)
        self.samples = []
        self.update()

    def mouseMoveEvent(self,e):
        if not self.drag:
            return
        a,b = self.drag
        delta = e.position()-b
        if e.buttons() & Qt.RightButton:
            self.pan += [delta.x(),delta.y()]
        elif self.mode=="旋转":
            self.yaw += delta.x()*.009
            self.pitch += delta.y()*.009
        else:
            self.drag = a,e.position()
            self.update()
            return
        self.drag = e.position(),e.position()
        self.invalidate()

    def mouseReleaseEvent(self,e):
        if self.drag and self.mode.startswith("框选") and e.button()==Qt.LeftButton:
            rect = QRectF(self.drag[0],e.position()).normalized()
            if rect.width()>3 and rect.height()>3:
                mask = self.active.copy()
                for i in range(0,len(mask),100000):
                    x,y,_ = self.project(self.points[i:i+100000]).T
                    inside = (x>=rect.left())&(x<=rect.right())&(y>=rect.top())&(y<=rect.bottom())
                    mask[i:i+len(x)] &= inside if self.mode=="框选保留" else ~inside
                self.edit(mask)
        self.drag = None
        self.update()
