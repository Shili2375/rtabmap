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

#pragma once

#include "NativeWrapper.hpp"
#include <algorithm>
#include <cmath>
#include <fstream>
#include <random>
#include <vector>

namespace rtabmap {
namespace survey {

// Uniform reservoir, so a long scan does not lose its last rooms at the cap.
class Sample
{
public:
    explicit Sample(size_t limit) : limit_(limit), seen_(0), random_(23) { points.reserve(limit); }
    void add(const SurveyPoint & p)
    {
        if(!std::isfinite(p.x) || !std::isfinite(p.y) || !std::isfinite(p.z) ||
           std::abs(p.x)>1e8f || std::abs(p.y)>1e8f || std::abs(p.z)>1e8f)
        {
            return;
        }
        ++seen_;
        if(points.size()<limit_)
        {
            points.push_back(p);
        }
        else
        {
            const size_t i = std::uniform_int_distribution<size_t>(0, seen_-1)(random_);
            if(i<limit_)
            {
                points[i] = p;
            }
        }
    }
    std::vector<SurveyPoint> points;
private:
    size_t limit_;
    size_t seen_;
    std::mt19937 random_;
};

inline bool writePLY(const char * path, const SurveyPoint * points, size_t count)
{
    if(!points || !count)
    {
        return false;
    }
    std::ofstream out(path, std::ios::binary);
    out << "ply\nformat binary_little_endian 1.0\nelement vertex " << count
        << "\nproperty float x\nproperty float y\nproperty float z\n"
        << "property uchar red\nproperty uchar green\nproperty uchar blue\nend_header\n";
    static_assert(sizeof(SurveyPoint)==16, "Unexpected survey point layout");
    for(size_t i=0; i<count; ++i)
    {
        out.write(reinterpret_cast<const char *>(points+i),15);
    }
    out.close();
    return out.good();
}

} // namespace survey
} // namespace rtabmap
