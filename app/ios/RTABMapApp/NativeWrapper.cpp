//
//  PCLWrapper.cpp
//  ThreeDScanner
//
//  Created by Steven Roach on 2/9/18.
//  Copyright © 2018 Steven Roach. All rights reserved.
//

#include "NativeWrapper.hpp"
#include "SurveyCloud.hpp"
#include <rtabmap/core/Optimizer.h>
#include <rtabmap/core/util3d.h>
#include <rtabmap/core/util3d_transforms.h>
#include <rtabmap/core/SensorData.h>
#include <iomanip>
#include <memory>
#include "RTABMapApp.h"
#include <rtabmap/core/DBDriverSqlite3.h>

inline RTABMapApp *native(const void *object) {
  return (RTABMapApp *)object;
}

const void * createNativeApplication()
{
    RTABMapApp *app = new RTABMapApp();
    return (void *)app;
}

void setupCallbacksNative(const void *object, void * classPtr,
                          void(*progressCallback)(void*, int, int),
                          void(*initCallback)(void *, int, const char*),
                          void(*statsUpdatedCallback)(void *,
                                                   int, int, int, int,
                                                   float,
                                                   int, int, int, int, int ,int,
                                                   float,
                                                   int,
                                                   float,
                                                   int,
                                                   float, float, float, float,
                                                   int, int,
                                                   float, float, float, float, float, float),
                          void(*cameraInfoEventCallback)(void *, int, const char*, const char*))
{
    if(object)
    {
        native(object)->setupSwiftCallbacks(classPtr, progressCallback, initCallback, statsUpdatedCallback, cameraInfoEventCallback);
    }
    else
    {
        UERROR("object is null!");
    }
}

void destroyNativeApplication(const void *object)
{
    if(object)
    {
        delete native(object);
    }
    else
    {
        UERROR("object is null!");
    }
}

void setScreenRotationNative(const void *object, int displayRotation)
{
    if(object)
    {
        return native(object)->setScreenRotation(displayRotation, 0);
    }
    else
    {
        UERROR("object is null!");
    }
}

int openDatabaseNative(const void *object, const char * databasePath, bool databaseInMemory, bool optimize, bool clearDatabase)
{
    if(object)
    {
        return native(object)->openDatabase(databasePath, databaseInMemory, optimize, clearDatabase);
    }
    else
    {
        UERROR("object is null!");
        return -1;
    }
}

void saveNative(const void *object, const char * databasePath)
{
    if(object)
    {
        return native(object)->save(databasePath);
    }
    else
    {
        UERROR("object is null!");
    }
}

bool recoverNative(const void *object, const char * from, const char * to)
{
    if(object)
    {
        return native(object)->recover(from, to);
    }
    else
    {
        UERROR("object is null!");
    }
    return false;
}

void cancelProcessingNative(const void *object)
{
    if(object)
    {
        native(object)->cancelProcessing();
    }
    else
    {
        UERROR("object is null!");
    }
}

int postProcessingNative(const void *object, int approach)
{
    if(object)
    {
        return native(object)->postProcessing(approach);
    }
    else
    {
        UERROR("object is null!");
    }
    return -1;
}

bool exportMeshNative(
            const void *object,
            float cloudVoxelSize,
            bool regenerateCloud,
            bool meshing,
            int textureSize,
            int textureCount,
            int normalK,
            bool optimized,
            float optimizedVoxelSize,
            int optimizedDepth,
            int optimizedMaxPolygons,
            float optimizedColorRadius,
            bool optimizedCleanWhitePolygons,
            int optimizedMinClusterSize,
            float optimizedMaxTextureDistance,
            int optimizedMinTextureClusterSize,
            int textureVertexColorPolicy,
            bool blockRendering)
{
    if(object)
    {
        return native(object)->exportMesh(cloudVoxelSize, regenerateCloud, meshing, textureSize, textureCount, normalK, optimized, optimizedVoxelSize, optimizedDepth, optimizedMaxPolygons, optimizedColorRadius, optimizedCleanWhitePolygons, optimizedMinClusterSize, optimizedMaxTextureDistance, optimizedMinTextureClusterSize, textureVertexColorPolicy, blockRendering);
    }
    else
    {
        UERROR("object is null!");
    }
    return false;
}

