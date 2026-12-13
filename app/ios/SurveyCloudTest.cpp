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

#include "RTABMapApp/SurveyCloud.hpp"

#include <cassert>
#include <limits>
#include <string>

int main(int argc, char ** argv)
{
    if(argc!=2)
    {
        return 2;
    }
    rtabmap::survey::Sample sample(100);
    sample.add({std::numeric_limits<float>::quiet_NaN(),0,0,0,0,0,0});
    assert(sample.points.empty());
    for(int i=0; i<10000; ++i)
    {
        sample.add({float(i),2,3,10,20,30,0});
    }
    assert(sample.points.size()==100);
    assert(std::any_of(sample.points.begin(), sample.points.end(),
            [](SurveyPoint point) { return point.x>9000; }));
    assert(!rtabmap::survey::writePLY(argv[1],nullptr,0));
    assert(rtabmap::survey::writePLY(argv[1],sample.points.data(),sample.points.size()));
    std::ifstream in(argv[1],std::ios::binary);
    std::string line;
    while(std::getline(in,line) && line!="end_header") {}
    assert(line=="end_header");
    const auto headerSize = in.tellg();
    in.seekg(0,std::ios::end);
    assert(in.tellg()-headerSize==1500);
    return 0;
}
