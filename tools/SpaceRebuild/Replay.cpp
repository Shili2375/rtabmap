// Offline test adapter. Feed the same organized samples to both paths.
#include "../../app/ios/RTABMapApp/SpacePlan.hpp"
#include <rtabmap/core/rvl_codec.h>
#include <fstream>
#include <chrono>
#include <iostream>
#include <cassert>
using namespace spaceplan;
extern "C" void unpackRVL(const unsigned char *input,uint16_t *output) {
    rtabmap::RvlCodec().DecompressRVL(input,output,640*480);
}
extern "C" void replay(const float *data,int frames,bool visual,const char *file) {
    auto start=std::chrono::steady_clock::now();
    Model model;
    for(int i=0;i<frames;++i) {
        View eye{data[0],data[1],data[2]};
        data+=3;
        std::vector<Pixel> pixels(80*60);
        for(auto &p:pixels) {
            p.x=data[0];p.y=data[1];p.z=data[2];
            p.r=int(data[3]);p.g=int(data[4]);p.b=int(data[5]);
            p.valid=data[6]>0;
            data+=7;
        }
        model.frame(eye,pixels,80,60,visual);
    }
    model.fit([]{return false;});
    std::ofstream out(file);
    model.write(out,0,0);
    std::cerr<<"masked "<<model.masked<<", "<<std::chrono::duration<double>(
        std::chrono::steady_clock::now()-start).count()<<"s\n";
}