bool postExportationNative(const void *object, bool visualize)
{
    if(object)
    {
        return native(object)->postExportation(visualize);
    }
    else
    {
        UERROR("object is null!");
    }
    return false;
}

bool writeExportedMeshNative(const void *object, const char * directory, const char * name)
{
    if(object)
    {
        return native(object)->writeExportedMesh(directory, name);
    }
    else
    {
        UERROR("object is null!");
    }
    return false;
}

void initGlContentNative(const void *object) {
    if(object)
    {
        native(object)->InitializeGLContent();
    }
    else
    {
        UERROR("object is null!");
    }
}

void setupGraphicNative(const void *object, int width, int height) {
    if(object)
    {
        native(object)->SetViewPort(width, height);
    }
    else
    {
        UERROR("object is null!");
    }
}

void onTouchEventNative(const void *object, int touch_count, int event, float x0, float y0, float x1,
    float y1) {
    if(object)
    {
        using namespace tango_gl;
        GestureCamera::TouchEvent touch_event =
          static_cast<GestureCamera::TouchEvent>(event);
        native(object)->OnTouchEvent(touch_count, touch_event, x0, y0, x1, y1);
    }
    else
    {
        UERROR("object is null!");
    }
}

void setPausedMappingNative(const void *object, bool paused)
{
    if(object)
    {
        return native(object)->setPausedMapping(paused);
    }
    else
    {
        UERROR("object is null!");
    }
}

int renderNative(const void *object) {
    if(object)
    {
        return native(object)->Render();
    }
    else
    {
        UERROR("object is null!");
        return -1;
    }
}

bool startCameraNative(const void *object) {
    if(object)
    {
        return native(object)->startCamera();
    }
    else
    {
        UERROR("object is null!");
        return false;
    }
}

void stopCameraNative(const void *object) {
    if(object)
    {
        native(object)->stopCamera();
    }
    else
    {
        UERROR("object is null!");
    }
}

void setCameraNative(const void *object, int type) {
    if(object)
    {
        native(object)->SetCameraType(tango_gl::GestureCamera::CameraType(type));
    }
    else
    {
        UERROR("object is null!");
    }
}

void postOdometryEventNative(const void *object,
        float x, float y, float z, float qx, float qy, float qz, float qw,
        float fx, float fy, float cx, float cy,
        double stamp,
        const void * yPlane,  const void * uPlane,  const void * vPlane, int yPlaneLen, int rgbWidth, int rgbHeight, int rgbFormat,
        const void * depth, int depthLen, int depthWidth, int depthHeight, int depthFormat,
        const void * conf, int confLen, int confWidth, int confHeight, int confFormat,
        const void * points, int pointsLen, int pointsChannels,
        float vx, float vy, float vz, float vqx, float vqy, float vqz, float vqw,
        float p00, float p11, float p02, float p12, float p22, float p32, float p23,
        float t0, float t1, float t2, float t3, float t4, float t5, float t6, float t7)
{
    if(object)
    {
        native(object)->postOdometryEvent(
                (qx==0.0f && qy==0.0f && qz==0.0f && qw==0.0f)?rtabmap::Transform():rtabmap::Transform(x,y,z,qx,qy,qz,qw),
                fx,fy,cx,cy, 0,0,0,0,
                rtabmap::Transform(), rtabmap::Transform(),
                stamp, 0,
                yPlane, uPlane, vPlane, yPlaneLen, rgbWidth, rgbHeight, rgbFormat,
                depth, depthLen, depthWidth, depthHeight, depthFormat,
                conf, confLen, confWidth, confHeight, confFormat,
                (const float *)points, pointsLen, pointsChannels,
                rtabmap::Transform(vx, vy, vz, vqx, vqy, vqz, vqw),
                p00, p11, p02, p12, p22, p32, p23,
                t0, t1, t2, t3, t4, t5, t6, t7);
    }
    else
    {
        UERROR("object is null!");
        return;
    }
}

