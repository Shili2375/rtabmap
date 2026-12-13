#include "../../app/ios/RTABMapApp/SpacePlan.hpp"
#include <cassert>
#include <iostream>
using namespace spaceplan;

Model fixture(bool through, bool visual, int views=3) {
    Model model;
    for(int i=0;i<views;++i) {
        View eye{float(i-1)*.24f,0,1.5f};
        // Vertical diagonal wall, occluded at the centre below a lintel.
        std::vector<Pixel> pixels;
        for(int j=0;j<65;++j) for(int k=0;k<121;++k) {
            float x=(k-60)*.04f, z=j*.04f;
            Pixel p;
            p.x=x; p.y=3+.25f*x; p.z=z; p.valid=true;
            if(std::abs(x)<.49f && z<2.08f) {
                p.valid=through;
                p.x=eye.x+(p.x-eye.x)*1.4f;
                p.y*=1.4f;
                p.z=eye.z+(p.z-eye.z)*1.4f;
            }
            if(j<28 && k<18) { p.r=215; p.y-=.37f; }
            pixels.push_back(p);
        }
        model.frame(eye,pixels,121,65,visual);
        std::vector<Pixel> ground;
        for(int j=0;j<50;++j) for(int k=0;k<60;++k) {
            Pixel p; p.valid=true; p.x=k*.05f; p.y=j*.04f;
            ground.push_back(p);
        }
        model.frame(eye,ground,60,50,visual);
    }
    return model;
}

int main() {
    auto off=fixture(true,false),on=fixture(true,true);
    assert(on.masked>0 && off.masked==0 && on.raw.size()==off.raw.size());
    int ticks=0;
    assert(!on.fit([&]{return ++ticks==2;}));
    on=fixture(true,true);
    assert(on.fit([]{return false;}) && on.hasFloor);
    bool wall=false,door=false;
    for(auto &e:on.edges) {
        if(e.kind==0 && std::abs((e.v-e.y)/(e.u-e.x)-.25)<.02) wall=true;
        if(e.kind==1) door=true;
    }
    assert(wall && door);
    auto gap=fixture(false,true);
    gap.fit([]{return false;});
    bool pending=false;
    for(auto &e:gap.edges) { assert(e.kind!=1); pending|=e.kind==2; }
    assert(pending);
    auto single=fixture(true,true,1);
    single.fit([]{return false;});
    assert(single.edges.empty() && !single.hasFloor);
    Model empty;
    empty.fit([]{return false;});
    assert(empty.edges.empty() && empty.floorCells.empty());
    std::cout<<"inclined wall, aperture, masking, raw preservation, unknown gaps, single view, empty depth and cancellation passed\n";
}
