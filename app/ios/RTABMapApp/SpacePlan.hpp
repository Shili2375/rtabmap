#pragma once

#include <algorithm>
#include <cmath>
#include <cstdint>
#include <map>
#include <ostream>
#include <random>
#include <vector>

// Coordinates in metres, Z up. No synthetic room closure or Manhattan prior.
namespace spaceplan {
struct Pixel {
    float x=0,y=0,z=0;
    int r=0,g=0,b=0;
    bool valid=false;
};
struct View { float x,y,z; };
struct Hit {
    float x,y,z;
    int frame;
    bool vertical, horizontal, structure;
};
struct Support {
    int first=-1, count=0;
    bool diverse=false;
    void add(int i,const std::vector<View>& views) {
        ++count;
        if(first<0) first=i;
        auto a=views[first], b=views[i];
        if(std::hypot(a.x-b.x,a.y-b.y)>.12) diverse=true;
    }
    bool strong() const { return diverse && count>=4; }
};
struct Cell {
    Support body, high, through, low;
    float top=-10000, bottom=10000;
    bool wall() const { return body.strong() && top-bottom>1.05f; }
};
struct Edge { float x,y,u,v,height; int kind; }; // 0 wall, 1 opening, 2 unknown
struct Model {
    std::vector<View> views;
    std::vector<Hit> hits;
    std::vector<Pixel> raw;
    std::vector<Edge> edges;
    std::vector<std::pair<int,int>> floorCells;
    float floor=0;
    bool hasFloor=false;
    int masked=0;

    // Grow RGB regions only across continuous depth. A low patch separated
    // from the upper wall (e.g. a headboard) cannot vote for a wall plane.
    void frame(View eye,const std::vector<Pixel>& p,int w,int h,bool visual) {
        int id=int(views.size());
        views.push_back(eye);
        std::vector<unsigned char> labels(p.size(),0);
        std::vector<int> region;
        if(visual) for(int k=0;k<w*h;++k) {
            if(!p[k].valid || labels[k]) continue;
            region.clear();
            region.push_back(k);
            labels[k]=1;
            float hi=p[k].z,lo=hi;
            for(size_t i=0;i<region.size();++i) {
                int a=region[i];
                hi=std::max(hi,p[a].z);
                lo=std::min(lo,p[a].z);
                for(int b:{a-1,a+1,a-w,a+w}) {
                    if(b<0 || b>=w*h || std::abs(a%w-b%w)>1 || !p[b].valid || labels[b]) continue;
                    auto &s=p[a], &t=p[b];
                    int color=std::abs(s.r-t.r)+std::abs(s.g-t.g)+std::abs(s.b-t.b);
                    if(color>85 || std::hypot(s.x-t.x,s.y-t.y)>.14 || std::abs(s.z-t.z)>.14) continue;
                    labels[b]=1;
                    region.push_back(b);
                }
            }
            if(region.size()>=12 && (hi>eye.z+.12f || hi-lo>1.25f))
                for(int a:region) labels[a]=2;
        }
        for(int k=0;k<w*h;++k) {
            const auto &a=p[k];
            if(!a.valid) continue;
            if(k%5==0) raw.push_back(a);
            bool upright=false,flat=false;
            if(k%w+1<w && k+w<w*h && p[k+1].valid && p[k+w].valid) {
                auto b=p[k+1],c=p[k+w];
                float x=b.x-a.x,y=b.y-a.y,z=b.z-a.z;
                float u=c.x-a.x,v=c.y-a.y,t=c.z-a.z;
                float nx=y*t-z*v,ny=z*u-x*t,nz=x*v-y*u;
                float n=std::sqrt(nx*nx+ny*ny+nz*nz);
                if(n>1e-6f && x*x+y*y+z*z<.05f && u*u+v*v+t*t<.05f) {
                    flat=std::abs(nz)>.94f*n;
                    upright=std::abs(nz)<.32f*n;
                }
            }
            if(visual && upright && labels[k]!=2) ++masked;
            hits.push_back({a.x,a.y,a.z,id,upright,flat,!visual || labels[k]==2});
        }
    }

    void ground() {
        std::map<int,Support> levels;
        for(auto &p:hits) if(p.horizontal && views[p.frame].z-p.z>.75f)
            levels[int(std::round(p.z/.06f))].add(p.frame,views);
        int best=0;
        for(auto &kv:levels) if(kv.second.strong() && kv.second.count>best) {
            best=kv.second.count;
            floor=kv.first*.06f;
        }
        if(best<50) return;
        std::map<std::pair<int,int>,Support> tiles;
        for(auto &p:hits) if(p.horizontal && std::abs(p.z-floor)<.06f)
            tiles[{int(std::floor(p.x*5)),int(std::floor(p.y*5))}].add(p.frame,views);
        for(auto &kv:tiles) if(kv.second.strong()) floorCells.push_back(kv.first);
        hasFloor=floorCells.size()>=6;
        if(!hasFloor) floorCells.clear();
    }