ImageNative getPreviewImageNative(const char * databasePath)
{
    ImageNative imageNative;
    imageNative.data = 0;
    imageNative.objectPtr = 0;
    rtabmap::DBDriverSqlite3 driver;
    if(driver.openConnection(databasePath))
    {
        cv::Mat image = driver.loadPreviewImage();
        if(image.empty())
        {
            return imageNative;
        }
        cv::Mat * imagePtr = new cv::Mat();
        // We should add alpha channel
        cv::cvtColor(image, *imagePtr, cv::COLOR_BGR2BGRA);
        std::vector<cv::Mat> channels;
        cv::split(*imagePtr, channels);
        channels.back() = cv::Scalar(255);
        cv::merge(channels, *imagePtr);
        imageNative.objectPtr = imagePtr;
        imageNative.data = imagePtr->data;
        imageNative.width = imagePtr->cols;
        imageNative.height = imagePtr->rows;
        imageNative.channels = imagePtr->channels();
    }
    return imageNative;
}

void releasePreviewImageNative(ImageNative image)
{
    if(image.objectPtr)
    {
        delete (cv::Mat*)image.objectPtr;
    }
}


// Parameters
void setOnlineBlendingNative(const void *object, bool enabled)
{
    if(object)
        native(object)->setOnlineBlending(enabled);
    else
        UERROR("object is null!");
}
void setMapCloudShownNative(const void *object, bool shown)
{
    if(object)
        native(object)->setMapCloudShown(shown);
    else
        UERROR("object is null!");
}
void setOdomCloudShownNative(const void *object, bool shown)
{
    if(object)
        native(object)->setOdomCloudShown(shown);
    else
        UERROR("object is null!");
}
void setMeshRenderingNative(const void *object, bool enabled, bool withTexture)
{
    if(object)
        native(object)->setMeshRendering(enabled, withTexture);
    else
        UERROR("object is null!");
}
void setPointSizeNative(const void *object, float value)
{
    if(object)
        native(object)->setPointSize(value);
    else
        UERROR("object is null!");
}
void setFOVNative(const void *object, float angle)
{
    if(object)
        native(object)->setFOV(angle);
    else
        UERROR("object is null!");
}
void setOrthoCropFactorNative(const void *object, float value)
{
    if(object)
        native(object)->setOrthoCropFactor(value);
    else
        UERROR("object is null!");
}
void setGridRotationNative(const void *object, float value)
{
    if(object)
        native(object)->setGridRotation(value);
    else
        UERROR("object is null!");
}
void setLightingNative(const void *object, bool enabled)
{
    if(object)
        native(object)->setLighting(enabled);
    else
        UERROR("object is null!");
}
void setBackfaceCullingNative(const void *object, bool enabled)
{
    if(object)
        native(object)->setBackfaceCulling(enabled);
    else
        UERROR("object is null!");
}
void setWireframeNative(const void *object, bool enabled)
{
    if(object)
        native(object)->setWireframe(enabled);
    else
        UERROR("object is null!");
}
void setTextureColorSeamsHiddenNative(const void *object, bool hidden)
{
    if(object)
        native(object)->setTextureColorSeamsHidden(hidden);
    else
        UERROR("object is null!");
}
void setLocalizationModeNative(const void *object, bool enabled)
{
    if(object)
        native(object)->setLocalizationMode(enabled);
    else
        UERROR("object is null!");
}
void setDataRecorderModeNative(const void *object, bool enabled)
{
    if(object)
        native(object)->setDataRecorderMode(enabled);
    else
        UERROR("object is null!");
}
void setTrajectoryModeNative(const void *object, bool enabled)
{
    if(object)
        native(object)->setTrajectoryMode(enabled);
    else
        UERROR("object is null!");
}
void setGraphOptimizationNative(const void *object, bool enabled)
{
    if(object)
        native(object)->setGraphOptimization(enabled);
    else
        UERROR("object is null!");
}
void setNodesFilteringNative(const void *object, bool enabled)
{
    if(object)
        native(object)->setNodesFiltering(enabled);
    else
        UERROR("object is null!");
}
void setGraphVisibleNative(const void *object, bool visible)
{
    if(object)
        native(object)->setGraphVisible(visible);
    else
        UERROR("object is null!");
}
void setGridVisibleNative(const void *object, bool visible)
{
    if(object)
        native(object)->setGridVisible(visible);
    else
        UERROR("object is null!");
}
void setFullResolutionNative(const void *object, bool enabled)
{
    if(object)
        native(object)->setFullResolution(enabled);
    else
        UERROR("object is null!");
}
void setSmoothingNative(const void *object, bool enabled)
{
    if(object)
        native(object)->setSmoothing(enabled);
    else
        UERROR("object is null!");
}
void setDepthBleedingErrorNative(const void *object, float value)
{
    if(object)
        native(object)->setDepthBleedingError(value);
    else
        UERROR("object is null!");
}
void setAppendModeNative(const void *object, bool enabled)
{
    if(object)
        native(object)->setAppendMode(enabled);
    else
        UERROR("object is null!");
}
void setUpstreamRelocalizationAccThrNative(const void * object, float value)
{
    if(object)
        native(object)->setUpstreamRelocalizationAccThr(value);
    else
        UERROR("object is null!");
}
void setMaxCloudDepthNative(const void *object, float value)
{
    if(object)
        native(object)->setMaxCloudDepth(value);
    else
        UERROR("object is null!");
}
void setMinCloudDepthNative(const void *object, float value)
{
    if(object)
        native(object)->setMinCloudDepth(value);
    else
        UERROR("object is null!");
}
void setCloudDensityLevelNative(const void *object, int value)
{
    if(object)
        native(object)->setCloudDensityLevel(value);
    else
        UERROR("object is null!");
}
void setMeshAngleToleranceNative(const void *object, float value)
{
    if(object)
        native(object)->setMeshAngleTolerance(value);
    else
        UERROR("object is null!");
}
void setMeshDecimationFactorNative(const void *object, float value)
{
    if(object)
        native(object)->setMeshDecimationFactor(value);
    else
        UERROR("object is null!");
}
void setMeshTriangleSizeNative(const void *object, int value)
{
    if(object)
        native(object)->setMeshTriangleSize(value);
    else
        UERROR("object is null!");
}
void setClusterRatioNative(const void *object, float value)
{
    if(object)
        native(object)->setClusterRatio(value);
    else
        UERROR("object is null!");
}
void setMaxGainRadiusNative(const void *object, float value)
{
    if(object)
        native(object)->setMaxGainRadius(value);
    else
        UERROR("object is null!");
}
void setRenderingTextureDecimationNative(const void *object, int value)
{
    if(object)
        native(object)->setRenderingTextureDecimation(value);
    else
        UERROR("object is null!");
}
void setBackgroundColorNative(const void *object, float gray)
{
    if(object)
        native(object)->setBackgroundColor(gray);
    else
        UERROR("object is null!");
}
void setDepthConfidenceNative(const void *object, int value)
{
    if(object)
        native(object)->setDepthConfidence(value);
    else
        UERROR("object is null!");
}

void setExportPointCloudFormatNative(const void *object, const char * format)
{
    if(object)
        native(object)->setExportPointCloudFormat(format);
    else
        UERROR("object is null!");
}

int setMappingParameterNative(const void *object, const char * key, const char * value)
{
    if(object)
        return native(object)->setMappingParameter(key, value);
    else
        UERROR("object is null!");
    return -1;
}

void setGPSNative(const void *object, double stamp, double longitude, double latitude, double altitude, double accuracy, double bearing)
{
    rtabmap::GPS gps(stamp, longitude, latitude, altitude, accuracy, bearing);
    if(object)
        return native(object)->setGPS(gps);
    else
        UERROR("object is null!");
}

void addEnvSensorNative(const void *object, int type, float value)
{
    if(object)
        return native(object)->addEnvSensor(type, value);
    else
        UERROR("object is null!");
}

void removeMeasureNative(const void *object)
{
    if(object)
        return native(object)->removeMeasure();
    else
        UERROR("object is null!");
}
void addMeasureNative(const void *object)
{
    if(object)
        return native(object)->addMeasureButtonClicked();
    else
        UERROR("object is null!");
}
void teleportNative(const void *object)
{
    if(object)
        return native(object)->teleportButtonClicked();
    else
        UERROR("object is null!");
}
void setMeasuringModeNative(const void *object, int mode)
{
    if(object)
        return native(object)->setMeasuringMode(mode);
    else
        UERROR("object is null!");
}
void setMetricSystemNative(const void *object, bool enabled)
{
    if(object)
        return native(object)->setMetricSystem(enabled);
    else
        UERROR("object is null!");
}
void setMeasuringTextSizeNative(const void *object, float size)
{
    if(object)
        return native(object)->setMeasuringTextSize(size);
    else
        UERROR("object is null!");
}
void clearMeasuresNative(const void *object)
{
    if(object)
        return native(object)->clearMeasures();
    else
        UERROR("object is null!");
}