    void spans(float nx,float ny,float d) {
        constexpr float step=.12f;
        std::map<int,Cell> cells;
        for(const auto &p:hits) {
            float dist=nx*p.x+ny*p.y-d;
            float s=ny*p.x-nx*p.y;
            float z=p.z-floor;
            if(std::abs(dist)<.055f && p.vertical && (!hasFloor || z>.08f)) {
                auto &c=cells[int(std::floor(s/step))];
                if(p.structure) {
                    c.top=std::max(c.top,p.z);
                    c.bottom=std::min(c.bottom,p.z);
                    c.body.add(p.frame,views);
                    if(hasFloor && z>=1.86f && z<2.65f) c.high.add(p.frame,views);
                }
                if(hasFloor && z<1.78f) c.low.add(p.frame,views);
            }
        }
        if(cells.empty()) return;
        // Positive free-space evidence: rays crossing the candidate plane,
        // terminating well behind it, not invalid/black depth pixels.
        if(hasFloor) for(auto &p:hits) {
            auto a=views[p.frame];
            float e=nx*a.x+ny*a.y-d, b=nx*p.x+ny*p.y-d;
            if(e*b>=0 || std::abs(b)<.3 || std::abs(e)<.25) continue;
            float t=e/(e-b), z=a.z+t*(p.z-a.z)-floor;
            if(z<.18 || z>1.78) continue;
            float s=ny*(a.x+t*(p.x-a.x))-nx*(a.y+t*(p.y-a.y));
            int i=int(std::floor(s/step));
            if(cells.count(i)) cells[i].through.add(p.frame,views);
        }
        int last=0;
        bool prior=false;
        auto emit=[&](int i,int j,int type,float h) {
            edges.push_back({d*nx+i*step*ny,d*ny-i*step*nx,d*nx+j*step*ny,d*ny-j*step*nx,h,type});
        };
        for(auto it=cells.begin();it!=cells.end();) {
            if(!it->second.wall()) { ++it; continue; }
            int start=it->first, end=start;
            float top=-10000, bottom=10000;
            while(it!=cells.end() && it->first==end && it->second.wall()) {
                top=std::max(top,it->second.top);
                bottom=std::min(bottom,it->second.bottom);
                ++it;
                ++end;
            }
            if(end-start<4) continue;
            if(prior && start-last<=20) {
                bool door=hasFloor && start-last>=5 && start-last<=16;
                for(int i=last;i<start && door;++i) {
                    auto found=cells.find(i);
                    door=found!=cells.end() && found->second.through.strong() &&
                         found->second.high.strong() && !found->second.low.strong();
                }
                emit(last,start,door?1:2,0);
            }
            emit(start,end,0,top-(hasFloor?floor:bottom));
            prior=true;
            last=end;
        }
    }

    // RANSAC proposes independent directions, orthogonal least squares refines
    // each line. A proposal is never drawn until supported in local cells.
    template<class Stop> bool fit(Stop stop) {
        if(stop()) return false;
        ground();
        std::vector<const Hit*> points;
        for(auto &p:hits) if(p.vertical && p.structure && (!hasFloor || p.z>floor+.1f)) points.push_back(&p);
        std::mt19937 gen(721);
        for(int pass=0;pass<24 && points.size()>60;++pass) {
            if(stop()) return false;
            int best=0;
            float nx=0,ny=0,d=0;
            for(int trial=0;trial<140;++trial) {
                auto a=points[gen()%points.size()], b=points[gen()%points.size()];
                float x=a->y-b->y, y=b->x-a->x;
                float l=std::hypot(x,y);
                if(l<.42f) continue;
                x/=l; y/=l;
                float offset=x*a->x+y*a->y;
                int vote=0;
                for(size_t i=0;i<points.size();i+=1+points.size()/3500) {
                    auto p=points[i];
                    vote+=std::abs(x*p->x+y*p->y-offset)<.042f;
                }
                if(vote>best) { best=vote; nx=x; ny=y; d=offset; }
            }
            if(best<20) break;
            double x=0,y=0,xx=0,xy=0,yy=0,n=0;
            for(auto p:points) if(std::abs(nx*p->x+ny*p->y-d)<.042f) {
                ++n; x+=p->x; y+=p->y;
                xx+=p->x*p->x; xy+=p->x*p->y; yy+=p->y*p->y;
            }
            double angle=.5*std::atan2(2*(xy-x*y/n),xx-yy-(x*x-y*y)/n);
            nx=-std::sin(angle); ny=std::cos(angle); d=(nx*x+ny*y)/n;
            spans(nx,ny,d);
            points.erase(std::remove_if(points.begin(),points.end(),[&](const Hit *p) {
                return std::abs(nx*p->x+ny*p->y-d)<.07f;
            }),points.end());
        }
        return !stop();
    }
    void write(std::ostream &o,int missing,int noRGB) const {
        o<<"{\"frames\":"<<views.size()<<",\"missing\":"<<missing<<",\"noRGB\":"<<noRGB
         <<",\"floor\":"<<floor<<",\"tiles\":[";
        bool comma=false;
        for(auto &p:floorCells) {
            if(comma) o<<',';
            comma=true; o<<'['<<p.first<<','<<p.second<<']';
        }
        o<<"],\"edges\":[";
        comma=false;
        for(auto &e:edges) {
            if(comma) o<<',';
            comma=true;
            o<<"{\"x\":"<<e.x<<",\"y\":"<<e.y<<",\"u\":"<<e.u<<",\"v\":"<<e.v
             <<",\"height\":"<<e.height<<",\"kind\":"<<e.kind<<'}';
        }
        o<<"]}";
    }
};
}