bool surveyWriteNative(const char * path, const SurveyPoint * points, int count)
{
    return path && count>0 && rtabmap::survey::writePLY(path, points, count);
}

// A private, read-only driver keeps batch jobs independent of the active GL scene.
int surveyExportNative(const char * database, const char * folder, int limit, int decimation, float maxDepth)
{
    using namespace rtabmap;
    if(!database || !folder || limit<0 || limit>500000 || decimation<1)
    {
        return -1;
    }
    try
    {
        std::unique_ptr<DBDriver> driver(DBDriver::create());
        if(!driver || !driver->openConnection(database, false, true))
        {
            return -1;
        }
        std::map<int, Transform> poses;
        std::multimap<int, Link> links;
        driver->getAllOdomPoses(poses, true);
        driver->getAllLinks(links, true, false);
        for(auto it=poses.begin(); it!=poses.end();)
        {
            if(it->first<=0 || it->second.isNull())
            {
                it = poses.erase(it);
            }
            else
            {
                ++it;
            }
        }
        if(poses.empty())
        {
            return -2;
        }
        for(auto it=links.begin(); it!=links.end();)
        {
            if(!poses.count(it->second.from()) || !poses.count(it->second.to()))
            {
                it = links.erase(it);
            }
            else
            {
                ++it;
            }
        }
        std::unique_ptr<Optimizer> optimizer(Optimizer::create(ParametersMap()));
        if(!optimizer)
        {
            return -2;
        }
        const std::string base = std::string(folder)+"/";
        std::ofstream csv(base+"poses.csv");
        csv << "component,id,x,y,z,roll,pitch,yaw\n" << std::setprecision(9);
        survey::Sample sample(limit);
        int group = 0;
        while(!poses.empty())
        {
            const int root = poses.begin()->first;
            std::map<int, Transform> connected;
            std::multimap<int, Link> edges;
            optimizer->getConnectedGraph(root, poses, links, connected, edges);
            if(!connected.count(root))
            {
                return -2;
            }
            const auto result = connected.size()==1 ? connected : optimizer->optimize(root, connected, edges);
            if(result.size()!=connected.size() || !result.count(root))
            {
                return -2;
            }
            ++group;
            for(const auto & entry : result)
            {
                const auto & pose = entry.second;
                if(pose.isNull() || !poses.erase(entry.first))
                {
                    return -2;
                }
                float roll, pitch, yaw;
                pose.getEulerAngles(roll,pitch,yaw);
                csv << group << ',' << entry.first << ',' << pose.x() << ',' << pose.y() << ','
                    << pose.z() << ',' << roll << ',' << pitch << ',' << yaw << '\n';
                if(!limit)
                {
                    continue;
                }
                SensorData data;
                driver->getNodeData(entry.first, data, true, false, false, false);
                data.uncompressData();
                if(data.imageRaw().empty() || data.depthOrRightRaw().empty() ||
                   (data.cameraModels().empty() && data.stereoCameraModels().empty()))
                {
                    continue;
                }
                std::vector<int> valid;
                auto cloud = util3d::cloudRGBFromSensorData(data, decimation, maxDepth, 0, &valid);
                for(int index : valid)
                {
                    const auto p = util3d::transformPoint(cloud->at(index), pose);
                    sample.add({p.x,p.y,p.z,p.r,p.g,p.b,0});
                }
            }
        }
        csv.close();
        if(!csv.good())
        {
            return -3;
        }
        if(!sample.points.empty())
        {
            if(!survey::writePLY((base+"cloud.ply").c_str(), sample.points.data(), sample.points.size()))
            {
                return -3;
            }
            std::ofstream raw(base+"preview.bin", std::ios::binary);
            raw.write(reinterpret_cast<const char *>(sample.points.data()), sample.points.size()*sizeof(SurveyPoint));
            raw.close();
            if(!raw.good())
            {
                return -3;
            }
        }
        return int(sample.points.size());
    }
    catch(const std::exception &)
    {
        return -4;
    }
}

#include "SpacePlan.hpp"

// One read-only pass. Use saved optimized poses, or optimize a connected
// component with the same optimizer as Survey Desk, never merge islands.
int spaceBuild(const char *database,const char *directory,bool visual,
               void *context,bool (*progress)(void *,int))
{
    using namespace rtabmap;
    try {
        if(!database || !directory || !progress) return -1;
        std::unique_ptr<DBDriver> db(DBDriver::create());
        if(!db || !db->openConnection(database,false,true)) return -1;
        auto poses=db->loadOptimizedPoses();
        if(poses.empty()) {
            std::map<int,Transform> odom;
            std::multimap<int,Link> links,edges;
            db->getAllOdomPoses(odom,true,true);
            db->getAllLinks(links,true,false);
            if(odom.size()<2) return -2;
            std::unique_ptr<Optimizer> opt(Optimizer::create(ParametersMap()));
            if(!opt) return -2;
            int root=odom.begin()->first;
            opt->getConnectedGraph(root,odom,links,poses,edges);
            if(poses.size()<2) return -2;
            poses=opt->optimize(root,poses,edges);
        }
        if(poses.size()<2) return -2;
        spaceplan::Model model;
        int missing=0, noRGB=0, index=0;
        const int stride=int((poses.size()+89)/90);
        for(auto &entry:poses) {
            if(entry.first<=0 || entry.second.isNull() || index++%stride) continue;
            if(!progress(context,0)) return 0;
            SensorData data;
            db->getNodeData(entry.first,data,true,false,false,false);
            data.uncompressData();
            auto depth=data.depthRaw();
            if(depth.empty() || (depth.type()!=CV_16UC1 && depth.type()!=CV_32FC1)) {
                ++missing;
                continue;
            }
            if(data.cameraModels().size()!=1) return -3;
            auto &k=data.cameraModels().front();
            if(!k.isValidForProjection() || k.localTransform().isNull()) return -3;
            const auto pose=entry.second*k.localTransform();
            auto &rgb=data.imageRaw();
            auto &conf=data.depthConfidenceRaw();
            const bool color=!rgb.empty() && rgb.type()==CV_8UC3;
            if(!color) ++noRGB;
            int width=k.imageWidth()>0?k.imageWidth():rgb.cols;
            int height=k.imageHeight()>0?k.imageHeight():rgb.rows;
            if(width<=0 || height<=0 || std::abs(double(width)*depth.rows/height/depth.cols-1)>.02) return -3;
            const int step=std::max(1,(std::max(depth.cols,depth.rows)+79)/80);
            int w=depth.cols/step,h=depth.rows/step;
            std::vector<spaceplan::Pixel> pixels(w*h);
            for(int j=0;j<h;++j) for(int i=0;i<w;++i) {
                int x=i*step,y=j*step;
                if(conf.size()==depth.size() && conf.type()==CV_8UC1 && conf.at<unsigned char>(y,x)<1) continue;
                float z=depth.type()==CV_16UC1?depth.at<unsigned short>(y,x)*.001f:depth.at<float>(y,x);
                if(!(z>.18f && z<6)) continue;
                cv::Point3f p((float(x)*width/depth.cols-k.cx())*z/k.fx(),
                              (float(y)*height/depth.rows-k.cy())*z/k.fy(),z);
                p=util3d::transformPoint(p,pose);
                if(!(std::abs(p.x)<10000 && std::abs(p.y)<10000 && std::abs(p.z)<10000)) continue;
                auto &a=pixels[j*w+i];
                a.valid=true; a.x=p.x; a.y=p.y; a.z=p.z;
                if(color) {
                    auto c=rgb.at<cv::Vec3b>(y*rgb.rows/depth.rows,x*rgb.cols/depth.cols);
                    a.r=c[2]; a.g=c[1]; a.b=c[0];
                }
            }
            model.frame({pose.x(),pose.y(),pose.z()},pixels,w,h,visual && color);
        }
        if(model.hits.empty()) return -4;
        if(!progress(context,1) || !model.fit([&]{return !progress(context,0);})) return 0;
        if(!progress(context,2)) return 0;
        std::string base=std::string(directory)+"/";
        std::ofstream file(base+"plan.json");
        model.write(file,missing,noRGB);
        file.close();
        std::ofstream cloud(base+"points.bin",std::ios::binary);
        for(auto &p:model.raw) {
            SurveyPoint v={p.x,p.y,p.z,(unsigned char)p.r,(unsigned char)p.g,(unsigned char)p.b,255};
            cloud.write(reinterpret_cast<const char*>(&v),sizeof(v));
        }
        cloud.close();
        return file.good() && cloud.good()?1:-5;
    } catch(...) {
        return -6;
    }
}
