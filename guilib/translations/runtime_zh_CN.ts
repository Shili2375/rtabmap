<?xml version="1.0" encoding="utf-8"?>
<!DOCTYPE TS>
<TS version="2.1" language="zh_CN" sourcelanguage="en_US">
    <context>
        <name>ParameterDescriptions</name>
        <message>
            <source>Rtabmap/PublishStats</source>
            <extracomment>Publishing statistics.</extracomment>
            <translation>发布统计信息。</translation>
        </message>
        <message>
            <source>Rtabmap/PublishLastSignature</source>
            <extracomment>Publishing last signature.</extracomment>
            <translation>发布最近一帧的特征签名。</translation>
        </message>
        <message>
            <source>Rtabmap/PublishPdf</source>
            <extracomment>Publishing pdf.</extracomment>
            <translation>发布回环概率分布。</translation>
        </message>
        <message>
            <source>Rtabmap/PublishLikelihood</source>
            <extracomment>Publishing likelihood.</extracomment>
            <translation>发布似然度。</translation>
        </message>
        <message>
            <source>Rtabmap/PublishRAMUsage</source>
            <extracomment>Publishing RAM usage in statistics (may add a small overhead to get info from the system).</extracomment>
            <translation>在统计中公布记录和档案管理使用情况(可能增加少量间接费用,以便从系统获得信息)。</translation>
        </message>
        <message>
            <source>Rtabmap/ComputeRMSE</source>
            <extracomment>Compute root mean square error (RMSE) and publish it in statistics, if ground truth is provided.</extracomment>
            <translation>计算root 表示方差RMSE , 如果提供了真值, 则在统计中公布 。</translation>
        </message>
        <message>
            <source>Rtabmap/SaveWMState</source>
            <extracomment>Save working memory state after each update in statistics.</extracomment>
            <translation>每次更新统计数据后保存工作内存状态 。</translation>
        </message>
        <message>
            <source>Rtabmap/TimeThr</source>
            <extracomment>Maximum time allowed for map update (ms) (0 means infinity). When map update time exceeds this fixed time threshold, some nodes in Working Memory (WM) are transferred to Long-Term Memory to limit the size of the WM and decrease the update time.</extracomment>
            <translation>地图更新( ms) 允许的最大时间( 0 表示无限) 。 当地图更新时间超过此固定时间阈值时, 工作内存WM 中的一些节点会被转到长期内存中, 以限制WM的大小, 并减少更新时间 。</translation>
        </message>
        <message>
            <source>Rtabmap/MemoryThr</source>
            <extracomment>Maximum nodes in the Working Memory (0 means infinity). Similar to "Rtabmap/TimeThr", when the number of nodes in Working Memory (WM) exceeds this treshold, some nodes are transferred to Long-Term Memory to keep WM size fixed.</extracomment>
            <translation>工作内存的最大节点( 0 表示无限) 。 类似 "Rtabmap/TimeThr" , 当工作记忆中的节点数( W)WM) 超过此线,一些节点被转到长期内存以保存 WM 大小已固定。</translation>
        </message>
        <message>
            <source>Rtabmap/DetectionRate</source>
            <extracomment>Detection rate (Hz). RTAB-Map will filter input images to satisfy this rate.</extracomment>
            <translation>检测率 (Hz) 。RTAB-Map将过滤输入图像以满足此速度 。</translation>
        </message>
        <message>
            <source>Rtabmap/ImageBufferSize</source>
            <extracomment>Data buffer size (0 min inf).</extracomment>
            <translation>数据缓冲大小( 0 分钟英寸) 。</translation>
        </message>
        <message>
            <source>Rtabmap/CreateIntermediateNodes</source>
            <extracomment>Create intermediate nodes between loop closure detection. Only used when Rtabmap/DetectionRate&gt;0.</extracomment>
            <translation>在回环检测之间创建中间节点。 只有在Rtabmap/DetectionRate&gt; 0 时才使用 。</translation>
        </message>
        <message>
            <source>Rtabmap/WorkingDirectory</source>
            <extracomment>Working directory.</extracomment>
            <translation>工作目录。</translation>
        </message>
        <message>
            <source>Rtabmap/MaxRetrieved</source>
            <extracomment>Maximum nodes retrieved at the same time from LTM.</extracomment>
            <translation>同时从LTM获取最大节点 。</translation>
        </message>
        <message>
            <source>Rtabmap/MaxRepublished</source>
            <extracomment>Maximum nodes republished when requesting missing data. When RGBD/Enabled=false, only loop closure data is republished, otherwise the closest nodes from the current localization are republished first. Ignored if Rtabmap/PublishLastSignature=false.</extracomment>
            <translation>当请求丢失数据时, 最大节点会重新发布。 当RGBD/Enabled= false 时, 只有回环数据才会被重新发布, 否则当前定位中最接近的节点会先重新发布。 如果Rtabmap/PublishLastSignature= false , 则忽略 。</translation>
        </message>
        <message>
            <source>Rtabmap/StatisticLogsBufferedInRAM</source>
            <extracomment>Statistic logs buffered in RAM instead of written to hard drive after each iteration.</extracomment>
            <translation>统计日志在内存中缓冲,而不是在每次迭代后写入硬盘。</translation>
        </message>
        <message>
            <source>Rtabmap/StatisticLogged</source>
            <extracomment>Logging enabled.</extracomment>
            <translation>登录已启用 。</translation>
        </message>
        <message>
            <source>Rtabmap/StatisticLoggedHeaders</source>
            <extracomment>Add column header description to log files.</extracomment>
            <translation>将列标题描述添加到日志文件 。</translation>
        </message>
        <message>
            <source>Rtabmap/StartNewMapOnLoopClosure</source>
            <extracomment>Start a new map only if there is a global loop closure with a previous map.</extracomment>
            <translation>仅在使用上一个映射的全局循环结束时启动新映射 。</translation>
        </message>
        <message>
            <source>Rtabmap/StartNewMapOnGoodSignature</source>
            <extracomment>Start a new map only if the first signature is not bad (i.e., has enough features, see Kp/BadSignRatio).</extracomment>
            <translation>仅在第一个签名不坏的情况下启动新映射( 即具有足够特性, 见Kp/BadSignRatio 。</translation>
        </message>
        <message>
            <source>Rtabmap/ImagesAlreadyRectified</source>
            <extracomment>Images are already rectified. By default RTAB-Map assumes that received images are rectified. If they are not, they can be rectified by RTAB-Map if this parameter is false.</extracomment>
            <translation>图像已经纠正。 默认情况下RTAB-Map假设收到的图像已经纠正。 如果不是的话, 如果该参数为假, 则可以通过RTAB-Map校正 。</translation>
        </message>
        <message>
            <source>Rtabmap/RectifyOnlyFeatures</source>
            <extracomment>If "Rtabmap/ImagesAlreadyRectified" is false and this parameter is true, the whole RGB image will not be rectified, only the features. Warning: As projection of RGB-D image to point cloud is assuming that images are rectified, the generated point cloud map will have wrong colors if this parameter is true.</extracomment>
            <translation>如果 "Rtabmap/ImagesAlreadyRectified" 是假的, 而这个参数是真实的, 整个 RGB 图像将不会被纠正, 只有特性 。 警告 : 当RGB-D图像投影到点云处时, 假设图像被纠正时, 生成的点云映射的颜色将会错误 。</translation>
        </message>
        <message>
            <source>Rtabmap/LoopThr</source>
            <extracomment>Loop closing threshold. Set 1 or more to disable loop closure detection (RGBD/AggressiveLoopThr is then ignored).</extracomment>
            <translation>回环阈值。 设置 1 或更多来禁用回环检测( 然后忽略RGBD/AggressiveLoopThr 。</translation>
        </message>
        <message>
            <source>Rtabmap/LoopRatio</source>
            <extracomment>The loop closure hypothesis must be over LoopRatio x lastHypothesisValue.</extracomment>
            <translation>循环结束假设必须是在 LoopRatio x 最后的 Hypothesis Value 之上 。</translation>
        </message>
        <message>
            <source>Rtabmap/LoopGPS</source>
            <extracomment>Use GPS to filter likelihood (if GPS is recorded). Only locations inside the local radius "RGBD/LocalRadius" of the current GPS location are considered for loop closure detection.</extracomment>
            <translation>使用GPS过滤可能性( 如果记录了GPS 。 只有当前GPS位置的本地半径 "RGBD/LocalRadius" 内的位置才被考虑用于环闭检测 。</translation>
        </message>
        <message>
            <source>Rtabmap/VirtualPlaceLikelihoodRatio</source>
            <extracomment>Likelihood ratio for virtual place (for no loop closure hypothesis): 0=Mean / StdDev, 1=StdDev / (Max-Mean)</extracomment>
            <translation>虚拟位置的可能性比率(无回环假设):0=海洋/StdDev,1=StdDev /(马克斯-海洋)</translation>
        </message>
        <message>
            <source>Mem/RehearsalSimilarity</source>
            <extracomment>Rehearsal similarity.</extracomment>
            <translation>排练相似性。</translation>
        </message>
        <message>
            <source>Mem/ImageKept</source>
            <extracomment>Keep raw images in RAM.</extracomment>
            <translation>将原始图像保留在内存中 。</translation>
        </message>
        <message>
            <source>Mem/BinDataKept</source>
            <extracomment>Keep binary data in db.</extracomment>
            <translation>将二进制数据保留在 db 中 。</translation>
        </message>
        <message>
            <source>Mem/RawDescriptorsKept</source>
            <extracomment>Raw descriptors kept in memory.</extracomment>
            <translation>原始的描述词保存在记忆中。</translation>
        </message>
        <message>
            <source>Mem/LoadVisualLocalFeaturesOnInit</source>
            <extracomment>Load all local visual features (keypoints, descriptors and 3D points) in RAM when loading an existing database. This can add significant time to initialize the memory but the features will be already loaded before computing loop closure transforms. If false, the features are loaded on-demand from the database when a loop closure transformation should be estimated.</extracomment>
            <translation>在装入现有数据库时装入所有本地视觉功能( 关键点、 描述符和 3D 点) 。 这可以增加启动内存所需的重要时间, 但是在计算回环变换之前, 这些特性将会被装入 。 如果是假的, 当需要估计回环变换时, 则会从数据库中按需装入这些特性 。</translation>
        </message>
        <message>
            <source>Mem/MapLabelsAdded</source>
            <extracomment>Create map labels. The first node of a map will be labeled as "map#" where # is the map ID.</extracomment>
            <translation>创建映射标签。 地图的第一个节点将被标记为“ 映射 # ” , 其中 # 是映射 ID 。</translation>
        </message>
        <message>
            <source>Mem/SaveDepth16Format</source>
            <extracomment>Save depth image into 16 bits format to reduce memory used. Warning: values over ~65 meters are ignored (maximum 65535 millimeters).</extracomment>
            <translation>将深度图像保存为 16 比特格式, 以减少内存使用 。 警告: 超过 ~ 65 米的值被忽略( 最多 65535 毫米 ) 。</translation>
        </message>
        <message>
            <source>Mem/NotLinkedNodesKept</source>
            <extracomment>Keep not linked nodes in db (rehearsed nodes and deleted nodes).</extracomment>
            <translation>保持 Db 中的节点不连接( 重排节点并删除节点) 。</translation>
        </message>
        <message>
            <source>Mem/IntermediateNodeDataKept</source>
            <extracomment>Keep intermediate node data in db.</extracomment>
            <translation>在 db 中保留中间节点数据 。</translation>
        </message>
        <message>
            <source>Mem/ImageCompressionFormat</source>
            <extracomment>RGB image compression format. It should be ".jpg" or ".png".</extracomment>
            <translation>RGB 图像压缩格式。 它应该是 ".jpg" 或 ".png" 。</translation>
        </message>
        <message>
            <source>Mem/DepthCompressionFormat</source>
            <extracomment>Depth image compression format. It should be ".png" or ".rvl", optionally followed by ":maxDepth[:quantization]" (e.g., ".rvl:10:100", quantization is 100 by default) to compress 32FC1 depth images as 16 bits inverse depth with that codec (same quantization than ROS's compressed_depth_image_transport). 16UC1 depth images are always compressed losslessly with the codec. Warning: the inverse depth format is lossy, the precision is ~d^2/(2*q*(q+1)) (q=quantization, e.g., 0.05 mm at 1 m and 5 mm at 10 m with q=100) and depth values over maxDepth or under ~q*(q+1)/65535 meters (0.15 m with q=100) are lost. Without depth parameters, 32FC1 depth images are compressed losslessly in ".png" format (4 channels 8 bits). Databases with depth images compressed in inverse depth format cannot be opened by rtabmap versions under 0.24.</extracomment>
            <translation>深度图像压缩格式 。 应该是 ".png" 或 ".rvl" ,然后是 " :max Depeh[:quantiziziziziz] " (例如, ".rvl:10:100" , 量化默认为 100) , 将32FC1 深度图像压缩为与该代码ROS的压缩_ 深度_ image_ transaction) 的 16 位反深 。 16UC1 深度图像总是与编码器一起无损压缩 。 Warning: the inverse depth format is lossy, the precision is ~d^2/(2*q*(q+1)) (q=quantization, e.g., 0.05 mm at 1 m and 5 mm at 10 m with q=100) and depth values over maxDepth or under ~q*(q+1)/65535 meters (0.15 m with q=100) are lost. 没有深度参数,32FC1深度图像以 ".png" 格式(4个频道8位元)进行无损压缩。 以反向深度压缩的深度图像数据库不能由0.24以下的trabmap版本打开。</translation>
        </message>
        <message>
            <source>Mem/STMSize</source>
            <extracomment>Short-term memory size.</extracomment>
            <translation>短期内存大小。</translation>
        </message>
        <message>
            <source>Mem/IncrementalMemory</source>
            <extracomment>SLAM mode, otherwise it is Localization mode.</extracomment>
            <translation>SLAM模式, 否则它就是定位模式 。</translation>
        </message>
        <message>
            <source>Mem/LocalizationReadOnly</source>
            <extracomment>In localization mode, open the database in read-only mode (ignored if Mem/IncrementalMemory=true). Currrenty incompatible with memory management (Rtabmap/LoopThr and Rtabmap/MemoryThr cannot be used) and if there are disjoint sessions in working memory. Last localization pose won't be saved back in the database at the end of the session, so the robot will always restart to original last localization pose, unless RGBD/StartAtOrigin is used or an external initial pose is provided on initialization.</extracomment>
            <translation>在定位模式下, 以只读模式打开数据库( 忽略Mem/IncrementalMemory= true) 。 与内存管理不兼容的 currrenty Rtabmap/LoopThr和Rtabmap/MemoryThr , 如果工作内存中存在不连接的会话 。 最后的定位布局将不会在会话结束时保存到数据库中, 所以机器人总是会重新开始到初始的定位布局, 除非使用RGBD/StartAtOrigin或初始化时提供外部初始布局 。</translation>
        </message>
        <message>
            <source>Mem/LocalizationDataSaved</source>
            <extracomment>Save localization data during localization session (when Mem/IncrementalMemory=false). When enabled, the database will then also grow in localization mode. This mode would be used only for debugging purpose.</extracomment>
            <translation>在定位会话中保存定位数据( 当Mem/IncrementalMemory= false) 。 启用时, 数据库也会在定位模式中增长。 此模式将只用于调试目的 。</translation>
        </message>
        <message>
            <source>Mem/ReduceGraph</source>
            <extracomment>Reduce graph. Merge nodes when loop closures are added (ignoring those with user data). Note that this approach assumes that 100% of the loop closures accepted are good, so it is highly recommended to enable "RGBD/OptimizeMaxError" at the same time.</extracomment>
            <translation>减少图形。 当添加环形关闭时合并节点( 将用户数据的环形关闭点去除 ) 。 请注意, 此方法假定100%的环形关闭是好的, 因此强烈建议同时启用 "RGBD/OptimizeMaxError" 。</translation>
        </message>
        <message>
            <source>Mem/RecentWmRatio</source>
            <extracomment>Ratio of locations after the last loop closure in WM that cannot be transferred.</extracomment>
            <translation>在WM中上次回环后无法传输的位置比率 。</translation>
        </message>
        <message>
            <source>Mem/TransferSortingByWeightId</source>
            <extracomment>On transfer, signatures are sorted by weight-&gt;ID only (i.e. the oldest of the lowest weighted signatures are transferred first). If false, the signatures are sorted by weight-&gt;Age-&gt;ID (i.e. the oldest inserted in WM of the lowest weighted signatures are transferred first). Note that retrieval updates the age, not the ID.</extracomment>
            <translation>在传输时,签名只能按重量 &gt; ID进行排序( 即最小加权签名中最古老的签名首先被传输 ) 。 如果错误的话, 签名按重量 &gt; Age - &gt; ID 进行排序( 即最古老的在最小加权签名中的WM中插入的签名先被传输 ) 。 请注意, 检索更新了时间, 而不是 ID 。</translation>
        </message>
        <message>
            <source>Mem/RehearsalIdUpdatedToNewOne</source>
            <extracomment>On merge, update to new id. When false, no copy. Keep this disable if Rtabmap/CreateIntermediateNodes=true.</extracomment>
            <translation>合并时, 更新为新id。 假时, 没有复制。 如果Rtabmap/CreateIntermediateNodes= true, 则保持此功能失效 。</translation>
        </message>
        <message>
            <source>Mem/RehearsalWeightIgnoredWhileMoving</source>
            <extracomment>When the robot is moving, weights are not updated on rehearsal.</extracomment>
            <translation>当机器人在移动时,排练时不会更新重量。</translation>
        </message>
        <message>
            <source>Mem/GenerateIds</source>
            <extracomment>True=Generate location IDs, False=use input image IDs.</extracomment>
            <translation>True = Generate 位置 ID, False = 使用输入图像 ID 。</translation>
        </message>
        <message>
            <source>Mem/BadSignaturesIgnored</source>
            <extracomment>Bad signatures are ignored.</extracomment>
            <translation>错误的签名被忽略 。</translation>
        </message>
        <message>
            <source>Mem/InitWMWithAllNodes</source>
            <extracomment>Initialize the Working Memory with all nodes in Long-Term Memory. When false, it is initialized with nodes of the previous session.</extracomment>
            <translation>初始化工作内存, 使用长期内存中的所有节点。 当错误时, 它会以上一个会话的节点初始化 。</translation>
        </message>
        <message>
            <source>Mem/DepthAsMask</source>
            <extracomment>Use depth image as mask when extracting features for vocabulary.</extracomment>
            <translation>在提取词汇表功能时使用深度图像作为掩码 。</translation>
        </message>
        <message>
            <source>Mem/DepthMaskFloorThr</source>
            <extracomment>Filter floor from depth mask below specified threshold (m) before extracting features. 0 means disabled. Ignored if Mem/DepthAsMask is false.</extracomment>
            <translation>在提取功能之前从深度遮罩下过滤地板。 0 表示禁用。 如果Mem/DepthAsMask是假的, 则忽略 。</translation>
        </message>
        <message>
            <source>Mem/StereoFromMotion</source>
            <extracomment>Triangulate features without depth using stereo from motion (odometry). It would be ignored if Mem/DepthAsMask is true and the feature detector used supports masking.</extracomment>
            <translation>使用运动( odography) 的立体声来不深度地三角特征。 如果Mem/DepthAsMask是真实的, 且使用的特性探测器支持掩码, 则会忽略它 。</translation>
        </message>
        <message>
            <source>Mem/ImagePreDecimation</source>
            <extracomment>Decimation of the RGB image before visual feature detection. If depth size is larger than decimated RGB size, depth is decimated to be always at most equal to RGB size. If Mem/DepthAsMask is true and if depth is smaller than decimated RGB, depth may be interpolated to match RGB size for feature detection. The decimation is applied only if it divides exactly the RGB and depth images of each camera, otherwise features are extracted from the original images.</extracomment>
            <translation>在视觉特征探测之前, RGB 图像的淡化。 如果深度大于已消灭的 RGB 大小, 则深度会被切除, 总是与 RGB 大小相等。 如果Mem/DepthAsMask是真实的, 如果深度小于已消灭的 RGB 大小, 则深度会被内插, 以便与 RGB 大小相匹配 。 只有在将每个相机的 RGB 和 深度图像完全分开时, 才会应用 。 否则, 将从原始图像中提取特性 。</translation>
        </message>
        <message>
            <source>Mem/ImagePostDecimation</source>
            <extracomment>Decimation of the RGB image before saving it to database. If depth size is larger than decimated RGB size, depth is decimated to be always at most equal to RGB size. Decimation is done from the original image. If set to same value than Mem/ImagePreDecimation, data already decimated is saved (no need to re-decimate the image). The decimation is applied only if it divides exactly the RGB and depth images of each camera, otherwise the original images are saved. Also applied to intermediate nodes when Mem/IntermediateNodeDataKept is true.</extracomment>
            <translation>在将 RGB 图像保存到数据库之前先将其减色 。 如果深度大于毁灭的RGB尺寸,则深度就会被大量摧毁,总是与RGB大小相等。 从原始图像中进行衰减 。 如果设定的值与Mem/ImagePreDecimation相同,则保存已毁灭的数据(无需重新淡化图像)。 只有将每台相机的RGB和深度图像完全分开,才能进行切除,否则原始图像就会保存下来。 当Mem/IntermediateNodeDataKept属实时, 也适用于中间节点 。</translation>
        </message>
        <message>
            <source>Mem/CompressionParallelized</source>
            <extracomment>Compression of sensor data is multi-threaded.</extracomment>
            <translation>传感器数据的压缩是多轨的。</translation>
        </message>
        <message>
            <source>Mem/LaserScanDownsampleStepSize</source>
            <extracomment>If &gt; 1, downsample the laser scans when creating a signature.</extracomment>
            <translation>如果 &gt; 1 , 则在创建签名时下标激光扫描 。</translation>
        </message>
        <message>
            <source>Mem/LaserScanVoxelSize</source>
            <extracomment>If &gt; 0 m, voxel filtering is done on laser scans when creating a signature. If the laser scan had normals, they will be removed. To recompute the normals, make sure to use "Mem/LaserScanNormalK" or "Mem/LaserScanNormalRadius" parameters.</extracomment>
            <translation>如果 &gt; 0米,则在创建签名时通过激光扫描进行 voxel 过滤。如果激光扫描有正常,则将予以删除。要重新计算正常,请确保使用 "Mem/LaserScanNormalK" 或 "Mem/LaserScanNormalRadius" 参数。</translation>
        </message>
        <message>
            <source>Mem/LaserScanNormalK</source>
            <extracomment>If &gt; 0 and laser scans don't have normals, normals will be computed with K search neighbors when creating a signature.</extracomment>
            <translation>如果 &gt; 0 和 激光扫描没有正常, 当创建签名时会用 K 搜索邻居来计算正常 。</translation>
        </message>
        <message>
            <source>Mem/LaserScanNormalRadius</source>
            <extracomment>If &gt; 0 m and laser scans don't have normals, normals will be computed with radius search neighbors when creating a signature.</extracomment>
            <translation>如果 &gt; 0 m 和 激光扫描没有正常, 当创建签名时会用半径搜索邻居来计算正常 。</translation>
        </message>
        <message>
            <source>Mem/UseOdomFeatures</source>
            <extracomment>Use odometry features instead of regenerating them.</extracomment>
            <translation>使用odography 特征而不是再生它们。</translation>
        </message>
        <message>
            <source>Mem/UseOdomGravity</source>
            <extracomment>Use odometry instead of IMU orientation to add gravity links to new nodes created. We assume that odometry is already aligned with gravity (e.g., we are using a VIO approach). Gravity constraints are used by graph optimization only if "Optimizer/GravitySigma" is not zero.</extracomment>
            <translation>使用 odography 而不是IMU方向来添加新建节点的重力链接。 我们假设odography 已经与重力一致( 例如, 我们正在使用 VIO 方法) 。 只有在 "Optimizer/GravitySigma" 不为零的情况下才会使用图形优化的重力限制 。</translation>
        </message>
        <message>
            <source>Mem/CovOffDiagIgnored</source>
            <extracomment>Ignore off diagonal values of the covariance matrix.</extracomment>
            <translation>忽略共变量矩阵的对角值。</translation>
        </message>
        <message>
            <source>Mem/GlobalDescriptorStrategy</source>
            <extracomment>Extract global descriptor from sensor data. 0=disabled, 1=PyDescriptor, 2=OnnxDescriptor</extracomment>
            <translation>从传感器数据中提取全球描述符。 0 = 残疾, 1 = Py 描述符, 2 = Onnnx 描述符</translation>
        </message>
        <message>
            <source>Mem/RotateImagesUpsideUp</source>
            <extracomment>Rotate images so that upside is up if they are not already. This can be useful in case the robots don't have all same camera orientation but are using the same map, so that not rotation-invariant visual features can still be used across the fleet.</extracomment>
            <translation>旋转图像, 如果图像还没有, 则会向上旋转 。 这对于机器人没有全部相同的相机方向, 却使用相同的地图, 这样就不会在舰队中使用旋转不动的视觉特征 。</translation>
        </message>
        <message>
            <source>Kp/NNStrategy</source>
            <extracomment>FLANN Linear=0, FLANN KdTree=1, FLANN LSH=2, Brute Force=3, Brute Force GPU=4, FLANN KdTree Single=5, NanoFLANN KdTree=6</extracomment>
            <translation>FLANN线性ar=0,FLANNKdTree=1,FLANNLSH=2, 布鲁特部队=3, Brute Force GPU=4,FLANNKdTree Single=5, NanoFLANN KdTree=6</translation>
        </message>
        <message>
            <source>Kp/IncrementalDictionary</source>
            <extracomment />
            <translation />
        </message>
        <message>
            <source>Kp/IncrementalFlann</source>
            <extracomment>When using FLANN based strategy, add/remove points to its index without always rebuilding the index (the index is only rebuilt when too many of its features have been removed, see "Kp/FlannRebalancingFactor").</extracomment>
            <translation>在使用FLANN基战略时,在不总是重建索引的情况下,将其索引加/删除(该索引仅在删除了太多的特性时才进行重建,见 "Kp/FlannRebalancingFactor" )。</translation>
        </message>
        <message>
            <source>Kp/FlannRebalancingFactor</source>
            <extracomment>Rebuild the incremental FLANN index (see "Kp/IncrementalFlann") once the ratio (factor-1)/factor of its features has been removed, e.g. half of them for a factor of 2. Rebuilding frees the memory of the removed features and speeds up the searches. Features are mostly removed when memory management is enabled ("Rtabmap/TimeThr" or "Rtabmap/MemoryThr"). Set to 1 to never rebuild, which also uses less memory as the features don't have to be referenced one by one.</extracomment>
            <translation>一旦比例(因子-1)/特性要素被删除,例如一半的因子为2,即重建递增FLANN指数(见 "Kp/IncrementalFlann" ) , 重建其中的半因子为2, 从而释放了被删除特性的内存并加快了搜索速度。 当启用内存管理时, 特性大多被删除( "Rtabmap/TimeThr" 或 "Rtabmap/MemoryThr" ) 。 设置为 1 永不重建, 也使用较少的内存, 因为这些特性不必逐个引用。</translation>
        </message>
        <message>
            <source>Kp/FlannThreads</source>
            <extracomment>Number of threads used for FLANN kNN search (batched queries). Set to 0 for all available.</extracomment>
            <translation>用于FLANNkNN 搜索( 挂号查询) 的线索数。 对所有可用选项设置为 0 。</translation>
        </message>
        <message>
            <source>Kp/ByteToFloat</source>
            <extracomment>For Kp/NNStrategy=1, binary descriptors are converted to float by converting each byte to float instead of converting each bit to float. When converting bytes instead of bits, less memory is used and search is faster at the cost of slightly less accurate matching.</extracomment>
            <translation>对于Kp/NNStrategy= 1, 二进制描述符被转换为浮点, 将每个字节转换为浮点, 而不是将每个位段转换为浮点 。 当转换字节而不是位点时, 使用较少的内存, 以略微不精确的匹配为代价搜索更快 。</translation>
        </message>
        <message>
            <source>Kp/MaxDepth</source>
            <extracomment>Filter extracted keypoints by depth (0=inf).</extracomment>
            <translation>按深度筛选的密钥点( 0=inf) 。</translation>
        </message>
        <message>
            <source>Kp/MinDepth</source>
            <extracomment>Filter extracted keypoints by depth.</extracomment>
            <translation>按深度筛选的密钥点 。</translation>
        </message>
        <message>
            <source>Kp/MaxFeatures</source>
            <extracomment>Maximum features extracted from the images (0 means not bounded, &lt;0 means no extraction).</extracomment>
            <translation>从图像中提取的最大功能( 0 表示没有连接, &lt; 0 表示没有提取) 。</translation>
        </message>
        <message>
            <source>Kp/SSC</source>
            <extracomment>If true, SSC (Suppression via Square Covering) is applied to limit keypoints.</extracomment>
            <translation>如果情况属实,则使用SSC(通过广场覆盖进行压缩)来限制关键点。</translation>
        </message>
        <message>
            <source>Kp/BadSignRatio</source>
            <extracomment>Bad signature ratio. If Kp/MaxFeatures=0, the ratio is computed from the average number of words per signature (less than Ratio x AverageWordsPerImage = bad).</extracomment>
            <translation>错误的签名比率。 如果Kp/MaxFeatures= 0, 则根据每个签名的平均字数计算该比率( 小于比率 x 平均WordsPerImaage = bad)。</translation>
        </message>
        <message>
            <source>Kp/NndrRatio</source>
            <extracomment>NNDR ratio (A matching pair is detected, if its distance is closer than X times the distance of the second nearest neighbor.)</extracomment>
            <translation>NNDR 比例(如果距离比第二近邻的距离近X倍,则检测到匹配对数 。 )</translation>
        </message>
        <message>
            <source>Kp/DetectorStrategy</source>
            <extracomment>0=SURF 1=SIFT 2=ORB 3=FAST/FREAK 4=FAST/BRIEF 5=GFTT/FREAK 6=GFTT/BRIEF 7=BRISK 8=GFTT/ORB 9=KAZE 10=ORB-OCTREE 11=SuperPoint 12=SURF/FREAK 13=GFTT/DAISY 14=SURF/DAISY 15=PyDetector 16=SuperPoint-Rpautrat 17=OnnxDetector</extracomment>
            <translation>0=SURF1=SIFT2=ORB3=FAST/FREAK4=FAST/BRIEF5=GFTT/FREAK6=GFTT/BRIEF7= BRISK 8=GFTT/ORB9= KAZE 10=ORB-OCTREE 11=SuperPoint12=SURF/FREAK13=GFTT/DAISY14=SURF/DAISY15= Py探测器 16=SuperPoint-Rpautrat 17= Onnx探测器</translation>
        </message>
        <message>
            <source>Kp/TfIdfLikelihoodUsed</source>
            <extracomment>Use of the td-idf strategy to compute the likelihood.</extracomment>
            <translation>使用 td- idf 策略计算可能性 。</translation>
        </message>
        <message>
            <source>Kp/Parallelized</source>
            <extracomment>If the dictionary update and signature creation were parallelized.</extracomment>
            <translation>如果将字典更新和签名创建平行化 。</translation>
        </message>
        <message>
            <source>Kp/RoiRatios</source>
            <extracomment>Region of interest ratios [left, right, top, bottom].</extracomment>
            <translation>利率区域[左、右、上、下]。</translation>
        </message>
        <message>
            <source>Kp/DictionaryPath</source>
            <extracomment>Path of the pre-computed dictionary</extracomment>
            <translation>预编词典路径</translation>
        </message>
        <message>
            <source>Kp/NewWordsComparedTogether</source>
            <extracomment>When adding new words to dictionary, they are compared also with each other (to detect same words in the same signature).</extracomment>
            <translation>在字典中添加新单词时,它们也会相互比较(在同一签名中检测到相同的单词)。</translation>
        </message>
        <message>
            <source>Kp/FlannIndexSaved</source>
            <extracomment>Save FLANN index during localization session (when Mem/IncrementalMemory=false). The FLANN index will be saved to database after the first time localization mode is used, then on next sessions, the index is reloaded from the database instead of being rebuilt again. This can save significant loading time when the visual word dictionary is big (&gt;1M words). Note that if the dictionary is modified (parameters or data), the index will be rebuilt and saved again on the next session. Ignored on initialization if Mem/InitWMWithAllNodes is enabled.</extracomment>
            <translation>在定位会话中保存FLANN索引( 当Mem/IncrementalMemory= false) 。 在第一次使用定位模式后,FLANN索引将保存到数据库,然后在下一期会话中,该索引将从数据库中重新装入,而不是再重建。 当视觉字典是巨大的时, 这可以节省大量的装入时间( &gt; 1M 单词 ) 。 请注意,如果字典(参数或数据)被修改,索引将在下个会话中重建并保存。 如果启用Mem/InitWMWithAllNodes, 初始化时忽略 。</translation>
        </message>
        <message>
            <source>Kp/SerializeWithChecksum</source>
            <extracomment>On serialization of the FLANN index, compute checksum of the data used by the FLANN index. This adds a slight overhead on serialization/deserialization to make sure that the dictionary data correspond to same data used when the index was built.</extracomment>
            <translation>在对FLANN指数进行序列化时,计算FLANN指数使用的数据的校验和。 这增加了对序列化/脱序化的微小间接值,以确保字典数据与构建该指数时使用的数据相符。</translation>
        </message>
        <message>
            <source>Kp/SubPixWinSize</source>
            <extracomment>See cv::cornerSubPix().</extracomment>
            <translation>见cv::cornerSubPix ()。</translation>
        </message>
        <message>
            <source>Kp/SubPixIterations</source>
            <extracomment>See cv::cornerSubPix(). 0 disables sub pixel refining.</extracomment>
            <translation>见 cv: cornerSubPix (). 0 禁用子像素精炼 。</translation>
        </message>
        <message>
            <source>Kp/SubPixEps</source>
            <extracomment>See cv::cornerSubPix().</extracomment>
            <translation>见cv::cornerSubPix ()。</translation>
        </message>
        <message>
            <source>Kp/GridRows</source>
            <extracomment>Number of rows of the grid used to extract uniformly "Kp/MaxFeatures / grid cells" features from each cell.</extracomment>
            <translation>用于统一从每个单元格提取“Kp/MaxFeatures/网格”特性的网格行数。</translation>
        </message>
        <message>
            <source>Kp/GridCols</source>
            <extracomment>Number of columns of the grid used to extract uniformly "Kp/MaxFeatures / grid cells" features from each cell.</extracomment>
            <translation>用于统一从每个单元格提取“Kp/MaxFeatures/网格”特性的网格列数。</translation>
        </message>
        <message>
            <source>DbSqlite3/InMemory</source>
            <extracomment>Using database in the memory instead of a file on the hard disk.</extracomment>
            <translation>使用存储数据库而不是硬盘上的文件 。</translation>
        </message>
        <message>
            <source>DbSqlite3/CacheSize</source>
            <extracomment>PRAGMA cache_size: number of database pages kept in SQLite's page cache (approx. cacheSize * page_size bytes, often ~4 KiB per page). Larger values reduce disk I/O when the working set fits in RAM. SQLite built-in default is typically 2000 pages.</extracomment>
            <translation>PRAGMA 缓存_ 大小: 在 SQLite 页面缓存中保存的数据库页数( 大约为 缓存) Size * page_ size bytes, 通常为 ~ 4 KiB / page) 。 当工作组适合 RAM 时, 较大值会减少磁盘 I/ O 。 SQLite 内建默认为 2000 页 。</translation>
        </message>
        <message>
            <source>DbSqlite3/JournalMode</source>
            <extracomment>PRAGMA journal_mode: rollback journal storage. See sqlite.org/pragma.html#pragma_journal_mode for more details. 0=DELETE (SQLite default): journal file deleted after each commit. 1=TRUNCATE: journal truncated to zero length. 2=PERSIST: journal file kept, header zeroed after commit. 3=MEMORY: journal in RAM only; faster, weaker crash safety. 4=OFF: no journal; fastest, risk of corruption on crash.</extracomment>
            <translation>PRAGMA 日记_ mode : 回滚日记存储。 详情请见 sqlite. org/ pragma. html# pragma_ journal_ mode 。 0=DELETE (SQLite 默认) : 每次承诺后都删除日记文件 。 1= TRUNCATE: 日记短写到零长度 。 2= PERSIST: 保留日记文件, 承诺后头头零 。 3=MEMORY: 日记只保存在 RAM; 更快、 较弱的崩溃安全性 。 4= OFF: 没有日记; 崩溃时腐败风险最快 。</translation>
        </message>
        <message>
            <source>DbSqlite3/Synchronous</source>
            <extracomment>PRAGMA synchronous: how aggressively SQLite syncs the database to disk. See sqlite.org/pragma.html#pragma_synchronous for more details. 0=OFF: no wait for persistent storage; fastest, corruption possible on power loss. 1=NORMAL: sync at critical moments (common SQLite default with WAL). 2=FULL (SQLite safest default): sync after every commit; slowest.</extracomment>
            <translation>PRAGMA 同步 : SQLite 如何积极地将数据库同步到磁盘上 。 详情请见 sqlite. org/ pragma. html# pragma_ synchronous 。 0= OFF: 不等待持续存储; 最快的, 失去权力时可能出现腐败 。 1= NORMAL: 在关键时刻同步( SQLite 默认为 WAL ) 。 2= FLUL( SQLite 最安全默认 ) : 在每个承诺后同步 ; 最慢 。</translation>
        </message>
        <message>
            <source>DbSqlite3/TempStore</source>
            <extracomment>PRAGMA temp_store: where SQLite stores temporary tables and indices. See sqlite.org/pragma.html#pragma_temp_store for more details. 0=DEFAULT: SQLite compile-time default (often on-disk temp files). 1=FILE: temporary files in the system temp directory. 2=MEMORY: temporary data in RAM when possible.</extracomment>
            <translation>PRAGMA 临时_ store: SQLite 存储临时表格和指数的地方。 详情请见 sqlite. org/ pragma. html# pragma_temp_ storee 。 0=DEFALT: SQLite 汇编- 时间默认值( 通常在发布临时文件) 1= FILE: 系统临时目录中的临时文件。 2= MEMORY: 尽可能在内存中的临时数据 。</translation>
        </message>
        <message>
            <source>Db/TargetVersion</source>
            <extracomment>Target database version for backward compatibility purpose. Only Major and minor versions are used and should be set (e.g., 0.19 vs 0.20 or 1.0 vs 2.0). Patch version is ignored (e.g., 0.20.1 and 0.20.3 will generate a 0.20 database).</extracomment>
            <translation>用于后向兼容目的的目标数据库版本。 仅使用主要版本和次要版本, 并且应该设置( 例如, 0. 19 vs 0. 0. 20 或 1.0 vs 2. 0) 。 补丁版本被忽略( 如 0. 20.1 和 0. 0. 0. 3 将生成 0. 20 数据库 ) 。</translation>
        </message>
        <message>
            <source>Db/DescriptorQuantization</source>
            <extracomment>Quantize float descriptors (e.g., SIFT, SURF, SuperPoint) on 8 or 16 bits per element to reduce the database size, 0 means disabled (raw 32 bits floats). Each descriptor is quantized linearly between its own minimum and maximum values (saved with it), making 128 elements descriptors 3.8x (8 bits) or 1.9x (16 bits) smaller. Descriptors are quantized right after extraction, so that loop closure detection and visual registration use the same descriptors in the current session than after reloading the database. Binary descriptors (e.g., ORB) are not affected. Databases created by rtabmap &gt;= 0.25 cannot be opened by older versions. Ignored for databases with version &lt; 0.25.</extracomment>
            <translation>以每元素8或16位数量化浮标描述(例如SIFT、SURF、SuperPoint 以缩小数据库大小, 0 表示禁用( 拖32位数浮标)。 每个描述符在其本身的最小值和最大值之间(用它保存)进行线性量化,使128个元素的描述符3.8x(8比特)或1.9x(16比特)小一些。 提取后立即对描述词进行量化,以便回环探测和视觉登记在当前会话中使用与重新装入数据库后相同的描述词。 二进制描述符(如ORB不受影响。 由 rtabmap = 0. 25 创建的数据库不能用旧版本打开 。 忽略版本 &lt; 0.25 的数据库。</translation>
        </message>
        <message>
            <source>SURF/Extended</source>
            <extracomment>Extended descriptor flag (true - use extended 128-element descriptors; false - use 64-element descriptors).</extracomment>
            <translation>扩展描述符标志( 真正 - 使用扩展 128 元素描述符; 虚假 - 使用64 元素描述符)。</translation>
        </message>
        <message>
            <source>SURF/HessianThreshold</source>
            <extracomment>Threshold for hessian keypoint detector used in SURF.</extracomment>
            <translation>SURF中使用的赫斯语关键点探测器的阈值 。</translation>
        </message>
        <message>
            <source>SURF/Octaves</source>
            <extracomment>Number of pyramid octaves the keypoint detector will use.</extracomment>
            <translation>金字塔八进制数 关键点探测器将使用。</translation>
        </message>
        <message>
            <source>SURF/OctaveLayers</source>
            <extracomment>Number of octave layers within each octave.</extracomment>
            <translation>每个八进制中的八进制层数 。</translation>
        </message>
        <message>
            <source>SURF/Upright</source>
            <extracomment>Up-right or rotated features flag (true - do not compute orientation of features; false - compute orientation).</extracomment>
            <translation>垂直或旋转的特征标志( 真实 - 不计算特征方向; 错误 - 计算方向) 。</translation>
        </message>
        <message>
            <source>SURF/GpuVersion</source>
            <extracomment>GPU-SURF: Use GPU version of SURF. This option is enabled only if OpenCV is built with CUDA and GPUs are detected.</extracomment>
            <translation>GPU-SURF: 使用SURF的 GPU 版本。 此选项只有在OpenCV与CUDA和 GPU 一起构建时才启用 。</translation>
        </message>
        <message>
            <source>SURF/GpuKeypointsRatio</source>
            <extracomment>Used with SURF GPU.</extracomment>
            <translation>用于SURFGPU 。</translation>
        </message>
        <message>
            <source>SIFT/NOctaveLayers</source>
            <extracomment>The number of layers in each octave. 3 is the value used in D. Lowe paper. The number of octaves is computed automatically from the image resolution. Not used by CudaSift, the number of octaves is still computed automatically.</extracomment>
            <translation>每个八度的层数。D. Lowe 的论文使用 3 层。程序根据图像分辨率自动计算八度数。CudaSift 忽略此参数，仍会自动计算八度数。</translation>
        </message>
        <message>
            <source>SIFT/ContrastThreshold</source>
            <extracomment>The contrast threshold used to filter out weak features in semi-uniform (low-contrast) regions. The larger the threshold, the less features are produced by the detector. Not used by CudaSift (see SIFT/GaussianThreshold instead).</extracomment>
            <translation>用于过滤半统一(低调)区域薄弱特征的对比阈值。 阈值越大, 探测器产生的特征就越少。 CudaSift 不使用( 代之以SIFT/GaussianThreshold 。</translation>
        </message>
        <message>
            <source>SIFT/EdgeThreshold</source>
            <extracomment>The threshold used to filter out edge-like features. Note that the its meaning is different from the contrastThreshold, i.e. the larger the edgeThreshold, the less features are filtered out (more features are retained).</extracomment>
            <translation>用来过滤边缘相似特性的阈值。 请注意, 其含义与对比值Treshold不同, 即边缘Treshold越大, 被过滤的特性越少( 保留了更多的特性 ) 。</translation>
        </message>
        <message>
            <source>SIFT/Sigma</source>
            <extracomment>The sigma of the Gaussian applied to the input image at the octave #0. If your image is captured with a weak camera with soft lenses, you might want to reduce the number.</extracomment>
            <translation>Gaussian 的西格玛应用到八进制图像 # 0。 如果您的图像被一个软相机所捕捉, 您可能想要减少数字 。</translation>
        </message>
        <message>
            <source>SIFT/PreciseUpscale</source>
            <extracomment>Whether to enable precise upscaling in the scale pyramid (OpenCV &gt;= 4.8).</extracomment>
            <translation>是否允许精确提升金字塔的缩放( P)OpenCV &gt;= 4.8).</translation>
        </message>
        <message>
            <source>SIFT/RootSIFT</source>
            <extracomment>Apply RootSIFT normalization of the descriptors.</extracomment>
            <translation>应用 RootSIFT 描述符的常规化 。</translation>
        </message>
        <message>
            <source>SIFT/Gpu</source>
            <extracomment>CudaSift: Use GPU version of SIFT. This option is enabled only if RTAB-Map is built with CudaSift dependency and GPUs are detected.</extracomment>
            <translation>CudaSift: 使用SIFT的 GPU 版本 。 此选项只有在RTAB-Map与 CudaSift 依赖关系和 GPU 被检测到时才启用 。</translation>
        </message>
        <message>
            <source>SIFT/GaussianThreshold</source>
            <extracomment>CudaSift: Threshold on difference of Gaussians for feature pruning. The higher the threshold, the less features with low response/hessian are produced by the detector.</extracomment>
            <translation>CudaSift: 高斯人对地貌剪裁的差值阈值。 越高, 反应低/ 重度低的地貌则由探测器生成 。</translation>
        </message>
        <message>
            <source>SIFT/MaxGaussianThreshold</source>
            <extracomment>CudaSift: Maximum threshold on difference of Gaussians for feature pruning (ignored if smaller or equal than SIFT/GaussianThreshold). The lower the threshold, the less features with high response/hessian are produced by the detector.</extracomment>
            <translation>CudaSift: 高斯人特征剪裁的最大差值(如果小于或等于SIFT/GaussianThreshold,则不明显) 。 下限, 高反应率/ 重度的特性较少, 由探测器生成 。</translation>
        </message>
        <message>
            <source>SIFT/Upscale</source>
            <extracomment>CudaSift: Whether to enable upscaling.</extracomment>
            <translation>CudaSift: 是否启用升级 。</translation>
        </message>
        <message>
            <source>BRIEF/Bytes</source>
            <extracomment>Bytes is a length of descriptor in bytes. It can be equal 16, 32 or 64 bytes.</extracomment>
            <translation>字节是用字节表示的描述符长度。 它可以是 16、 32 或 64 字节 。</translation>
        </message>
        <message>
            <source>FAST/Threshold</source>
            <extracomment>Threshold on difference between intensity of the central pixel and pixels of a circle around this pixel.</extracomment>
            <translation>中心像素与其周围圆环像素之间的灰度差阈值。</translation>
        </message>
        <message>
            <source>FAST/NonmaxSuppression</source>
            <extracomment>If true, non-maximum suppression is applied to detected corners (keypoints).</extracomment>
            <translation>如果情况属实,则对检测到的角(关键点)施以非最大抑制。</translation>
        </message>
        <message>
            <source>FAST/Gpu</source>
            <extracomment>GPU-FAST: Use GPU version of FAST. This option is enabled only if OpenCV is built with CUDA and GPUs are detected.</extracomment>
            <translation>GPU- FAST : 使用 FAST 的 GPU 版本。 只有当OpenCV与CUDA和 GPU 一起构建时, 此选项才启用 。</translation>
        </message>
        <message>
            <source>FAST/GpuKeypointsRatio</source>
            <extracomment>Used with FAST GPU.</extracomment>
            <translation>与 FAST GPU 使用。</translation>
        </message>
        <message>
            <source>FAST/MinThreshold</source>
            <extracomment>Minimum threshold. Used only when FAST/GridRows and FAST/GridCols are set.</extracomment>
            <translation>最小阈值。 仅在设定FAST/GridRows和FAST/GridCols时使用 。</translation>
        </message>
        <message>
            <source>FAST/MaxThreshold</source>
            <extracomment>Maximum threshold. Used only when FAST/GridRows and FAST/GridCols are set.</extracomment>
            <translation>最大阈值。 只有在FAST/GridRows和FAST/GridCols设定时才会使用 。</translation>
        </message>
        <message>
            <source>FAST/GridRows</source>
            <extracomment>Grid rows (0 to disable). Adapts the detector to partition the source image into a grid and detect points in each cell.</extracomment>
            <translation>网格行 (0 ) 禁用。 使探测器能够将源图像分割成网格, 并检测每个单元格中的点 。</translation>
        </message>
        <message>
            <source>FAST/GridCols</source>
            <extracomment>Grid cols (0 to disable). Adapts the detector to partition the source image into a grid and detect points in each cell.</extracomment>
            <translation>格子( 0 ) 。 使探测器能够将源图像分割成网格, 并在每个单元格中检测点 。</translation>
        </message>
        <message>
            <source>FAST/CV</source>
            <extracomment>Enable FastCV implementation if non-zero (and RTAB-Map is built with FastCV support). Values should be 9 and 10.</extracomment>
            <translation>如果非零( 且RTAB-Map由FastCV支持构建 ) , 则启用FastCV执行。 值应该是 9 和 10 。</translation>
        </message>
        <message>
            <source>GFTT/QualityLevel</source>
            <extracomment />
            <translation />
        </message>
        <message>
            <source>GFTT/MinDistance</source>
            <extracomment />
            <translation />
        </message>
        <message>
            <source>GFTT/BlockSize</source>
            <extracomment />
            <translation />
        </message>
        <message>
            <source>GFTT/UseHarrisDetector</source>
            <extracomment />
            <translation />
        </message>
        <message>
            <source>GFTT/K</source>
            <extracomment />
            <translation />
        </message>
        <message>
            <source>GFTT/Gpu</source>
            <extracomment>GPU-GFTT: Use GPU version of GFTT. This option is enabled only if OpenCV&gt;=3 is built with CUDA and GPUs are detected.</extracomment>
            <translation>GPU-GFTT: 使用GFTT的 GPU 版本。 只有当OpenCV{% 3 与CUDA和 GPUs 一起建立时, 此选项才启用 。</translation>
        </message>
        <message>
            <source>ORB/ScaleFactor</source>
            <extracomment>Pyramid decimation ratio, greater than 1. scaleFactor==2 means the classical pyramid, where each next level has 4x less pixels than the previous, but such a big scale factor will degrade feature matching scores dramatically. On the other hand, too close to 1 scale factor will mean that to cover certain scale range you will need more pyramid levels and so the speed will suffer.</extracomment>
            <translation>金字塔的毁灭率高于1. 比例尺Factor = 2 表示古典金字塔, 下一级每一级比前一级少4x像素, 但如此大的比喻会大大降低与得分相匹配的特征。 另一方面, 太接近于1 比例系数意味着要覆盖一定的尺度范围, 您需要更多金字塔级, 速度也会受到影响 。</translation>
        </message>
        <message>
            <source>ORB/NLevels</source>
            <extracomment>The number of pyramid levels. The smallest level will have linear size equal to input_image_linear_size/pow(scaleFactor, nlevels).</extracomment>
            <translation>金字塔级的数量。 最小的级别将具有等于输入_ image_ linear_ size/ pow( 比例控制器、 n 级别) 的线性大小 。</translation>
        </message>
        <message>
            <source>ORB/EdgeThreshold</source>
            <extracomment>This is size of the border where the features are not detected. It should roughly match the patchSize parameter.</extracomment>
            <translation>不检测特征的图像边缘宽度，应大致与 patchSize 参数一致。</translation>
        </message>
        <message>
            <source>ORB/FirstLevel</source>
            <extracomment>It should be 0 in the current implementation.</extracomment>
            <translation>在当前执行中,应该为0。</translation>
        </message>
        <message>
            <source>ORB/WTA_K</source>
            <extracomment>The number of points that produce each element of the oriented BRIEF descriptor. The default value 2 means the BRIEF where we take a random point pair and compare their brightnesses, so we get 0/1 response. Other possible values are 3 and 4. For example, 3 means that we take 3 random points (of course, those point coordinates are random, but they are generated from the pre-defined seed, so each element of BRIEF descriptor is computed deterministically from the pixel rectangle), find point of maximum brightness and output index of the winner (0, 1 or 2). Such output will occupy 2 bits, and therefore it will need a special variant of Hamming distance, denoted as NORM_HAMMING2 (2 bits per bin). When WTA_K=4, we take 4 random points to compute each bin (that will also occupy 2 bits with possible values 0, 1, 2 or 3).</extracomment>
            <translation>生成方向BRIEF描述符中每个元素的点数 。 默认值 2 是指BRIEF, 即我们使用随机点配对来比较它们的亮度, 所以我们得到 0/1 的响应 。 其他可能的数值是3和4。 例如,3 表示我们取三个随机点( 当然, 这些点坐标是随机的, 但它们是由预定义的种子生成的, 所以每个BRIEF描述符的元素 都由像素矩形来计算 ) , 找到赢家的最大亮度和输出指数点 ( 0、 1 或 2) 。 这种输出将占取 2 位, 因此它需要一种特殊的 Hamming 距离变体, 被称为 NORM_ HAMING 2 ( 2 位元/ 垃圾桶) 。 当 WTA_ K= 4 时, 我们用 4 个随机点来计算每个垃圾桶( 这也会占用 2 位元, 可能值为 0, 1, 2 或 3 ) 。</translation>
        </message>
        <message>
            <source>ORB/ScoreType</source>
            <extracomment>The default HARRIS_SCORE=0 means that Harris algorithm is used to rank features (the score is written to KeyPoint::score and is used to retain best nfeatures features); FAST_SCORE=1 is alternative value of the parameter that produces slightly less stable keypoints, but it is a little faster to compute.</extracomment>
            <translation>默认的 HARRIS_ SCORE=0 表示使用 Harris 算法来排位特征( 分数写入 Keypoint :: 分数并用于保留最佳功能特性); FAST_ SCORE=1 是产生略为稳定的键点的参数的替代值, 但计算速度要快一点 。</translation>
        </message>
        <message>
            <source>ORB/PatchSize</source>
            <extracomment>size of the patch used by the oriented BRIEF descriptor. Of course, on smaller pyramid layers the perceived image area covered by a feature will be larger.</extracomment>
            <translation>方向使用的补丁大小 BRIEF 当然,在较小的金字塔层上,一个特征覆盖的图像区域会更大。</translation>
        </message>
        <message>
            <source>ORB/Gpu</source>
            <extracomment>GPU-ORB: Use GPU version of ORB. This option is enabled only if OpenCV is built with CUDA and GPUs are detected.</extracomment>
            <translation>GPU-ORB: 使用ORB的 GPU 版本。 此选项只有在OpenCV与CUDA和 GPU 一起构建时才启用 。</translation>
        </message>
        <message>
            <source>FREAK/OrientationNormalized</source>
            <extracomment>Enable orientation normalization.</extracomment>
            <translation>启用方向正常化 。</translation>
        </message>
        <message>
            <source>FREAK/ScaleNormalized</source>
            <extracomment>Enable scale normalization.</extracomment>
            <translation>启用比例正常化 。</translation>
        </message>
        <message>
            <source>FREAK/PatternScale</source>
            <extracomment>Scaling of the description pattern.</extracomment>
            <translation>描述模式的缩放 。</translation>
        </message>
        <message>
            <source>FREAK/NOctaves</source>
            <extracomment>Number of octaves covered by the detected keypoints.</extracomment>
            <translation>检测到的键点覆盖的八进制数 。</translation>
        </message>
        <message>
            <source>BRISK/Thresh</source>
            <extracomment>FAST/AGAST detection threshold score.</extracomment>
            <translation>FAST/AGAST检测分数</translation>
        </message>
        <message>
            <source>BRISK/Octaves</source>
            <extracomment>Detection octaves. Use 0 to do single scale.</extracomment>
            <translation>检测八进制。 使用 0 来进行单比例 。</translation>
        </message>
        <message>
            <source>BRISK/PatternScale</source>
            <extracomment>Apply this scale to the pattern used for sampling the neighbourhood of a keypoint.</extracomment>
            <translation>将此比例适用于用于取样某个关键点附近位置的图案 。</translation>
        </message>
        <message>
            <source>KAZE/Extended</source>
            <extracomment>Set to enable extraction of extended (128-byte) descriptor.</extracomment>
            <translation>设置以启用扩展描述符( 128- byte) 的提取 。</translation>
        </message>
        <message>
            <source>KAZE/Upright</source>
            <extracomment>Set to enable use of upright descriptors (non rotation-invariant).</extracomment>
            <translation>设置为启用直线描述符( 非旋转变量) 。</translation>
        </message>
        <message>
            <source>KAZE/Threshold</source>
            <extracomment>Detector response threshold to accept keypoint.</extracomment>
            <translation>检测器反应阈值以接受关键点 。</translation>
        </message>
        <message>
            <source>KAZE/NOctaves</source>
            <extracomment>Maximum octave evolution of the image.</extracomment>
            <translation>图像的最大八进制 。</translation>
        </message>
        <message>
            <source>KAZE/NOctaveLayers</source>
            <extracomment>Default number of sublevels per scale level.</extracomment>
            <translation>默认的子级别数量 。</translation>
        </message>
        <message>
            <source>KAZE/Diffusivity</source>
            <extracomment>Diffusivity type: 0=DIFF_PM_G1, 1=DIFF_PM_G2, 2=DIFF_WEICKERT or 3=DIFF_CHARBONNIER.</extracomment>
            <translation>差异类型: 0=DIFF_ PM_ G1, 1=DIFF_ PM_ G2, 2=DIFF_ WEICKERT 或 3=DIFF_ CHARBONNIER 。</translation>
        </message>
        <message>
            <source>SuperPoint/ModelPath</source>
            <extracomment>[Required] Path to pre-trained weights Torch file of SuperPoint (*.pt).</extracomment>
            <translation>[要求]SuperPoint*.pt 的预修重量火炬文件路径 。</translation>
        </message>
        <message>
            <source>SuperPoint/Threshold</source>
            <extracomment>Detector response threshold to accept keypoint.</extracomment>
            <translation>检测器反应阈值以接受关键点 。</translation>
        </message>
        <message>
            <source>SuperPoint/NMS</source>
            <extracomment>If true, non-maximum suppression is applied to detected keypoints.</extracomment>
            <translation>如果正确,则对检测到的密钥点应用非最大抑制。</translation>
        </message>
        <message>
            <source>SuperPoint/NMSRadius</source>
            <extracomment>[SuperPoint/NMS=true] Minimum distance (pixels) between keypoints.</extracomment>
            <translation>SuperPoint/NMS= tre] 关键点之间的最小距离( 像素) 。</translation>
        </message>
        <message>
            <source>SuperPoint/Cuda</source>
            <extracomment>Use Cuda device for Torch, otherwise CPU device is used by default.</extracomment>
            <translation>使用 Cuda 设备作为火炬, 否则默认使用 CPU 设备 。</translation>
        </message>
        <message>
            <source>SuperPointRpautrat/WeightsPath</source>
            <extracomment>[Required] SuperPoint weights file (*.pth).</extracomment>
            <translation>[要SuperPoint重量文件*.pth 。</translation>
        </message>
        <message>
            <source>SuperPointRpautrat/ModelPath</source>
            <extracomment>[Required] SuperPoint python model file (superpoint_pytorch.py).</extracomment>
            <translation>[要求]SuperPointpython 模型文件( 超级点_ pytoch. py) 。</translation>
        </message>
        <message>
            <source>SuperPointRpautrat/Threshold</source>
            <extracomment>Detector response threshold to accept keypoint.</extracomment>
            <translation>检测器反应阈值以接受关键点 。</translation>
        </message>
        <message>
            <source>SuperPointRpautrat/NMS</source>
            <extracomment>If true, non-maximum suppression is applied to detected keypoints.</extracomment>
            <translation>如果正确,则对检测到的密钥点应用非最大抑制。</translation>
        </message>
        <message>
            <source>SuperPointRpautrat/NMSRadius</source>
            <extracomment>[SuperPointRpautrat/NMS=true] Minimum distance (pixels) between keypoints.</extracomment>
            <translation>SuperPointRpautrat/NMS= tre] 关键点之间的最小距离( 像素) 。</translation>
        </message>
        <message>
            <source>SuperPointRpautrat/Cuda</source>
            <extracomment>Use Cuda device for Torch, otherwise CPU device is used by default.</extracomment>
            <translation>使用 Cuda 设备作为火炬, 否则默认使用 CPU 设备 。</translation>
        </message>
        <message>
            <source>PyDetector/Path</source>
            <extracomment>Path to python script file (see available ones in rtabmap/corelib/src/python/*). See the header to see where the script should be copied.</extracomment>
            <translation>Python 脚本文件的路径( 参见 rtabmap/ corelib/ src/ python/ * 中的可用路径) 。 请查看页眉查看脚本的复制位置 。</translation>
        </message>
        <message>
            <source>PyDetector/Cuda</source>
            <extracomment>Use cuda.</extracomment>
            <translation>使用 CUDA。</translation>
        </message>
        <message>
            <source>OnnxDetector/ModelPath</source>
            <extracomment>[Required] Path to the ONNX model (*.onnx) of the detector/descriptor, e.g., SuperPoint. See rtabmap/corelib/src/onnx/README.md for the expected inputs/outputs of the model and how to export one.</extracomment>
            <translation>[要求]检测器/描述器的ONNX模型*.onnx路径,例如SuperPoint。关于模型的预期投入/产出和如何导出,见rtabmap/corelib/src/onnx/README.md。</translation>
        </message>
        <message>
            <source>OnnxDetector/Threshold</source>
            <extracomment>Keep only keypoints with a score above this threshold (0 means that only the threshold inside the model is used). See also the Onnx/* parameters.</extracomment>
            <translation>只保留比值高于此阈值的键点( 0 表示只使用模型内的阈值) 。 ưμ㼯A</translation>
        </message>
        <message>
            <source>Onnx/Provider</source>
            <extracomment>ONNX Runtime execution provider used by OnnxDetector, OnnxMatcher and OnnxDescriptor: 0=CPU, 1=CUDA, 2=TensorRT, 3=OpenVINO. A provider not available in the ONNX Runtime library falls back to CPU.</extracomment>
            <translation>Onnnx探测器、OnnxMatcher和Onnx描述器使用的运行时执行器: 0=CPU, 1=CUDA, 2=TensorRT, 3=OpenVINO。 Onnnx运行时库中无法提供的服务器返回 CPU 。</translation>
        </message>
        <message>
            <source>Onnx/TensorRTFp16</source>
            <extracomment>[Onnx/Provider=2] Build the TensorRT engines in FP16.</extracomment>
            <translation>Onnx/Provider=2] 在 FP16 中建造 TensorRT 引擎。</translation>
        </message>
        <message>
            <source>Onnx/TensorRTCachePath</source>
            <extracomment>[Onnx/Provider=2] Directory where the TensorRT engines are cached (building an engine takes seconds to minutes). Empty means the "tensorrt_cache" folder of Rtabmap/WorkingDirectory.</extracomment>
            <translation>Onnx/Provider=2] 缓存 TensorRT 引擎的目录( 建立引擎需要几秒钟到几分钟) 。 空是指Rtabmap/WorkingDirectory的“ tensort_ cache ” 文件夹 。</translation>
        </message>
        <message>
            <source>Onnx/TensorRTMaxKeypoints</source>
            <extracomment>[Onnx/Provider=2] Largest number of keypoints per image the TensorRT engine of OnnxMatcher is built for, so that it is built once. Above, only the keypoints with the highest responses are matched. 0 means no limit: the engine is built again (seconds) each time an image has more (or fewer) keypoints than all the previous ones.</extracomment>
            <translation>Onnx/Provider=2] 每个图像的最大密钥点是OnnxMatcher的 TensorRT 引擎, 这样它就能建好一次 。 上面, 只有响应率最高的密钥点才能匹配 。 0 表示没有限制 : 每当图像比以前所有的密钥点都多( 或少) 时, 引擎就会再建( 秒 ) 。</translation>
        </message>
        <message>
            <source>Onnx/OpenVINODevice</source>
            <extracomment>[Onnx/Provider=3] OpenVINO device: "CPU", "GPU" ("GPU.0", "GPU.1"... with many), "NPU", or "AUTO"/"AUTO:GPU,CPU" to let OpenVINO choose.</extracomment>
            <translation>[Onnx/ProviderOpenVINO 设备 : "CPU", "GPU" (GPU.0), "GPU.1" , 有很多"NPU", "AUTO" /"AUTO:GPU, CPU" , 让 OpenVINO 选择 。</translation>
        </message>
        <message>
            <source>Onnx/OpenVINOPrecision</source>
            <extracomment>[Onnx/Provider=3] OpenVINO inference precision: 0=device default (FP32 on CPU, FP16 on GPU and NPU), 1=FP32, 2=FP16, 3=ACCURACY (the model's own precision).</extracomment>
            <translation>Onnx/Provider= 3] OpenVINO 推论精度: 0= 默认设备( CPU的FP32, GPU 和 NPU的FP16), 1= FP32, 2 = FP16, 3 = ACCURACY( 模型本身的精度)。</translation>
        </message>
        <message>
            <source>Onnx/OpenVINOCachePath</source>
            <extracomment>[Onnx/Provider=3] Directory where OpenVINO caches the compiled models (compiling for GPU or NPU takes seconds). Empty means the "openvino_cache" folder of Rtabmap/WorkingDirectory.</extracomment>
            <translation>Onnx/Provider=3] OpenVINO 缓存已编译模型的目录(为 GPU 或 NPU 编译需要秒) 。 空是指Rtabmap/WorkingDirectory的“ openvino_ cache” 文件夹 。</translation>
        </message>
        <message>
            <source>Onnx/OpenVINOLibraryPath</source>
            <extracomment>[Onnx/Provider=3] Path to the OpenVINO execution provider plugin (onnxruntime-ep-openvino), e.g. "/opt/onnxruntime-ep-openvino/libonnxruntime_providers_openvino_plugin.so", used when OpenVINO is not built in the ONNX Runtime library. Empty means its default file name, searched like any shared library.</extracomment>
            <translation>[Onnx/Provider=3) OpenVINO 执行提供者插件的路径(nnxruntime-ep-openvino),例如“/opt/onxruntime-ep-openvino/libonnxruntime_providers_openvino_plugin.so”, 用于 OpenVINO 不在 ONX 运行时间库中构建时使用。 空是指默认的文件名, 搜索时像任何共享的库一样 。</translation>
        </message>
        <message>
            <source>Bayes/VirtualPlacePriorThr</source>
            <extracomment>Virtual place prior. Considering that we are at a new place, this is the prior probability to move again to a new place (unvisited location). The prior probability to move to a previously visited location is 1 - VirtualPlacePriorThr (split equally against all previously visited locations).</extracomment>
            <translation>虚拟位置之前。 考虑到我们位于一个新的位置, 这是再次移动到新位置( 未访问位置) 的概率。 移动到之前访问过的位置的概率是 1 - 虚拟PlacePriorThr( 与之前访问过的所有位置相同 ) 。</translation>
        </message>
        <message>
            <source>Bayes/PredictionLC</source>
            <extracomment>Prediction of loop closures (Gaussian-like, here with sigma=1.6) - Format: {VirtualPlaceProb, LoopClosureProb, NeighborLvl1, NeighborLvl2, ...}. Considering we are at a previously visited location, the first value is the probability to move to a new place (unvisited location), the second value is the probability to stay at the same location, the third value is the probability to move to a neighbor or loop closure at the first depth level, the fourth value is the probability to move to a neighbor or loop closure at the second depth level, etc. If the sum of the values is not 1, the difference is normalized against all remaining visited locations. Normally, the sum of these values should be 1.</extracomment>
            <translation>环状关闭的预测( 类似 Gausian , 这里使用 sigma=1.6 ) - 格式 : { 虚拟PlaceProb, 回环Prob, 邻居Lvl1, 邻居Lvl2 } 。 考虑到我们位于先前访问过的地点,第一个值是移动到新地点(未访问的地点)的概率,第二个值是留在同一地点的概率,第三个值是移动到邻近地点或第一深度的回环点的概率,第四个值是移动到第二深度的邻居或回环点的概率,等等。 如果价值之和不是1,则与所有其余访问地点的差额正常化。 通常,这些数值的总和应为1。</translation>
        </message>
        <message>
            <source>Bayes/FullPredictionUpdate</source>
            <extracomment>Regenerate all the prediction matrix on each iteration (otherwise only removed/added ids are updated).</extracomment>
            <translation>恢复每次迭代的所有预测矩阵(否则仅更新已删除/添加的代号)。</translation>
        </message>
        <message>
            <source>Bayes/SparsePrediction</source>
            <extracomment>Use a sparse representation of the prediction instead of a dense matrix, which significantly reduces memory usage and processing time on large maps. Ignored when the values of Bayes/PredictionLC sum to less than 1, as the prediction is then not sparse.</extracomment>
            <translation>使用微薄的预测符号, 而不是密集的矩阵, 这会大大减少大地图上的内存使用和处理时间。 当Bayes/PredictionLC和 值低于 1 时忽略, 因为预测并不稀疏 。</translation>
        </message>
        <message>
            <source>VhEp/Enabled</source>
            <extracomment>Verify visual loop closure hypothesis by computing a fundamental matrix. This is done prior to transformation computation when RGBD/Enabled is enabled.</extracomment>
            <translation>通过计算基本矩阵来验证视觉循环结束假设。 这是在启用RGBD/Enabled时在转换计算之前完成的 。</translation>
        </message>
        <message>
            <source>VhEp/MatchCountMin</source>
            <extracomment>Minimum of matching visual words pairs to accept the loop hypothesis.</extracomment>
            <translation>最小匹配的视觉单词配对以接受循环假设 。</translation>
        </message>
        <message>
            <source>VhEp/RansacParam1</source>
            <extracomment>Fundamental matrix (see cvFindFundamentalMat()): Max distance (in pixels) from the epipolar line for a point to be inlier.</extracomment>
            <translation>基本矩阵(见 cvFindFundamentalMat () ): 离上极线最大距离( 像素) , 使点更近 。</translation>
        </message>
        <message>
            <source>VhEp/RansacParam2</source>
            <extracomment>Fundamental matrix (see cvFindFundamentalMat()): Performance of RANSAC.</extracomment>
            <translation>基本矩阵(见CvFindfundamentalMat ()):RANSAC的性能。</translation>
        </message>
        <message>
            <source>RGBD/Enabled</source>
            <extracomment>Activate metric SLAM. If set to false, classic RTAB-Map loop closure detection is done using only images and without any metric information.</extracomment>
            <translation>激活SLAM。 如果设定为假, 传统的RTAB-Map环闭检测只使用图像, 且不使用任何计量信息 。</translation>
        </message>
        <message>
            <source>RGBD/LinearSpeedUpdate</source>
            <extracomment>Maximum linear speed (m/s) to update the map (0 means not limit).</extracomment>
            <translation>更新地图的最大线性速度( m/ s) (0 表示不限制) 。</translation>
        </message>
        <message>
            <source>RGBD/AngularSpeedUpdate</source>
            <extracomment>Maximum angular speed (rad/s) to update the map (0 means not limit).</extracomment>
            <translation>用于更新地图的最大角速度( rad/ s) (0 表示不限制 ) 。</translation>
        </message>
        <message>
            <source>RGBD/AggressiveLoopThr</source>
            <extracomment>Loop closure threshold used (overriding Rtabmap/LoopThr) when a new mapping session is not yet linked to a map of the highest loop closure hypothesis. In localization mode, this threshold is used when there are no loop closure constraints with any map in the cache (RGBD/MaxOdomCacheSize). In all cases, the goal is to aggressively loop on a previous map in the database. Only used when RGBD/Enabled is enabled and Rtabmap/LoopThr is lower than 1. Set 1 to disable.</extracomment>
            <translation>使用的回环阈值(超载) Rtabmap/LoopThr) 当新的建图会话尚未与最高循环结束假设的映射连接时。在定位模式中,当缓存中没有任何地图的回环限制时,将使用此阈值( NAME OF TRANSLATORS) 。RGBD/MaxOdomCacheSize))。在所有情况下,目标是在数据库中前一地图上进行积极的循环。只有在 RGBD/Enabled 启用 Rtabmap/LoopThr 低于 1, 设置 1 禁用 。</translation>
        </message>
        <message>
            <source>RGBD/NewMapOdomChangeDistance</source>
            <extracomment>A new map is created if a change of odometry translation greater than X m is detected (0 m = disabled).</extracomment>
            <translation>如果检测到大于Xm的odology 翻译变化( 0 m = 已禁用) , 将创建新映射 。</translation>
        </message>
        <message>
            <source>RGBD/OptimizeFromGraphEnd</source>
            <extracomment>Optimize graph from the newest node. If false, the graph is optimized from the oldest node of the current graph (this adds an overhead computation to detect to oldest node of the current graph, but it can be useful to preserve the map referential from the oldest node). Warning when set to false: when some nodes are transferred, the first referential of the local map may change, resulting in momentary changes in robot/map position (which are annoying in teleoperation).</extracomment>
            <translation>优化最新节点的图形。 如果错误, 图形会从当前图的最老节点优化( 添加一个顶部计算来检测当前图的最老节点, 但保存地图相对于最古老节点的偏好可能有用 ) 。 设定为错误时警告 : 当一些节点被移走时, 本地地图的第一个节点可能会改变, 导致机器人/ 映射位置的瞬间变化( 在远程操作中令人烦恼 ) 。</translation>
        </message>
        <message>
            <source>RGBD/OptimizeMaxError</source>
            <extracomment>Reject loop closures if optimization error ratio is greater than this value (0=disabled). Ratio is computed as absolute error over standard deviation of each link. This will help to detect when a wrong loop closure is added to the graph. If used with "Optimizer/Robust", the disabled loop closure links will be removed.</extracomment>
            <translation>如果优化错误率大于此值( 0 = 残疾), 拒绝回环。 比率是作为每个链接的标准偏差的绝对错误计算的。 这将有助于在图形中添加错误的回环时检测。 如果使用 "Optimizer/Robust" , 禁用的回环链接将被删除 。</translation>
        </message>
        <message>
            <source>RGBD/OptimizeMaxErrorRepairRadius</source>
            <extracomment>If two consecutive loop closures or landmark detections are rejected by RGBD/OptimizeMaxError on the same old loop closure or landmark link, we will remove that old link, and other old links under that radius if necessary, until optimization is accepted. When optimization is accepted, these links are removed from the graph. Useful to reject bad loop closures or landmark detections accepted previously. If the highest error is on a neighbor link (e.g., a bad loop closure with a very small variance pushed its error on adjacent odometry links), the loop closure with the highest error around it (under that radius) is considered instead. Neighbor links are never removed, so a bad odometry link cannot be repaired. If the highest error is on the new landmark link, the old link of the same landmark seen from farther away with the highest error is considered instead. In localization mode, only links still in the odometry cache (RGBD/MaxOdomCacheSize) can be removed. Set to 0 to disable this feature.</extracomment>
            <translation>如果在相同的旧环关闭或标志链接上,RGBD/OptimizeMaxError拒绝两个连续环关闭或标志性检测, 我们将删除这个旧链接, 必要时, 并删除该半径下的其他旧链接, 直到优化被接受 。 接受优化后,这些链接将从图表中删除。 拒绝错误的回环或以前接受的标志性检测是有用的。 如果在邻居链接上出现最高错误(例如,错误的回环与很小的偏差拉动了相邻的odomisaty链接的错误),则对圆环关闭与周围最大错误(在该半径下)的错误进行考虑。 邻居的链接从未被移除,所以坏的odobia 链接无法修复 。 如果在新的地标链接上出现最高错误,则将考虑从远处看到的最高错误的同一地标的旧链接。 在定位模式下,只有仍在odograph 缓存RGBD/MaxOdomCacheSize 中的链接才能被删除 。 设定为 0 以禁用此特性 。</translation>
        </message>
        <message>
            <source>RGBD/MaxLoopClosureDistance</source>
            <extracomment>Reject loop closures/localizations if the distance from the map is over this distance (0=disabled).</extracomment>
            <translation>如果距离地图的距离超过此距离( 0=残疾),则拒绝回环/定位 。</translation>
        </message>
        <message>
            <source>RGBD/ForceOdom3DoF</source>
            <extracomment>Force odometry pose to be 3DoF if Reg/Force3DoF=true.</extracomment>
            <translation>如果Reg/Force3DoF= true, 则强制odomet 表示为 3DoF 。</translation>
        </message>
        <message>
            <source>RGBD/StartAtOrigin</source>
            <extracomment>If true, rtabmap will assume the robot is starting from origin of the map. If false, rtabmap will assume the robot is restarting from the last saved localization pose from previous session (the place where it shut down previously). Used only in localization mode (Mem/IncrementalMemory=false).</extracomment>
            <translation>如果真是这样, rtabmap 将假设机器人是从地图的源头开始的。 如果是假的, rtabmap 将假设机器人正在从上次会话中保存的上次定位的外观( 之前关闭的地点) 重新开始。 仅用于定位模式Mem/IncrementalMemory=false ) 。</translation>
        </message>
        <message>
            <source>RGBD/GoalReachedRadius</source>
            <extracomment>Goal reached radius (m).</extracomment>
            <translation>目标达到半径(m)。</translation>
        </message>
        <message>
            <source>RGBD/PlanStuckIterations</source>
            <extracomment>Mark the current goal node on the path as unreachable if it is not updated after X iterations (0=disabled). If all upcoming nodes on the path are unreachabled, the plan fails.</extracomment>
            <translation>如果在 X 迭代( 0 = 残疾) 后没有更新, 将当前目标节点标记为无法到达 。 如果所有即将到来的节点都无法到达, 计划失败 。</translation>
        </message>
        <message>
            <source>RGBD/PlanLinearVelocity</source>
            <extracomment>Linear velocity (m/sec) used to compute path weights.</extracomment>
            <translation>用于计算路径重量的线性速度( m/sec) 。</translation>
        </message>
        <message>
            <source>RGBD/PlanAngularVelocity</source>
            <extracomment>Angular velocity (rad/sec) used to compute path weights.</extracomment>
            <translation>用于计算路径重量的角速度(rad/sec)。</translation>
        </message>
        <message>
            <source>RGBD/GoalsSavedInUserData</source>
            <extracomment>When a goal is received and processed with success, it is saved in user data of the location with this format: "GOAL:#".</extracomment>
            <translation>当目标被收到并成功处理时,该目标以这种格式保存在该地点的用户数据中:“GOAL:#”。</translation>
        </message>
        <message>
            <source>RGBD/MaxLocalRetrieved</source>
            <extracomment>Maximum local locations retrieved (0=disabled) near the current pose in the local map or on the current planned path (those on the planned path have priority).</extracomment>
            <translation>在本地地图或当前计划路径(计划路径上的路径为优先位置)中接近当前布局的最大本地位置(0=残疾)已检索到。</translation>
        </message>
        <message>
            <source>RGBD/LocalRadius</source>
            <extracomment>Local radius (m) for nodes selection in the local map. This parameter is used in some approaches about the local map management.</extracomment>
            <translation>本地地图选择节点时的本地半径( m) 。 此参数用于本地地图管理的某些方法 。</translation>
        </message>
        <message>
            <source>RGBD/LocalImmunizationRatio</source>
            <extracomment>Ratio of working memory for which local nodes are immunized from transfer.</extracomment>
            <translation>工作记忆率,即当地节点通过转移接种疫苗的比率。</translation>
        </message>
        <message>
            <source>RGBD/ScanMatchingIdsSavedInLinks</source>
            <extracomment>Save scan matching IDs from one-to-many proximity detection in link's user data.</extracomment>
            <translation>在链接用户数据中保存匹配的 ID 从一对多的近距离探测 。</translation>
        </message>
        <message>
            <source>RGBD/NeighborLinkRefining</source>
            <extracomment>When a new node is added to the graph, the transformation of its neighbor link to the previous node is refined using registration approach selected (Reg/Strategy).</extracomment>
            <translation>位姿图加入新节点时，使用 Reg/Strategy 指定的配准方法细化它与前一个节点的相邻约束变换。</translation>
        </message>
        <message>
            <source>RGBD/LoopClosureIdentityGuess</source>
            <extracomment>Use Identity matrix as guess when computing loop closure transform, otherwise no guess is used, thus assuming that registration strategy selected (Reg/Strategy) can deal with transformation estimation without guess.</extracomment>
            <translation>使用身份矩阵作为计算回环变换时的猜测, 否则将不使用猜测, 因此假设所选的注册策略Reg/Strategy 可以处理转换估计, 而不进行猜测 。</translation>
        </message>
        <message>
            <source>RGBD/LoopClosureReextractFeatures</source>
            <extracomment>Extract features even if there are some already in the nodes. Raw features are not saved in database.</extracomment>
            <translation>即使节点中已有一些提取功能。 原始功能没有保存在数据库中 。</translation>
        </message>
        <message>
            <source>RGBD/LocalBundleOnLoopClosure</source>
            <extracomment>Do local bundle adjustment with neighborhood of the loop closure.</extracomment>
            <translation>进行本地包件调整, 与环圈关闭的周边连接 。</translation>
        </message>
        <message>
            <source>RGBD/InvertedReg</source>
            <extracomment>On loop closure, do registration from the target to reference instead of reference to target.</extracomment>
            <translation>在回环时,从目标到引用的登记方式,而不是目标的引用方式。</translation>
        </message>
        <message>
            <source>RGBD/CreateOccupancyGrid</source>
            <extracomment>Create local occupancy grid maps. See "Grid" group for parameters.</extracomment>
            <translation>创建本地占用网格映射图。 参数请查看“ Grid” 组 。</translation>
        </message>
        <message>
            <source>RGBD/MarkerDetection</source>
            <extracomment>Detect static markers to be added as landmarks for graph optimization. If input data have already landmarks, this will be ignored. See "Marker" group for parameters.</extracomment>
            <translation>检测用作图形优化里程碑的静态标记。 如果输入数据已有里程碑, 则忽略此点。 参数请参见“ 标记” 组 。</translation>
        </message>
        <message>
            <source>RGBD/LoopCovLimited</source>
            <extracomment>Limit covariance of non-neighbor links to minimum covariance of neighbor links. In other words, if covariance of a loop closure link is smaller than the minimum covariance of odometry links, its covariance is set to minimum covariance of odometry links.</extracomment>
            <translation>将非邻里链接的共变限制在邻居链接的最小共变上。 换句话说,如果环封闭链接的共变小于odomism链接的最小共变值,则其共变则设为最小的odomism链接的共变。</translation>
        </message>
        <message>
            <source>RGBD/MaxOdomCacheSize</source>
            <extracomment>Maximum odometry cache size. Used only in localization mode (when Mem/IncrementalMemory=false). This is used to get smoother localizations and to verify localization transforms (when RGBD/OptimizeMaxError!=0) to make sure we don't teleport to a location very similar to one we previously localized on. Set 0 to disable caching.</extracomment>
            <translation>最大odobet 缓存大小。 仅在定位模式( 当Mem/IncrementalMemory= false) 中使用。 用于更平稳的定位和校验定位变换( 当RGBD/OptimizeMaxError! =0) 以确保我们不传送到与先前定位位置非常相似的位置 。 设置 0 以禁用缓存 。</translation>
        </message>
        <message>
            <source>RGBD/LandmarkMaxNormalError</source>
            <extracomment>In localization mode, reject the detections of a landmark of the map if the orientation of their normal (z axis of the landmark) differs from the one of the landmark in the map by more than this angle (rad). Small or nearly frontal markers can have a wrong orientation (e.g., "flipped" pose). When localized (with localization links in the odometry cache, see RGBD/MaxOdomCacheSize), the detected normal is compared to the landmark's one in the map using the current localization. Otherwise, only their inclination (angle with the vertical) is compared, which doesn't depend on the yaw of the robot (its roll and pitch are taken from the gravity links if available). Applies to markers detected by RTAB-Map (RGBD/MarkerDetection) and to landmarks given in the input data, unless their orientation is ignored (angular variance &gt;= 9999, see Marker/VarianceOrientationIgnored). 0 means disabled.</extracomment>
            <translation>在定位模式中,如果地图的正常方向( 地标的z轴) 与地图中的里程碑方向有超出此角度( rad) 的区别, 则拒绝检测地图的地标 。 小型或近似前方标记的方向可能错误(例如“漂浮”姿势)。 当定位时( 在 odograph 缓存中带有定位链接, 见RGBD/MaxOdomCacheSize , 检测到的正常度会与地图中的地标比较, 使用当前定位 。 否则,只比较它们的倾角(与垂直角对齐),而这种倾角并不取决于机器人的电线(如果有的话,其滚动和投出从引力链接中取出)。 适用于RTAB-MapRGBD/MarkerDetection 检测到的标记和输入数据中给出的标志,除非忽略其方向(角差= 9999,见Marker/VarianceOrientationIgnored 。 0 表示禁用 。</translation>
        </message>
        <message>
            <source>RGBD/LocalizationSmoothing</source>
            <extracomment>Adjust localization constraints based on optimized odometry cache poses (when RGBD/MaxOdomCacheSize&gt;0).</extracomment>
            <translation>根据优化的odomayter 缓存配置( 当RGBD/MaxOdomCacheSize&gt; 0) 调整定位限制 。</translation>
        </message>
        <message>
            <source>RGBD/LocalizationPriorError</source>
            <extracomment>The corresponding variance (error x error) set to priors of the map's poses during localization (when RGBD/MaxOdomCacheSize&gt;0).</extracomment>
            <translation>定位( 当RGBD/MaxOdomCacheSize&gt; 0) 时, 地图前缀设定的相应差异( error x 错误) 。</translation>
        </message>
        <message>
            <source>RGBD/LocalizationSecondTryWithoutProximityLinks</source>
            <extracomment>When localization is rejected by graph optimization validation, try a second time without proximity links if landmark or loop closure links are also present in odometry cache (see RGBD/MaxOdomCacheSize). If it succeeds, the proximity links are removed. This assumes that global loop closure and landmark links are more accurate than proximity links.</extracomment>
            <translation>当通过图形优化验证拒绝定位时, 如果在odograph 缓存中也存在地标或环封闭链接, 请尝试第二次不连接 。 RGBD/MaxOdomCacheSize)如果成功,则消除近距离连接。这假定全球环圈关闭和里程碑式链接比近距离链接更准确。</translation>
        </message>
        <message>
            <source>RGBD/ProximityByTime</source>
            <extracomment>Detection over all locations in STM.</extracomment>
            <translation>在STM的所有地点侦测。</translation>
        </message>
        <message>
            <source>RGBD/ProximityBySpace</source>
            <extracomment>Detection over locations (in Working Memory) near in space.</extracomment>
            <translation>在空间附近的(工作记忆中)地点探测。</translation>
        </message>
        <message>
            <source>RGBD/ProximityMaxGraphDepth</source>
            <extracomment>Maximum depth from the current/last loop closure location and the local loop closure hypotheses. Set 0 to ignore.</extracomment>
            <translation>从当前/ 最后一个回环位置和本地回环假设的最大深度。 设定 0 忽略 。</translation>
        </message>
        <message>
            <source>RGBD/ProximityMaxPaths</source>
            <extracomment>Maximum paths compared (from the most recent) for proximity detection. 0 means no limit.</extracomment>
            <translation>与(最近)近距离探测的最大路径比较。 0 表示无限制 。</translation>
        </message>
        <message>
            <source>RGBD/ProximityPathFilteringRadius</source>
            <extracomment>Path filtering radius to reduce the number of nodes to compare in a path in one-to-many proximity detection. The nearest node in a path should be inside that radius to be considered for one-to-one proximity detection.</extracomment>
            <translation>路径过滤半径, 以减少在一对多近距离探测路径中比较的节点数量。 路径中最近的节点应该位于该半径内, 以便考虑进行一对一的近距离探测 。</translation>
        </message>
        <message>
            <source>RGBD/ProximityPathMaxNeighbors</source>
            <extracomment>Maximum neighbor nodes compared on each path for one-to-many proximity detection. Set to 0 to disable one-to-many proximity detection (by merging the laser scans).</extracomment>
            <translation>每条路径上的最大邻接节点是一对多近距离探测。 设定为 0 来禁用一对多近距离探测( 合并激光扫描 ) 。</translation>
        </message>
        <message>
            <source>RGBD/ProximityPathRawPosesUsed</source>
            <extracomment>When comparing to a local path for one-to-many proximity detection, merge the scans using the odometry poses (with neighbor link optimizations) instead of the ones in the optimized local graph.</extracomment>
            <translation>与本地一对多近距离探测路径比较时,使用odograph 配置(与邻居链接优化)将扫描与优化本地图形中的扫描合并。</translation>
        </message>
        <message>
            <source>RGBD/ProximityAngle</source>
            <extracomment>Maximum angle (degrees) for one-to-one proximity detection.</extracomment>
            <translation>一对一近邻检测的最大角度（度）。</translation>
        </message>
        <message>
            <source>RGBD/ProximityOdomGuess</source>
            <extracomment>Use odometry as motion guess for one-to-one proximity detection.</extracomment>
            <translation>使用odobricat作为运动猜测 以一对一的近距离探测。</translation>
        </message>
        <message>
            <source>RGBD/ProximityGlobalScanMap</source>
            <extracomment>Create a global assembled map from laser scans for one-to-many proximity detection, replacing the original one-to-many proximity detection (i.e., detection against local paths). Only used in localization mode (Mem/IncrementalMemory=false), otherwise original one-to-many proximity detection is done. Note also that if graph is modified (i.e., memory management is enabled or robot jumps from one disjoint session to another in same database), the global scan map is cleared and one-to-many proximity detection is reverted to original approach.</extracomment>
            <translation>创建一份从激光扫描到一对多人近距离探测的全球组装地图,以取代最初的一对多人近距离探测(即对当地路径的探测)。 仅用于定位模式Mem/IncrementalMemory= false),否则将进行原型的一对多近距离探测。 请注意,如果修改图形(即启用内存管理或机器人在同一数据库中从一个断开的会话跳转到另一个会话),则全球扫描图将被清除,一对数的近距离探测恢复到原始方法。</translation>
        </message>
        <message>
            <source>RGBD/ProximityMergedScanCovFactor</source>
            <extracomment>Covariance factor for one-to-many proximity detection (when RGBD/ProximityPathMaxNeighbors&gt;0 and scans are used).</extracomment>
            <translation>一对数近距离探测(使用RGBD/ProximityPathMaxNeighbors&gt; 0 和扫描)的变量系数。</translation>
        </message>
        <message>
            <source>Optimizer/Strategy</source>
            <extracomment>Graph optimization strategy: 0=TORO, 1=g2o, 2=GTSAM and 3=Ceres.</extracomment>
            <translation>图表优化策略: 0=TORO, 1=g2o, 2=GTSAM, 3=Ceres。</translation>
        </message>
        <message>
            <source>Optimizer/Iterations</source>
            <extracomment>Optimization iterations.</extracomment>
            <translation>优化迭代。</translation>
        </message>
        <message>
            <source>Optimizer/Epsilon</source>
            <extracomment>Stop optimizing when the error improvement is less than this value.</extracomment>
            <translation>当错误改进低于此值时, 停止优化 。</translation>
        </message>
        <message>
            <source>Optimizer/VarianceIgnored</source>
            <extracomment>Ignore constraints' variance. If checked, identity information matrix is used for each constraint. Otherwise, an information matrix is generated from the variance saved in the links.</extracomment>
            <translation>忽略限制差异。 如果选中, 则对每个限制使用身份信息矩阵。 否则, 信息矩阵会因链接中保存的差异而生成 。</translation>
        </message>
        <message>
            <source>Optimizer/Robust</source>
            <extracomment>Robust graph optimization using Vertigo (only work for g2o and GTSAM optimization strategies).</extracomment>
            <translation>使用迷魂药优化图形(仅用于g2o和GTSAM优化战略)。</translation>
        </message>
        <message>
            <source>Optimizer/PriorsIgnored</source>
            <extracomment>Ignore prior constraints (global pose, GPS or marker priors) while optimizing. Currently only g2o and gtsam optimization supports this.</extracomment>
            <translation>在优化时, 忽略先前的限制( 全球姿势、GPS或标记前置) 。 目前只有g2o和 gtsam 优化支持此选项 。</translation>
        </message>
        <message>
            <source>Optimizer/LandmarksIgnored</source>
            <extracomment>Ignore landmark constraints while optimizing. Currently only g2o and gtsam optimization supports this.</extracomment>
            <translation>在优化时忽略里程碑限制。 目前只有g2o和 gtsam 优化支持此选项 。</translation>
        </message>
        <message>
            <source>Optimizer/GravitySigma</source>
            <extracomment>Gravity sigma value (&gt;=0, typically between 0.1 and 0.3). Optimization is done while preserving gravity orientation of the poses. This should be used only with visual/lidar inertial odometry approaches, for which we assume that all odometry poses are aligned with gravity. Set to 0 to disable gravity constraints. Currently supported only with g2o and GTSAM optimization strategies (see Optimizer/Strategy).</extracomment>
            <translation>Gravity sigma value (&gt;=0, typically between 0.1 and 0.3). Optimization is done while preserving gravity orientation of the poses. This should be used only with visual/lidar inertial odometry approaches, for which we assume that all odometry poses are aligned with gravity. Set to 0 to disable gravity constraints. Currently supported only with g2o 财务报告和已审计财务报表 GTSAM 优化战略(见 Optimizer/Strategy).</translation>
        </message>
        <message>
            <source>g2o/Solver</source>
            <extracomment>0=csparse 1=pcg 2=cholmod 3=Eigen</extracomment>
            <translation>0 = 粗体 1 = pcg 2 = 立体体体 3 = Eigen</translation>
        </message>
        <message>
            <source>g2o/Optimizer</source>
            <extracomment>0=Levenberg 1=GaussNewton</extracomment>
            <translation>0=莱文伯格1=Gauss Newton</translation>
        </message>
        <message>
            <source>Optimizer/Baseline</source>
            <extracomment>When doing bundle adjustment with RGB-D data (mono camera + depth), set a fake baseline (m) so the BA backend treats depth as stereo disparity. Applies to all BA-capable backends (g2o, GTSAM, Ceres). Set to 0 to keep the problem mono (depth observations are ignored). For real stereo data the baseline in the calibration (Tx) is used directly.</extracomment>
            <translation>当用RGB-D数据( mono 相机 + 深度) 进行捆绑调整时, 设置一个假基线 (m) , 所以 BA 后端将深度作为立体差异处理 。 适用于所有 BA 能力范围内的后端g2o,GTSAM, Ceres) 。 设置为 0 以保持问题单数( 深度观察被忽略) 。 对于真实立体数据, 校准中的基线( Tx) 将被直接使用 。</translation>
        </message>
        <message>
            <source>Optimizer/PixelVariance</source>
            <extracomment>Pixel variance used on the u/v axes of every bundle adjustment reprojection edge. Applies to all BA-capable backends (g2o, GTSAM, Ceres). Should approximate the squared 1-sigma keypoint localization error in pixels. Set higher (e.g. 4-9) if features are noisy (low texture, motion blur, low light, or large detector scale). Set lower (e.g. 0.01-0.1) if features are sub-pixel refined (Lucas-Kanade tracking, parabolic peak interpolation). Intuition: the lower the pixel variance, the more the optimizer trusts the keypoint positions.</extracomment>
            <translation>每个捆绑调整重新投影边缘的 u/ v 轴上所使用的像素差异 。 适用于所有BA能力后端g2o,GTSAM, Ceres)。 大约应该为平方 1 - sigma 键点定位错误, 以像素为单位 。 如果地物噪音(低质、运动模糊、低光或大探测器比例),设定高(如4-9)。 如果特性是次像素精炼(Lucas-Kanade跟踪,抛物体峰值内插),则设定较低(例如0.01-0.1)。 直觉: 像素差异越低, 优化者就越信任关键点位置 。</translation>
        </message>
        <message>
            <source>Optimizer/DisparityVariance</source>
            <extracomment>Disparity variance used on the disparity axis (u - u_right) of stereo / RGB-D bundle adjustment edges (g2o, GTSAM, Ceres). Defaults to the same value as PixelVariance for backward compatibility. The lower it is, the more the optimizer trusts the depth. Set higher (e.g. 2-4) if the depth is noisier than the features' u/v precision (stereo block matchers / SGM at long range, narrow-baseline low-resolution stereo). Set lower (e.g. 0.01-0.1) if it is more accurate (ToF / LiDAR-fused depth, measured rather than triangulated), or around 0.1-0.5 for wide-baseline high-resolution stereo.</extracomment>
            <translation>立体/RGB-D捆绑调整边缘g2o,GTSAM, 切雷斯) 差异轴( u - u_ right) 上所用的差异差异 。 默认值与像素变量的后向兼容值相同。 越低, 优化者就越相信深度。 如果深度比特征的 u/v 精确度(长距离的立体屏障匹配器/SGM, 窄基线低分辨率立体器)更响亮(例如 2-4) 。 如果更精确(ToF /LiDAR-fused expect, 测量而不是三角),或宽基线高分辨率立体器约0.1-0.5,则设定较低(例如0.01-0.1)。</translation>
        </message>
        <message>
            <source>Optimizer/RobustKernelDelta</source>
            <extracomment>Robust kernel delta used for bundle adjustment (0 means don't use robust kernel). Applies to all BA-capable backends (g2o, GTSAM, Ceres). Observations with chi2 over this threshold will be ignored in the second optimization pass.</extracomment>
            <translation>光束法平差使用的鲁棒核阈值 Δ。0 表示禁用。适用于支持光束法平差的所有后端（g2o、GTSAM 和 Ceres）。第二次优化时忽略卡方值超过此阈值的观测。</translation>
        </message>
        <message>
            <source>GTSAM/Optimizer</source>
            <extracomment>0=Levenberg 1=GaussNewton 2=Dogleg</extracomment>
            <translation>0=莱文伯格 1=Gauss Newton 2=Dogleg</translation>
        </message>
        <message>
            <source>GTSAM/Incremental</source>
            <extracomment>Do graph optimization incrementally (iSAM2) to increase optimization speed on loop closures. Note that only GaussNewton and Dogleg optimization algorithms are supported (GTSAM/Optimizer) in this mode.</extracomment>
            <translation>递增优化图形( iSAM2) , 以提高回环的优化速度 。 请注意, 在此模式下只支持 Gaus Newton 和 Dogleg 优化算法GTSAM/Optimizer 。</translation>
        </message>
        <message>
            <source>GTSAM/IncRelinearizeThreshold</source>
            <extracomment>Only relinearize variables whose linear delta magnitude is greater than this threshold. See GTSAM::ISAM2 doc for more info.</extracomment>
            <translation>只有线性三角形大小大于此阈值的变量才能重新线性化。更多信息请参见GTSAM= ISAM2 doc。</translation>
        </message>
        <message>
            <source>GTSAM/IncRelinearizeSkip</source>
            <extracomment>Only relinearize any variables every X calls to ISAM2::update(). See GTSAM::ISAM2 doc for more info.</extracomment>
            <translation>X 调用 ISAM 2: 更新 () 时只重新直线化任何变量。 更多信息请参见GTSAM. ISAM2 doc 。</translation>
        </message>
        <message>
            <source>Odom/Strategy</source>
            <extracomment>0=Frame-to-Map (F2M) 1=Frame-to-Frame (F2F) 2=Fovis 3=viso2 4=DVO-SLAM 5=ORB_SLAM 6=OKVIS 7=LOAM 8=MSCKF_VIO 9=VINS-Fusion 10=OpenVINS 11=FLOAM 12=Open3D 13=cuVSLAM 14=LIO-SAM</extracomment>
            <translation>0=Frame-to-Map (F2M) 1=Frame-to-Frame (F2F) 2=Fovis 3=viso2 4=DVO-SLAM 5=ORB_SLAM 6=OKVIS 7=LOAM 8=MSCKF_VIO 9=VINS-Fusion 10=OpenVINS 11=FLOAM 12=Open3D 13=甚高频14=超低频</translation>
        </message>
        <message>
            <source>Odom/ResetCountdown</source>
            <extracomment>Automatically reset odometry after X consecutive images where odometry cannot be computed (a value of 0 disables auto-reset). When a reset occurs, odometry resumes from the last successfully computed pose with large covariance to trigger a new map. If external odometry is used, it will also be reset based on the motion estimated relative to the last computed pose but no large covariance will be received, so that a new map won't be triggered.</extracomment>
            <translation>X 连续图像无法计算odobrig 后自动重置odo量度( 0 值会禁用自动重置 ) 。 当重置发生时, odograph 恢复上次成功计算时, 使用大共变来触发新映射 。 如果使用外部的odograph , 也会根据相对于上次计算形状的估计动作重置, 但不会收到大共变, 这样新的映射就不会被触发 。</translation>
        </message>
        <message>
            <source>Odom/Holonomic</source>
            <extracomment>If the robot is holonomic (strafing commands can be issued). If not, y value will be estimated from x and yaw values (y=x*tan(yaw)).</extracomment>
            <translation>如果机器人是 holonomic (可发布分层命令) 。 否则, y 值将会根据 x 和 yaw 值( y=x*tan(yaw)) 来估计 。</translation>
        </message>
        <message>
            <source>Odom/FillInfoData</source>
            <extracomment>Fill info with data (inliers/outliers features).</extracomment>
            <translation>填充数据信息(内线/外线特征)。</translation>
        </message>
        <message>
            <source>Odom/ImageBufferSize</source>
            <extracomment>Data buffer size (0 min inf).</extracomment>
            <translation>数据缓冲大小( 0 分钟英寸) 。</translation>
        </message>
        <message>
            <source>Odom/FilteringStrategy</source>
            <extracomment>0=No filtering 1=Kalman filtering 2=Particle filtering. This filter is used to smooth the odometry output.</extracomment>
            <translation>0=无过滤器 1= 卡尔曼过滤器 2= 粒子过滤器。 此过滤器用于平滑 odo测量输出 。</translation>
        </message>
        <message>
            <source>Odom/ParticleSize</source>
            <extracomment>Number of particles of the filter.</extracomment>
            <translation>过滤器的粒子数量 。</translation>
        </message>
        <message>
            <source>Odom/ParticleNoiseT</source>
            <extracomment>Noise (m) of translation components (x,y,z).</extracomment>
            <translation>翻译组件的噪音(m) (x,y,z)。</translation>
        </message>
        <message>
            <source>Odom/ParticleLambdaT</source>
            <extracomment>Lambda of translation components (x,y,z).</extracomment>
            <translation>翻译组件(x,y,z)的兰巴达。</translation>
        </message>
        <message>
            <source>Odom/ParticleNoiseR</source>
            <extracomment>Noise (rad) of rotational components (roll,pitch,yaw).</extracomment>
            <translation>旋转部件(滚动、抛射、yaw)的响声( 弧度)。</translation>
        </message>
        <message>
            <source>Odom/ParticleLambdaR</source>
            <extracomment>Lambda of rotational components (roll,pitch,yaw).</extracomment>
            <translation>旋转组件(滚动、皮奇、yaw)的兰巴达。</translation>
        </message>
        <message>
            <source>Odom/KalmanProcessNoise</source>
            <extracomment>Process noise covariance value.</extracomment>
            <translation>处理噪音共变值。</translation>
        </message>
        <message>
            <source>Odom/KalmanMeasurementNoise</source>
            <extracomment>Process measurement covariance value.</extracomment>
            <translation>过程测量共差值。</translation>
        </message>
        <message>
            <source>Odom/GuessMotion</source>
            <extracomment>Guess next transformation from the last motion computed.</extracomment>
            <translation>猜猜最后一个动作的下一个变换</translation>
        </message>
        <message>
            <source>Odom/ImuGravity</source>
            <extracomment>Gravity magnitude (m/s^2) removed from the IMU linear acceleration (used with "Odom/GuessSmoothingDelay" &gt; 0). Standard gravity by default. Set it to what the accelerometer reads at rest to compensate for its scale error, or for another gravity than Earth's. 0: estimated from the IMU while it is still (gyro and accelerometer quiet over 0.5 s), with standard gravity until then: the robot should then be perfectly still for a moment (e.g., at start), and a steady acceleration without rotation would be taken for gravity.</extracomment>
            <translation>Gravity magnitude (m/s^2) removed from the IMU linear acceleration (used with "Odom/GuessSmoothingDelay" &gt; 0). 默认为标准重力 。 设定加速计为休息时读取的, 以补偿其大小错误, 或比地球重重。 0: 从IMU中估算出, 而它处于静止状态( 陀螺仪和加速计的静态超过 0. 5 s) , 直至当时的标准重力 : 机器人应保持完全的状态( 如, 开始) , 并且不旋转而稳定的加速度将被作为重力 。</translation>
        </message>
        <message>
            <source>Odom/GuessSmoothingDelay</source>
            <extracomment>Guess smoothing delay (s). The velocity is averaged over the last transforms up to this delay, for a smoother velocity prediction. The last velocity is used directly if "Odom/FilteringStrategy" is set or the delay is below the odometry rate. With an IMU giving orientation and linear acceleration, a delay &gt; 0 also enables the IMU acceleration: the velocity is the displacement over this delay corrected by the acceleration measured since, so it is not delayed, and the motion guess and lidar deskewing ("Odom/Deskewing") integrate the acceleration from it (~0.5 s recommended). With 0, the IMU only gives the orientation. Without IMU, the average is delayed by half this delay: useful for platforms with inertia, high frame rates, or lidar deskewing, where the velocity noise would feed back into the next poses.</extracomment>
            <translation>猜测平滑延迟 。 速度在上次变速到这个延迟时平均, 以便更平稳的速度预测 。 如果设定了 "Odom/FilteringStrategy" 或延迟时间低于odobisy 率,则直接使用最后的速度。 以IMU向导和线性加速度为条件, 延迟 &gt; 0 也可以使IMU加速度加快: 速度是, 由测量的加速度校正的延迟时间的偏移, 因此不会延迟, 运动猜想 和 lidar 案头切换 ( "Odom/Deskewing" ) 将加速度整合在一起( ~ 0.5 s 建议 )。 以 0 表示,IMU只给出方向 。 没有IMU, 平均延迟一半: 对于惯性、 高框架速率或 lidar 台式缝合平台有用, 其速度噪音会反馈到下一个阵容 。</translation>
        </message>
        <message>
            <source>Odom/KeyFrameThr</source>
            <extracomment>[Visual] Create a new keyframe when the number of inliers drops under this ratio of features in last frame. Setting the value to 0 means that a keyframe is created for each processed frame.</extracomment>
            <translation>[视野] 当上次框架的特征比下线数下降时, 创建一个新的键框架。 将值设为 0 意味着为每个处理过的框创建了键框架 。</translation>
        </message>
        <message>
            <source>Odom/VisKeyFrameThr</source>
            <extracomment>[Visual] Create a new keyframe when the number of inliers drops under this threshold. Setting the value to 0 means that a keyframe is created for each processed frame.</extracomment>
            <translation>[视觉]当内核数量下降到这个阈值下时创建一个新的键盘框。 将值设为 0 意味着为每个经处理的框架创建了一个键盘框 。</translation>
        </message>
        <message>
            <source>Odom/ScanKeyFrameThr</source>
            <extracomment>[Geometry] Create a new keyframe when the number of ICP inliers drops under this ratio of points in last frame's scan. Setting the value to 0 means that a keyframe is created for each processed frame.</extracomment>
            <translation>[测量] 当ICP内线的数量在上次框架扫描中点数比下下降时, 创建一个新的键框架。 将值设为 0 意味着为每个处理过的框创建了键框架 。</translation>
        </message>
        <message>
            <source>Odom/ImageDecimation</source>
            <extracomment>Decimation of the RGB image before registration. If depth size is larger than decimated RGB size, depth is decimated to be always at most equal to RGB size. If Vis/DepthAsMask is true and if depth is smaller than decimated RGB, depth may be interpolated to match RGB size for feature detection. The decimation is applied only if it divides exactly the RGB and depth images of each camera, otherwise the original images are registered.</extracomment>
            <translation>注册前 RGB 图像的淡化 。 如果深度大于 耗尽的 RGB 大小, 则深度会大到 最多等于 RGB 大小 。 如果Vis/DepthAsMask是真实的, 如果深度小于 耗尽的 RGB 大小, 则深度会插出来匹配 RGB 大小 , 以进行特征检测 。 只有在将每台相机的 RGB 和 深度图像完全分开时才使用 。 否则原始图像会被注册 。</translation>
        </message>
        <message>
            <source>Odom/AlignWithGround</source>
            <extracomment>Align odometry with the ground on initialization.</extracomment>
            <translation>初始化时将odomet和地面对齐。</translation>
        </message>
        <message>
            <source>Odom/Deskewing</source>
            <extracomment>Lidar deskewing. If input lidar has time channel, it will be deskewed. With an IMU, the pose of every point is predicted from the previous frame: orientation from the IMU, translation from the velocity (with the IMU acceleration if "Odom/GuessSmoothingDelay" &gt; 0). Without IMU, with a constant motion model (or the guess if provided).</extracomment>
            <translation>Lidar 桌面剪切。 如果输入 Lidar 有时间频道, 将会被桌面剪切 。 IMU,每个点的形状都是从上一个框架预测的: IMU,从速度翻译 IMU 加速度,如果 "Odom/GuessSmoothingDelay" &gt; 0,无 IMU,并有一个恒定的运动模型(或假设提供的话)。</translation>
        </message>
        <message>
            <source>OdomF2M/MaxSize</source>
            <extracomment>[Visual] Local map size: If &gt; 0 (example 5000), the odometry will maintain a local map of X maximum words.</extracomment>
            <translation>[视 本地地图大小: 如果 &gt; 0 (例 5000), odography 将维持 X 最大单词的本地地图 。</translation>
        </message>
        <message>
            <source>OdomF2M/MaxNewFeatures</source>
            <extracomment>[Visual] Maximum features (sorted by keypoint response) added to local map from a new key-frame. 0 means no limit.</extracomment>
            <translation>[视 最大功能(按关键点响应排序)从新的键盘框中添加到本地地图中。 0 表示无限制 。</translation>
        </message>
        <message>
            <source>OdomF2M/InitDepthFactor</source>
            <extracomment>[Visual] Depth factor used to initialize depth of features without depth. Depth = Factor * fx.</extracomment>
            <translation>用于初始化没有深度的地物深度的[视 深度系数。</translation>
        </message>
        <message>
            <source>OdomF2M/FloorThreshold</source>
            <extracomment>[Visual] Only track features in 3D feature map that are over this threshold (height in base frame). Can be useful to ignore reflections on the floor. 0 means disabled.</extracomment>
            <translation>[视野]只有三维特征图中超过这一阈值(基框的高度)的音轨功能。 它可以有助于忽略地板上的反射。 0 意味着禁用 。</translation>
        </message>
        <message>
            <source>OdomF2M/ScanMaxSize</source>
            <extracomment>[Geometry] Maximum local scan map size.</extracomment>
            <translation>最大本地扫描地图大小 。</translation>
        </message>
        <message>
            <source>OdomF2M/ScanSubtractRadius</source>
            <extracomment>[Geometry] Radius used to filter points of a new added scan to local map. This could match the voxel size of the scans.</extracomment>
            <translation>半径用于过滤本地地图中新添加的扫描点。 这可以匹配扫描的 voxel 大小 。</translation>
        </message>
        <message>
            <source>OdomF2M/ScanSubtractAngle</source>
            <extracomment>[Geometry] Max angle (degrees) used to filter points of a new added scan to local map (when "OdomF2M/ScanSubtractRadius"&gt;0). 0 means any angle.</extracomment>
            <translation>[测量]最大角度(度)用于过滤本地地图中新添加的扫描点(当 "OdomF2M/ScanSubtractRadius" &gt;0),0 指任何角度。</translation>
        </message>
        <message>
            <source>OdomF2M/ScanRange</source>
            <extracomment>[Geometry] Distance Range used to filter points of local map (when &gt; 0). 0 means local map is updated using time and not range.</extracomment>
            <translation>用于过滤本地地图点的距离(当 &gt; 0 时) 0 表示本地地图使用时间而不是范围来更新 。</translation>
        </message>
        <message>
            <source>OdomF2M/ValidDepthRatio</source>
            <extracomment>If a new frame has points without valid depth, they are added to local feature map only if points with valid depth on total points is over this ratio. Setting to 1 means no points without valid depth are added to local feature map.</extracomment>
            <translation>如果新框架的点没有有效深度, 只有当总点上有效深度的点超过此比例时, 才会将其添加到本地地物图中。 设置为 1 意味着本地地物图中不添加有效深度的点 。</translation>
        </message>
        <message>
            <source>OdomF2M/BundleAdjustment</source>
            <extracomment>Local bundle adjustment. Value matches the Optimizer/Strategy parameter: 0=disabled (TORO is not BA-capable), 1=g2o, 2=GTSAM, 3=Ceres, 4=cvsba.</extracomment>
            <translation>本地捆绑调整。 值符合Optimizer/Strategy参数: 0 = 残疾( TORO 不具有BA 能力) , 1 =g2o, 2 =GTSAM, 3 = Ceres, 4 = cvsba。</translation>
        </message>
        <message>
            <source>OdomF2M/BundleAdjustmentMaxFrames</source>
            <extracomment>Maximum frames used for bundle adjustment (0=inf or all current frames in the local map).</extracomment>
            <translation>用于捆绑调整的最大框架( 0 = inf 或本地地图中的所有当前框架) 。</translation>
        </message>
        <message>
            <source>OdomF2M/BundleAdjustmentMinMotion</source>
            <extracomment>To create a new keyframe with bundle adjustment, a minimum motion (in pixels) can be required. The motion is computed by the average distance between inliers of the previous keyframe and new frame.</extracomment>
            <translation>光束法平差创建新关键帧所需的最小运动量（像素）。通过计算上一关键帧与当前帧内点之间的平均距离得出运动量。</translation>
        </message>
        <message>
            <source>OdomF2M/BundleAdjustmentMaxKeyFramesPerFeature</source>
            <extracomment>Maximum keyframes per feature for bundle adjustment. 0 means not limit.</extracomment>
            <translation>光束法平差中每个特征可使用的最大关键帧数。0 表示不限。</translation>
        </message>
        <message>
            <source>OdomF2M/BundleUpdateFeatureMapOnAllFrames</source>
            <extracomment>Update 3D local feature map on every frame with bundle adjustment. Recommended if Vis/DepthAsMask=false and Mem/UseOdomFeatures=true so that features without depth are better triangulated on every frame (not only on keyframes). If disabled, the feature map is updated only when a new keyframe is added (legacy approach).</extracomment>
            <translation>更新每个框架的 3D 本地功能映射, 并进行捆绑调整 。 如果Vis/DepthAsMask=false 和Mem/UseOdomFeatures= = 正确的话, 这样每个框架( 不仅仅是键盘上) 的不深的特征会更好地三角。 如果禁用, 只有当添加新的键盘时才更新 。</translation>
        </message>
        <message>
            <source>OdomMono/InitMinFlow</source>
            <extracomment>Minimum optical flow required for the initialization step.</extracomment>
            <translation>初始化步骤所需的最低光学流量。</translation>
        </message>
        <message>
            <source>OdomMono/InitMinTranslation</source>
            <extracomment>Minimum translation required for the initialization step.</extracomment>
            <translation>初始化步骤所需的最低翻译。</translation>
        </message>
        <message>
            <source>OdomMono/MinTranslation</source>
            <extracomment>Minimum translation to add new points to local map. On initialization, translation x 5 is used as the minimum.</extracomment>
            <translation>本地地图上添加新点的最小翻译值。 初始化时, 将翻译 x 5 用作最小值 。</translation>
        </message>
        <message>
            <source>OdomMono/MaxVariance</source>
            <extracomment>Maximum variance to add new points to local map.</extracomment>
            <translation>在本地地图上添加新点的最大差异 。</translation>
        </message>
        <message>
            <source>OdomFovis/FeatureWindowSize</source>
            <extracomment>The size of the n x n image patch surrounding each feature, used for keypoint matching.</extracomment>
            <translation>用于匹配密钥点的 n x n 图像补丁大小 。</translation>
        </message>
        <message>
            <source>OdomFovis/MaxPyramidLevel</source>
            <extracomment>The maximum Gaussian pyramid level to process the image at. Pyramid level 1 corresponds to the original image.</extracomment>
            <translation>处理图像使用的最高高斯金字塔层级。第 1 层是原始图像。</translation>
        </message>
        <message>
            <source>OdomFovis/MinPyramidLevel</source>
            <extracomment>The minimum pyramid level.</extracomment>
            <translation>最低金字塔级。</translation>
        </message>
        <message>
            <source>OdomFovis/TargetPixelsPerFeature</source>
            <extracomment>Specifies the desired feature density as a ratio of input image pixels per feature detected.  This number is used to control the adaptive feature thresholding.</extracomment>
            <translation>指定所需的特性密度,作为每个所检测到的输入图像像素的比例。此数字用于控制适应性特性阈值。</translation>
        </message>
        <message>
            <source>OdomFovis/FastThreshold</source>
            <extracomment>FAST threshold.</extracomment>
            <translation>FAST 阈值。</translation>
        </message>
        <message>
            <source>OdomFovis/UseAdaptiveThreshold</source>
            <extracomment>Use FAST adaptive threshold.</extracomment>
            <translation>使用FAST适应性阈值。</translation>
        </message>
        <message>
            <source>OdomFovis/FastThresholdAdaptiveGain</source>
            <extracomment>FAST threshold adaptive gain.</extracomment>
            <translation>FAST 门槛适应性收益。</translation>
        </message>
        <message>
            <source>OdomFovis/UseHomographyInitialization</source>
            <extracomment>Use homography initialization.</extracomment>
            <translation>使用同族法初始化 。</translation>
        </message>
        <message>
            <source>OdomFovis/UseBucketing</source>
            <extracomment />
            <translation />
        </message>
        <message>
            <source>OdomFovis/BucketWidth</source>
            <extracomment />
            <translation />
        </message>
        <message>
            <source>OdomFovis/BucketHeight</source>
            <extracomment />
            <translation />
        </message>
        <message>
            <source>OdomFovis/MaxKeypointsPerBucket</source>
            <extracomment />
            <translation />
        </message>
        <message>
            <source>OdomFovis/UseImageNormalization</source>
            <extracomment />
            <translation />
        </message>
        <message>
            <source>OdomFovis/InlierMaxReprojectionError</source>
            <extracomment>The maximum image-space reprojection error (in pixels) a feature match is allowed to have and still be considered an inlier in the set of features used for motion estimation.</extracomment>
            <translation>允许在用于运动估计的一组特征中将功能匹配的最大图像-空间再投射错误( 像素) 视为且仍被视为离此值的。</translation>
        </message>
        <message>
            <source>OdomFovis/CliqueInlierThreshold</source>
            <extracomment>See Howard's greedy max-clique algorithm for determining the maximum set of mutually consisten feature matches. This specifies the compatibility threshold, in meters.</extracomment>
            <translation>见Howard的贪婪最大分级算法,用于确定最大组合功能的匹配。它用米表示兼容性阈值。</translation>
        </message>
        <message>
            <source>OdomFovis/MinFeaturesForEstimate</source>
            <extracomment>Minimum number of features in the inlier set for the motion estimate to be considered valid.</extracomment>
            <translation>运动估计被认为有效的最起码的内置特征数目。</translation>
        </message>
        <message>
            <source>OdomFovis/MaxMeanReprojectionError</source>
            <extracomment>Maximum mean reprojection error over the inlier feature matches for the motion estimate to be considered valid.</extracomment>
            <translation>最大平均值重新投影错误, 其内在特性与运动估计值相匹配, 才能被视为有效 。</translation>
        </message>
        <message>
            <source>OdomFovis/UseSubpixelRefinement</source>
            <extracomment>Specifies whether or not to refine feature matches to subpixel resolution.</extracomment>
            <translation>指定是否要对特性进行精细化,使其与子像素分辨率匹配。</translation>
        </message>
        <message>
            <source>OdomFovis/FeatureSearchWindow</source>
            <extracomment>Specifies the size of the search window to apply when searching for feature matches across time frames.  The search is conducted around the feature location predicted by the initial rotation estimate.</extracomment>
            <translation>指定查找窗口的大小,以用于在不同的时间框架内查找特性匹配。搜索围绕最初旋转估计所预测的特性位置进行。</translation>
        </message>
        <message>
            <source>OdomFovis/UpdateTargetFeaturesWithRefined</source>
            <extracomment>When subpixel refinement is enabled, the refined feature locations can be saved over the original feature locations.  This has a slightly negative impact on frame-to-frame visual odometry, but is likely better when using this library as part of a visual SLAM algorithm.</extracomment>
            <translation>当启用子像素精细化时, 精细的特性位置可以保存在原始特性位置上。 这对框架到框架的视觉观察方法有轻微的负面影响, 但是使用此库作为视觉SLAM算法的一部分可能会更好 。</translation>
        </message>
        <message>
            <source>OdomFovis/StereoRequireMutualMatch</source>
            <extracomment />
            <translation />
        </message>
        <message>
            <source>OdomFovis/StereoMaxDistEpipolarLine</source>
            <extracomment />
            <translation />
        </message>
        <message>
            <source>OdomFovis/StereoMaxRefinementDisplacement</source>
            <extracomment />
            <translation />
        </message>
        <message>
            <source>OdomFovis/StereoMaxDisparity</source>
            <extracomment />
            <translation />
        </message>
        <message>
            <source>OdomViso2/RansacIters</source>
            <extracomment>Number of RANSAC iterations.</extracomment>
            <translation>RANSAC迭代数 。</translation>
        </message>
        <message>
            <source>OdomViso2/InlierThreshold</source>
            <extracomment>Fundamental matrix inlier threshold.</extracomment>
            <translation>基本矩阵内限 。</translation>
        </message>
        <message>
            <source>OdomViso2/Reweighting</source>
            <extracomment>Lower border weights (more robust to calibration errors).</extracomment>
            <translation>降低边框重量( 更适合校准错误 )</translation>
        </message>
        <message>
            <source>OdomViso2/MatchNmsN</source>
            <extracomment>Non-max-suppression: min. distance between maxima (in pixels).</extracomment>
            <translation>非极大值抑制中局部极大值之间的最小距离（像素）。</translation>
        </message>
        <message>
            <source>OdomViso2/MatchNmsTau</source>
            <extracomment>Non-max-suppression: interest point peakiness threshold.</extracomment>
            <translation>非极大值抑制的兴趣点峰值突出度阈值。</translation>
        </message>
        <message>
            <source>OdomViso2/MatchBinsize</source>
            <extracomment>Matching bin width/height (affects efficiency only).</extracomment>
            <translation>匹配 bin 宽度/ 高度( 仅影响效率 ) 。</translation>
        </message>
        <message>
            <source>OdomViso2/MatchRadius</source>
            <extracomment>Matching radius (du/dv in pixels).</extracomment>
            <translation>匹配半径( du/ dv 以像素表示) 。</translation>
        </message>
        <message>
            <source>OdomViso2/MatchDispTolerance</source>
            <extracomment>Disparity tolerance for stereo matches (in pixels).</extracomment>
            <translation>立体声匹配的差异容忍度( 像素) 。</translation>
        </message>
        <message>
            <source>OdomViso2/MatchOutlierDispTolerance</source>
            <extracomment>Outlier removal: disparity tolerance (in pixels).</extracomment>
            <translation>外差清除:差异容忍度(像素)。</translation>
        </message>
        <message>
            <source>OdomViso2/MatchOutlierFlowTolerance</source>
            <extracomment>Outlier removal: flow tolerance (in pixels).</extracomment>
            <translation>外移:流动耐受度(像素)。</translation>
        </message>
        <message>
            <source>OdomViso2/MatchMultiStage</source>
            <extracomment>Multistage matching (denser and faster).</extracomment>
            <translation>多阶段匹配( 密度和速度) 。</translation>
        </message>
        <message>
            <source>OdomViso2/MatchHalfResolution</source>
            <extracomment>Match at half resolution, refine at full resolution.</extracomment>
            <translation>匹配半分辨率, 精细整齐。</translation>
        </message>
        <message>
            <source>OdomViso2/MatchRefinement</source>
            <extracomment>Refinement (0=none,1=pixel,2=subpixel).</extracomment>
            <translation>精炼 (0=无,1=像素,2=子像素)。</translation>
        </message>
        <message>
            <source>OdomViso2/BucketMaxFeatures</source>
            <extracomment>Maximal number of features per bucket.</extracomment>
            <translation>每桶最大功能数 。</translation>
        </message>
        <message>
            <source>OdomViso2/BucketWidth</source>
            <extracomment>Width of bucket.</extracomment>
            <translation>分桶宽度。</translation>
        </message>
        <message>
            <source>OdomViso2/BucketHeight</source>
            <extracomment>Height of bucket.</extracomment>
            <translation>水桶的高度。</translation>
        </message>
        <message>
            <source>OdomORBSLAM/VocPath</source>
            <extracomment>Path to ORB vocabulary (*.txt).</extracomment>
            <translation>ORB词汇表路径*.txt 。</translation>
        </message>
        <message>
            <source>OdomORBSLAM/Bf</source>
            <extracomment>Fake IR projector baseline (m) used only when stereo is not used.</extracomment>
            <translation>只在不使用立体声时才使用假的IR投影器基线(m)。</translation>
        </message>
        <message>
            <source>OdomORBSLAM/ThDepth</source>
            <extracomment>Close/Far threshold. Baseline times.</extracomment>
            <translation>Close/Far阈值。 基准时间 。</translation>
        </message>
        <message>
            <source>OdomORBSLAM/Fps</source>
            <extracomment>Camera FPS (0 to estimate from input data).</extracomment>
            <translation>相机 FPS (0 用于根据输入数据估算) 。</translation>
        </message>
        <message>
            <source>OdomORBSLAM/MaxFeatures</source>
            <extracomment>Maximum ORB features extracted per frame.</extracomment>
            <translation>每个框架提取的最大ORB特征 。</translation>
        </message>
        <message>
            <source>OdomORBSLAM/MapSize</source>
            <extracomment>Maximum size of the feature map (0 means infinite). Only supported with ORB_SLAM2.</extracomment>
            <translation>功能映射的最大大小( 0 表示无限) 。 只有 ORB_ SLAM2 支持 。</translation>
        </message>
        <message>
            <source>OdomORBSLAM/Inertial</source>
            <extracomment>Enable IMU. Only supported with ORB_SLAM3.</extracomment>
            <translation>启用IMU。 只有 ORB_ SLAM3 支持 。</translation>
        </message>
        <message>
            <source>OdomORBSLAM/GyroNoise</source>
            <extracomment>IMU gyroscope "white noise".</extracomment>
            <translation>IMU陀螺仪“白色噪音”。</translation>
        </message>
        <message>
            <source>OdomORBSLAM/AccNoise</source>
            <extracomment>IMU accelerometer "white noise".</extracomment>
            <translation>IMU加速计“白色噪音”。</translation>
        </message>
        <message>
            <source>OdomORBSLAM/GyroWalk</source>
            <extracomment>IMU gyroscope "random walk".</extracomment>
            <translation>IMU陀螺仪“随机行走”。</translation>
        </message>
        <message>
            <source>OdomORBSLAM/AccWalk</source>
            <extracomment>IMU accelerometer "random walk".</extracomment>
            <translation>IMU加速计"随机行走"</translation>
        </message>
        <message>
            <source>OdomORBSLAM/SamplingRate</source>
            <extracomment>IMU sampling rate (0 to estimate from input data).</extracomment>
            <translation>IMU采样率(根据输入数据估计为0)。</translation>
        </message>
        <message>
            <source>OdomOKVIS/ConfigPath</source>
            <extracomment>Path of OKVIS config file.</extracomment>
            <translation>OKVIS 配置文件路径 。</translation>
        </message>
        <message>
            <source>OdomLOAM/Sensor</source>
            <extracomment>Velodyne sensor: 0=VLP-16, 1=HDL-32, 2=HDL-64E</extracomment>
            <translation>威力传感器:0=VLP-16,1=HDL-32,2=HDL-64E</translation>
        </message>
        <message>
            <source>OdomLOAM/ScanPeriod</source>
            <extracomment>Scan period (s)</extracomment>
            <translation>扫描期(s)</translation>
        </message>
        <message>
            <source>OdomLOAM/Resolution</source>
            <extracomment>Map resolution</extracomment>
            <translation>地图分辨率</translation>
        </message>
        <message>
            <source>OdomLOAM/LinVar</source>
            <extracomment>Linear output variance.</extracomment>
            <translation>线性输出差异 。</translation>
        </message>
        <message>
            <source>OdomLOAM/AngVar</source>
            <extracomment>Angular output variance.</extracomment>
            <translation>角输出差异 。</translation>
        </message>
        <message>
            <source>OdomLOAM/LocalMapping</source>
            <extracomment>Local mapping. It adds more time to compute odometry, but accuracy is significantly improved.</extracomment>
            <translation>本地建图。 它增加了计算odo测量的时间, 但精确度显著提高 。</translation>
        </message>
        <message>
            <source>OdomMSCKF/GridRow</source>
            <extracomment />
            <translation />
        </message>
        <message>
            <source>OdomMSCKF/GridCol</source>
            <extracomment />
            <translation />
        </message>
        <message>
            <source>OdomMSCKF/GridMinFeatureNum</source>
            <extracomment />
            <translation />
        </message>
        <message>
            <source>OdomMSCKF/GridMaxFeatureNum</source>
            <extracomment />
            <translation />
        </message>
        <message>
            <source>OdomMSCKF/PyramidLevels</source>
            <extracomment />
            <translation />
        </message>
        <message>
            <source>OdomMSCKF/PatchSize</source>
            <extracomment />
            <translation />
        </message>
        <message>
            <source>OdomMSCKF/FastThreshold</source>
            <extracomment />
            <translation />
        </message>
        <message>
            <source>OdomMSCKF/MaxIteration</source>
            <extracomment />
            <translation />
        </message>
        <message>
            <source>OdomMSCKF/TrackPrecision</source>
            <extracomment />
            <translation />
        </message>
        <message>
            <source>OdomMSCKF/RansacThreshold</source>
            <extracomment />
            <translation />
        </message>
        <message>
            <source>OdomMSCKF/StereoThreshold</source>
            <extracomment />
            <translation />
        </message>
        <message>
            <source>OdomMSCKF/PositionStdThreshold</source>
            <extracomment />
            <translation />
        </message>
        <message>
            <source>OdomMSCKF/RotationThreshold</source>
            <extracomment />
            <translation />
        </message>
        <message>
            <source>OdomMSCKF/TranslationThreshold</source>
            <extracomment />
            <translation />
        </message>
        <message>
            <source>OdomMSCKF/TrackingRateThreshold</source>
            <extracomment />
            <translation />
        </message>
        <message>
            <source>OdomMSCKF/OptTranslationThreshold</source>
            <extracomment />
            <translation />
        </message>
        <message>
            <source>OdomMSCKF/NoiseGyro</source>
            <extracomment />
            <translation />
        </message>
        <message>
            <source>OdomMSCKF/NoiseAcc</source>
            <extracomment />
            <translation />
        </message>
        <message>
            <source>OdomMSCKF/NoiseGyroBias</source>
            <extracomment />
            <translation />
        </message>
        <message>
            <source>OdomMSCKF/NoiseAccBias</source>
            <extracomment />
            <translation />
        </message>
        <message>
            <source>OdomMSCKF/NoiseFeature</source>
            <extracomment />
            <translation />
        </message>
        <message>
            <source>OdomMSCKF/InitCovVel</source>
            <extracomment />
            <translation />
        </message>
        <message>
            <source>OdomMSCKF/InitCovGyroBias</source>
            <extracomment />
            <translation />
        </message>
        <message>
            <source>OdomMSCKF/InitCovAccBias</source>
            <extracomment />
            <translation />
        </message>
        <message>
            <source>OdomMSCKF/InitCovExRot</source>
            <extracomment />
            <translation />
        </message>
        <message>
            <source>OdomMSCKF/InitCovExTrans</source>
            <extracomment />
            <translation />
        </message>
        <message>
            <source>OdomMSCKF/MaxCamStateSize</source>
            <extracomment />
            <translation />
        </message>
        <message>
            <source>OdomVINSFusion/ConfigPath</source>
            <extracomment>Path of VINS-Fusion config file.</extracomment>
            <translation>VINS- Fusion 配置文件路径 。</translation>
        </message>
        <message>
            <source>OdomOpenVINS/ConfigPath</source>
            <extracomment>Path of OpenVINS config file (*.yaml). Same format used than OpenVINS library. Note that any parameter from that config file will overwrite the same parameter in OdomOpenVINS group.</extracomment>
            <translation>OpenVINS 配置文件*.yaml 路径。 所使用的格式与 OpenVINS 库相同。 请注意, 该配置文件中的任何参数都会覆盖 Odom OpenVINS 组中的相同参数 。</translation>
        </message>
        <message>
            <source>OdomOpenVINS/UseStereo</source>
            <extracomment>If we have more than 1 camera, if we should try to track stereo constraints between pairs.</extracomment>
            <translation>如果我们有超过1个摄像头, 如果我们应该尝试跟踪 音响限制对夫妇。</translation>
        </message>
        <message>
            <source>OdomOpenVINS/UseKLT</source>
            <extracomment>If true we will use KLT, otherwise use a ORB descriptor + robust matching.</extracomment>
            <translation>如果真是这样,我们将使用 KLT, 否则使用ORB描述符 + 坚固匹配 。</translation>
        </message>
        <message>
            <source>OdomOpenVINS/NumPts</source>
            <extracomment>Number of points (per camera) we will extract and try to track.</extracomment>
            <translation>我们将提取并尝试追踪点数( 每摄像头) 。</translation>
        </message>
        <message>
            <source>OdomOpenVINS/MinPxDist</source>
            <extracomment>Eistance between features (features near each other provide less information).</extracomment>
            <translation>地物之间的静态(相邻地物提供的信息较少)。</translation>
        </message>
        <message>
            <source>OdomOpenVINS/FiTriangulate1d</source>
            <extracomment>If we should perform 1d triangulation instead of 3d.</extracomment>
            <translation>如果我们执行1D三角调查 而不是3D</translation>
        </message>
        <message>
            <source>OdomOpenVINS/FiRefineFeatures</source>
            <extracomment>If we should perform Levenberg-Marquardt refinement.</extracomment>
            <translation>如果我们能进行莱文堡 -马尔夸特的精炼</translation>
        </message>
        <message>
            <source>OdomOpenVINS/FiMaxRuns</source>
            <extracomment>Max runs for Levenberg-Marquardt.</extracomment>
            <translation>麦克斯跑去列文堡马奎特</translation>
        </message>
        <message>
            <source>OdomOpenVINS/FiMaxBaseline</source>
            <extracomment>Max baseline ratio to accept triangulated features.</extracomment>
            <translation>接受三角特征的 最大基线比率 。</translation>
        </message>
        <message>
            <source>OdomOpenVINS/FiMaxCondNumber</source>
            <extracomment>Max condition number of linear triangulation matrix accept triangulated features.</extracomment>
            <translation>线性三角矩阵的最大条件数接受三角特征。</translation>
        </message>
        <message>
            <source>OdomOpenVINS/UseFEJ</source>
            <extracomment>If first-estimate Jacobians should be used (enable for good consistency).</extracomment>
            <translation>如果应该使用初步估计的雅各克人(为了保持良好的一致性而可行)。</translation>
        </message>
        <message>
            <source>OdomOpenVINS/Integration</source>
            <extracomment>0=discrete, 1=rk4, 2=analytical (if rk4 or analytical used then analytical covariance propagation is used).</extracomment>
            <translation>0=分辨,1=rk4,2=分析(如果使用rk4或分析,则使用分析共变法传播)。</translation>
        </message>
        <message>
            <source>OdomOpenVINS/CalibCamExtrinsics</source>
            <extracomment>Bool to determine whether or not to calibrate imu-to-camera pose.</extracomment>
            <translation>确定是否校准相机的姿势</translation>
        </message>
        <message>
            <source>OdomOpenVINS/CalibCamIntrinsics</source>
            <extracomment>Bool to determine whether or not to calibrate camera intrinsics.</extracomment>
            <translation>用于确定是否校准相机的内在功能。</translation>
        </message>
        <message>
            <source>OdomOpenVINS/CalibCamTimeoffset</source>
            <extracomment>Bool to determine whether or not to calibrate camera to IMU time offset.</extracomment>
            <translation>用于确定相机是否校准为IMU时间偏移 。</translation>
        </message>
        <message>
            <source>OdomOpenVINS/CalibIMUIntrinsics</source>
            <extracomment>Bool to determine whether or not to calibrate the IMU intrinsics.</extracomment>
            <translation>用于确定是否校准IMU内在的 。</translation>
        </message>
        <message>
            <source>OdomOpenVINS/CalibIMUGSensitivity</source>
            <extracomment>Bool to determine whether or not to calibrate the Gravity sensitivity.</extracomment>
            <translation>用来确定是否校准重力灵敏度。</translation>
        </message>
        <message>
            <source>OdomOpenVINS/MaxClones</source>
            <extracomment>Max clone size of sliding window.</extracomment>
            <translation>滑动窗口的最大克隆大小 。</translation>
        </message>
        <message>
            <source>OdomOpenVINS/MaxSLAM</source>
            <extracomment>Max number of estimated SLAM features.</extracomment>
            <translation>最大估计的SLAM特性数 。</translation>
        </message>
        <message>
            <source>OdomOpenVINS/MaxSLAMInUpdate</source>
            <extracomment>Max number of SLAM features we allow to be included in a single EKF update..</extracomment>
            <translation>最大数量SLAM特性, 我们允许包含在 单一 EKF 更新中 。</translation>
        </message>
        <message>
            <source>OdomOpenVINS/MaxMSCKFInUpdate</source>
            <extracomment>Max number of MSCKF features we will use at a given image timestep..</extracomment>
            <translation>我们将在给定的图像时间步骤中使用最大数量的 MSKF 特征 。</translation>
        </message>
        <message>
            <source>OdomOpenVINS/FeatRepMSCKF</source>
            <extracomment>What representation our features are in (msckf features).</extracomment>
            <translation>我们的特征在(麦克夫特征)中是什么?</translation>
        </message>
        <message>
            <source>OdomOpenVINS/FeatRepSLAM</source>
            <extracomment>What representation our features are in (slam features).</extracomment>
            <translation>我们的特征在(光线特征)中是什么。</translation>
        </message>
        <message>
            <source>OdomOpenVINS/DtSLAMDelay</source>
            <extracomment>Delay, in seconds, that we should wait from init before we start estimating SLAM features.</extracomment>
            <translation>延后几秒,我们应该从里面等待 然后再开始估计SLAM特性。</translation>
        </message>
        <message>
            <source>OdomOpenVINS/GravityMag</source>
            <extracomment>Gravity magnitude in the global frame (i.e. should be 9.81 typically).</extracomment>
            <translation>全球范围内的重力强度(即通常应为9.81)。</translation>
        </message>
        <message>
            <source>OdomOpenVINS/LeftMaskPath</source>
            <extracomment>Mask for left image.</extracomment>
            <translation>左侧图像的遮罩 。</translation>
        </message>
        <message>
            <source>OdomOpenVINS/RightMaskPath</source>
            <extracomment>Mask for right image.</extracomment>
            <translation>遮盖正确图像</translation>
        </message>
        <message>
            <source>OdomOpenVINS/InitWindowTime</source>
            <extracomment>Amount of time we will initialize over (seconds).</extracomment>
            <translation>开始时间( 秒) 。</translation>
        </message>
        <message>
            <source>OdomOpenVINS/InitIMUThresh</source>
            <extracomment>Variance threshold on our acceleration to be classified as moving.</extracomment>
            <translation>判定设备正在移动时使用的加速度方差阈值。</translation>
        </message>
        <message>
            <source>OdomOpenVINS/InitMaxDisparity</source>
            <extracomment>Max disparity to consider the platform stationary (dependent on resolution).</extracomment>
            <translation>最大差异,以考虑平台的固定性(取决于分辨率)。</translation>
        </message>
        <message>
            <source>OdomOpenVINS/InitMaxFeatures</source>
            <extracomment>How many features to track during initialization (saves on computation).</extracomment>
            <translation>初始化期间要跟踪的功能数( 计算时保存) 。</translation>
        </message>
        <message>
            <source>OdomOpenVINS/InitDynUse</source>
            <extracomment>If dynamic initialization should be used.</extracomment>
            <translation>如果应当使用动态初始化。</translation>
        </message>
        <message>
            <source>OdomOpenVINS/InitDynMLEOptCalib</source>
            <extracomment>If we should optimize calibration during intialization (not recommended).</extracomment>
            <translation>初始化期间是否优化标定参数。一般建议关闭。</translation>
        </message>
        <message>
            <source>OdomOpenVINS/InitDynMLEMaxIter</source>
            <extracomment>How many iterations the MLE refinement should use (zero to skip the MLE).</extracomment>
            <translation>应使用多少迭代的 MLE 精细化( 零 表示跳过 MLE ) 。</translation>
        </message>
        <message>
            <source>OdomOpenVINS/InitDynMLEMaxTime</source>
            <extracomment>How many seconds the MLE should be completed in.</extracomment>
            <translation>需要完成多少秒的 MLE 。</translation>
        </message>
        <message>
            <source>OdomOpenVINS/InitDynMLEMaxThreads</source>
            <extracomment>How many threads the MLE should use.</extracomment>
            <translation>MLE应该使用多少线条。</translation>
        </message>
        <message>
            <source>OdomOpenVINS/InitDynNumPose</source>
            <extracomment>Number of poses to use within our window time (evenly spaced).</extracomment>
            <translation>在窗口时间( 平均间距) 内使用的配置数量 。</translation>
        </message>
        <message>
            <source>OdomOpenVINS/InitDynMinDeg</source>
            <extracomment>Orientation change needed to try to init.</extracomment>
            <translation>改变方向需要尝试进入。</translation>
        </message>
        <message>
            <source>OdomOpenVINS/InitDynInflationOri</source>
            <extracomment>What to inflate the recovered q_GtoI covariance by.</extracomment>
            <translation>如何使回收的 q_ GtoI 共变量膨胀 。</translation>
        </message>
        <message>
            <source>OdomOpenVINS/InitDynInflationVel</source>
            <extracomment>What to inflate the recovered v_IinG covariance by.</extracomment>
            <translation>如何使回收的 v_ IinG 共变量膨胀 。</translation>
        </message>
        <message>
            <source>OdomOpenVINS/InitDynInflationBg</source>
            <extracomment>What to inflate the recovered bias_g covariance by.</extracomment>
            <translation>如何使回收的偏差加热。</translation>
        </message>
        <message>
            <source>OdomOpenVINS/InitDynInflationBa</source>
            <extracomment>What to inflate the recovered bias_a covariance by.</extracomment>
            <translation>怎样才能使恢复的偏差 和共变膨胀</translation>
        </message>
        <message>
            <source>OdomOpenVINS/InitDynMinRecCond</source>
            <extracomment>Reciprocal condition number thresh for info inversion.</extracomment>
            <translation>信息反转的对等条件编号</translation>
        </message>
        <message>
            <source>OdomOpenVINS/TryZUPT</source>
            <extracomment>If we should try to use zero velocity update.</extracomment>
            <translation>如果我们尝试使用零速度更新。</translation>
        </message>
        <message>
            <source>OdomOpenVINS/ZUPTChi2Multiplier</source>
            <extracomment>Chi2 multiplier for zero velocity.</extracomment>
            <translation>奇2乘以零速</translation>
        </message>
        <message>
            <source>OdomOpenVINS/ZUPTMaxVelodicy</source>
            <extracomment>Max velocity we will consider to try to do a zupt (i.e. if above this, don't do zupt).</extracomment>
            <translation>最大速度 我们将考虑尝试做一个zupt( 即如果超过此值, 不要做zupt ) 。</translation>
        </message>
        <message>
            <source>OdomOpenVINS/ZUPTNoiseMultiplier</source>
            <extracomment>Multiplier of our zupt measurement IMU noise matrix (default should be 1.0).</extracomment>
            <translation>zupt 测量IMU噪音矩阵的乘数( 默认值应为 1. 0) 。</translation>
        </message>
        <message>
            <source>OdomOpenVINS/ZUPTMaxDisparity</source>
            <extracomment>Max disparity we will consider to try to do a zupt (i.e. if above this, don't do zupt).</extracomment>
            <translation>最大差异 我们考虑尝试做一个zupt(即,如果以上是,不要做zupt)。</translation>
        </message>
        <message>
            <source>OdomOpenVINS/ZUPTOnlyAtBeginning</source>
            <extracomment>If we should only use the zupt at the very beginning static initialization phase.</extracomment>
            <translation>如果我们只在刚开始的静态初始化阶段使用ZUPT的话。</translation>
        </message>
        <message>
            <source>OdomOpenVINS/AccelerometerNoiseDensity</source>
            <extracomment>[m/s^2/sqrt(Hz)] (accel "white noise").</extracomment>
            <translation>[m/s^2/sqrt(Hz)] (accel "white noise").</translation>
        </message>
        <message>
            <source>OdomOpenVINS/AccelerometerRandomWalk</source>
            <extracomment>[m/s^3/sqrt(Hz)] (accel bias diffusion).</extracomment>
            <translation>[m/s^3/sqrt(Hz)] (accel bias diffusion).</translation>
        </message>
        <message>
            <source>OdomOpenVINS/GyroscopeNoiseDensity</source>
            <extracomment>[rad/s/sqrt(Hz)] (gyro "white noise").</extracomment>
            <translation>[rad/s/sqrt(Hz)] (gyro“白色噪音”)。</translation>
        </message>
        <message>
            <source>OdomOpenVINS/GyroscopeRandomWalk</source>
            <extracomment>[rad/s^2/sqrt(Hz)] (gyro bias diffusion).</extracomment>
            <translation>[rad/s^2/sqrt(Hz)] (gyro bias diffusion).</translation>
        </message>
        <message>
            <source>OdomOpenVINS/UpMSCKFSigmaPx</source>
            <extracomment>Pixel noise for MSCKF features.</extracomment>
            <translation>MSCKF 特征的像素噪音 。</translation>
        </message>
        <message>
            <source>OdomOpenVINS/UpMSCKFChi2Multiplier</source>
            <extracomment>Chi2 multiplier for MSCKF features.</extracomment>
            <translation>MSCKF 特性的 Chi2 乘数 。</translation>
        </message>
        <message>
            <source>OdomOpenVINS/UpSLAMSigmaPx</source>
            <extracomment>Pixel noise for SLAM features.</extracomment>
            <translation>SLAM特性的像素噪音 。</translation>
        </message>
        <message>
            <source>OdomOpenVINS/UpSLAMChi2Multiplier</source>
            <extracomment>Chi2 multiplier for SLAM features.</extracomment>
            <translation>SLAM特性的 Chi2 乘数 。</translation>
        </message>
        <message>
            <source>OdomOpen3D/MaxDepth</source>
            <extracomment>Maximum depth.</extracomment>
            <translation>最大深度。 最大深度。 最大深度。 最大深度。</translation>
        </message>
        <message>
            <source>OdomOpen3D/Method</source>
            <extracomment>Registration method: 0=PointToPlane, 1=Intensity, 2=Hybrid.</extracomment>
            <translation>登记方法:0=PointToPlane,1=强度,2=Hybrid。</translation>
        </message>
        <message>
            <source>OdomCuVSLAM/MulticamMode</source>
            <extracomment>cuVSLAM multicam_mode setting: 0=moderate, 1=performance, 2=precision.</extracomment>
            <translation>cuVSLAM 多摄像头模式设置: 0 = 中度, 1 = 性能, 2 = 精度 。</translation>
        </message>
        <message>
            <source>OdomLIOSAM/ConfigPath</source>
            <extracomment>Path to LIO-SAM params.yaml config file. When set, sensor/IMU/feature parameters are loaded from the file and the individual parameters below are ignored.</extracomment>
            <translation>LIO- SAM parms.yaml 配置文件的路径。 设置后, 传感器/IMU/feature参数会从文件中装入, 且以下的单个参数会被忽略 。</translation>
        </message>
        <message>
            <source>OdomLIOSAM/Sensor</source>
            <extracomment>LiDAR sensor: 0=Velodyne, 1=Ouster, 2=Livox</extracomment>
            <translation>LiDAR传感器: 0 = Velodyne, 1 = Ouster, 2 = Livox</translation>
        </message>
        <message>
            <source>OdomLIOSAM/NScan</source>
            <extracomment>Number of LiDAR channels (16, 32, 64, 128).</extracomment>
            <translation>LiDAR频道的数目(16、32、64、128)。</translation>
        </message>
        <message>
            <source>OdomLIOSAM/HorizonScan</source>
            <extracomment>Horizontal resolution (Velodyne:1800, Ouster:512/1024/2048).</extracomment>
            <translation>横向分辨率(Velodyne:1800, Ouster:512/1024/2048)。</translation>
        </message>
        <message>
            <source>OdomLIOSAM/ImuAccNoise</source>
            <extracomment>IMU accelerometer white noise.</extracomment>
            <translation>IMU加速计白色噪音。</translation>
        </message>
        <message>
            <source>OdomLIOSAM/ImuGyrNoise</source>
            <extracomment>IMU gyroscope white noise.</extracomment>
            <translation>IMU 陀螺仪白噪声。</translation>
        </message>
        <message>
            <source>OdomLIOSAM/ImuAccBiasN</source>
            <extracomment>IMU accelerometer bias noise.</extracomment>
            <translation>IMU加速计偏差噪音。</translation>
        </message>
        <message>
            <source>OdomLIOSAM/ImuGyrBiasN</source>
            <extracomment>IMU gyroscope bias noise.</extracomment>
            <translation>IMU 陀螺仪偏置噪声。</translation>
        </message>
        <message>
            <source>OdomLIOSAM/ImuGravity</source>
            <extracomment>Gravity magnitude.</extracomment>
            <translation>重力级。</translation>
        </message>
        <message>
            <source>OdomLIOSAM/EdgeThreshold</source>
            <extracomment>Edge feature curvature threshold.</extracomment>
            <translation>边缘特征曲线阈值 。</translation>
        </message>
        <message>
            <source>OdomLIOSAM/SurfThreshold</source>
            <extracomment>Surface feature curvature threshold.</extracomment>
            <translation>地表特征曲线阈值 。</translation>
        </message>
        <message>
            <source>OdomLIOSAM/LinVar</source>
            <extracomment>Linear output variance.</extracomment>
            <translation>线性输出差异 。</translation>
        </message>
        <message>
            <source>OdomLIOSAM/AngVar</source>
            <extracomment>Angular output variance.</extracomment>
            <translation>角输出差异 。</translation>
        </message>
        <message>
            <source>Reg/RepeatOnce</source>
            <extracomment>Do a second registration with the output of the first registration as guess. Only done if no guess was provided for the first registration (like on loop closure). It can be useful if the registration approach used can use a guess to get better matches.</extracomment>
            <translation>以第一次登记的产出进行第二次登记作为猜测。 只有在第一次登记( 如环状关闭) 没有提供猜测的情况下才进行。 如果所使用的登记方法能够用猜测来获得更好的匹配, 则可能有用 。</translation>
        </message>
        <message>
            <source>Reg/Strategy</source>
            <extracomment>0=Vis, 1=Icp, 2=VisIcp</extracomment>
            <translation>0 = 维斯, 1 = Icp, 2 = 维斯</translation>
        </message>
        <message>
            <source>Reg/Force3DoF</source>
            <extracomment>Force 3 degrees-of-freedom transform (3Dof: x,y and yaw). Parameters z, roll and pitch will be set to 0.</extracomment>
            <translation>3度自由度变换( 3度: x,y 和 yaw) 参数 z, 滚动和投出将设为 0 。</translation>
        </message>
        <message>
            <source>Vis/EstimationType</source>
            <extracomment>Motion estimation approach: 0:3D-&gt;3D, 1:3D-&gt;2D (PnP), 2:2D-&gt;2D (Epipolar Geometry)</extracomment>
            <translation>运动估计方法: 0: 3D- &gt; 3D, 1: 3D- &gt; 2D (PnP), 2: 2D- &gt; 2D (极光几何)</translation>
        </message>
        <message>
            <source>Vis/InlierDistance</source>
            <extracomment>[Vis/EstimationType = 0] Maximum distance for feature correspondences. Used by 3D-&gt;3D estimation approach.</extracomment>
            <translation>Vis/EstimationType= 0] 地物对应的最大距离。 3D - &gt; 3D 估计方法使用。</translation>
        </message>
        <message>
            <source>Vis/RefineIterations</source>
            <extracomment>[Vis/EstimationType = 0] Number of iterations used to refine the transformation found by RANSAC. 0 means that the transformation is not refined.</extracomment>
            <translation>Vis/EstimationType= 0] 用于改进RANSAC发现的变异的迭代数。 0 表示变异不精细。</translation>
        </message>
        <message>
            <source>Vis/PnPReprojError</source>
            <extracomment>[Vis/EstimationType = 1] PnP reprojection error.</extracomment>
            <translation>Vis/EstimationType= 1] PnP 重新预测错误 。</translation>
        </message>
        <message>
            <source>Vis/PnPFlags</source>
            <extracomment>[Vis/EstimationType = 1] PnP flags: 0=Iterative, 1=EPNP, 2=P3P</extracomment>
            <translation>Vis/EstimationType= 1] PnP 标志: 0= 动态, 1= EPNP, 2= P3P</translation>
        </message>
        <message>
            <source>Vis/PnPRefineIterations</source>
            <extracomment>[Vis/EstimationType = 1] Refine iterations. Set to 0 if "Vis/BundleAdjustment" is also used.</extracomment>
            <translation>Vis/EstimationType= 1] 调整迭代。如果也使用 "Vis/BundleAdjustment" ,则设为 0。</translation>
        </message>
        <message>
            <source>Vis/PnPVarianceMedianRatio</source>
            <extracomment>[Vis/EstimationType = 1] Ratio used to compute variance of the estimated transformation if 3D correspondences are provided (should be &gt; 1). The higher it is, the smaller the covariance will be. With accurate depth estimation, this could be set to 2. For depth estimated by stereo, 4 or more maybe used to ignore large errors of very far points.</extracomment>
            <translation>Vis/EstimationType= 1] 如果提供 3D 对应文件, 用于计算估计变异的比值( 应该是 &gt; 1 ) 。 如果准确的深度估计, 则可以设定为 2 。 如果深度估计为立体声, 4 或更多, 则可能用来忽略非常远点的大错误 。</translation>
        </message>
        <message>
            <source>Vis/PnPMaxVariance</source>
            <extracomment>[Vis/EstimationType = 1] Max linear variance between 3D point correspondences after PnP. 0 means disabled.</extracomment>
            <translation>Vis/EstimationType= 1] PnP. 0 之后的 3D 点对应的最大线性差是指禁用 。</translation>
        </message>
        <message>
            <source>Vis/PnPSamplingPolicy</source>
            <extracomment>[Vis/EstimationType = 1] Multi-camera random sampling policy: 0=AUTO, 1=ANY, 2=HOMOGENEOUS. With HOMOGENEOUS policy, RANSAC will be done uniformly against all cameras, so at least 2 matches per camera are required. With ANY policy, RANSAC is not constraint to sample on all cameras at the same time. AUTO policy will use HOMOGENEOUS if there are at least 2 matches per camera, otherwise it will fallback to ANY policy.</extracomment>
            <translation>[Vis/EstimationType 多镜头随机抽样政策:0=AUTO,1=ANY,2=HOMOGENEONUS。 RANSAC 将对所有摄像头统一操作, 所以每台摄像头至少需要两个火柴。 任何策略, RANSAC AUTO 政策将使用 HOMOGENEONUS, 如果每台相机至少有两根火柴, 否则它会落到任何政策下 。</translation>
        </message>
        <message>
            <source>Vis/PnPSplitLinearCovComponents</source>
            <extracomment>[Vis/EstimationType = 1] Compute variance for each linear component instead of using the combined XYZ variance for all linear components.</extracomment>
            <translation>Vis/EstimationType= 1] 计算每一线性部件的差异,而不是对所有线性部件使用合并的XYZ差异。</translation>
        </message>
        <message>
            <source>Vis/EpipolarGeometryVar</source>
            <extracomment>[Vis/EstimationType = 2] Epipolar geometry maximum variance to accept the transformation.</extracomment>
            <translation>Vis/EstimationType= 2] 接受变换的极几何最大差 。</translation>
        </message>
        <message>
            <source>Vis/MinInliers</source>
            <extracomment>Minimum feature correspondences to compute/accept the transformation.</extracomment>
            <translation>计算/ 接受转换的最小特性对应 。</translation>
        </message>
        <message>
            <source>Vis/MeanInliersDistance</source>
            <extracomment>Maximum distance (m) of the mean distance of inliers from the camera to accept the transformation. 0 means disabled.</extracomment>
            <translation>摄像头接收变换的最大内线距离( m) 。 0 表示已禁用 。</translation>
        </message>
        <message>
            <source>Vis/MinInliersDistribution</source>
            <extracomment>Minimum distribution value of the inliers in the image to accept the transformation. The distribution is the second eigen value of the PCA (Principal Component Analysis) on the keypoints of the normalized image [-0.5, 0.5]. The value would be between 0 and 0.5. 0 means disabled.</extracomment>
            <translation>图像中的内线最小分布值以接受变换。 分布值是正态图像关键点上的 CPA (主要部件分析) 的第二个 eigen 值 [-0.5, 0. 5]。 值介于 0 和 0. 5 之间 。 0 表示禁用 。</translation>
        </message>
        <message>
            <source>Vis/Iterations</source>
            <extracomment>Maximum iterations to compute the transform.</extracomment>
            <translation>计算变换的最大迭代。</translation>
        </message>
        <message>
            <source>Vis/FeatureType</source>
            <extracomment>0=SURF 1=SIFT 2=ORB 3=FAST/FREAK 4=FAST/BRIEF 5=GFTT/FREAK 6=GFTT/BRIEF 7=BRISK 8=GFTT/ORB 9=KAZE 10=ORB-OCTREE 11=SuperPoint 12=SURF/FREAK 13=GFTT/DAISY 14=SURF/DAISY 15=PyDetector 16=SuperPoint-Rpautrat 17=OnnxDetector</extracomment>
            <translation>0=SURF1=SIFT2=ORB3=FAST/FREAK4=FAST/BRIEF5=GFTT/FREAK6=GFTT/BRIEF7= BRISK 8=GFTT/ORB9= KAZE 10=ORB-OCTREE 11=SuperPoint12=SURF/FREAK13=GFTT/DAISY14=SURF/DAISY15= Py探测器 16=SuperPoint-Rpautrat 17= Onnx探测器</translation>
        </message>
        <message>
            <source>Vis/MaxFeatures</source>
            <extracomment>0 no limits.</extracomment>
            <translation>无限制。</translation>
        </message>
        <message>
            <source>Vis/SSC</source>
            <extracomment>If true, SSC (Suppression via Square Covering) is applied to limit keypoints.</extracomment>
            <translation>如果情况属实,则使用SSC(通过广场覆盖进行压缩)来限制关键点。</translation>
        </message>
        <message>
            <source>Vis/MaxDepth</source>
            <extracomment>Max depth of the features (0 means no limit).</extracomment>
            <translation>特性的最大深度( 0 表示无限制) 。</translation>
        </message>
        <message>
            <source>Vis/MinDepth</source>
            <extracomment>Min depth of the features (0 means no limit).</extracomment>
            <translation>最小深度( 0 表示无限制) 。</translation>
        </message>
        <message>
            <source>Vis/DepthAsMask</source>
            <extracomment>Use depth image as mask when extracting features.</extracomment>
            <translation>在提取特性时使用深度图像作为掩码 。</translation>
        </message>
        <message>
            <source>Vis/DepthMaskFloorThr</source>
            <extracomment>Filter floor from depth mask below specified threshold (m) before extracting features. 0 means disabled. Ignored if Vis/DepthAsMask is false.</extracomment>
            <translation>在提取功能之前从深度遮罩下过滤地板。 0 表示禁用。 如果Vis/DepthAsMask是假的, 则忽略 。</translation>
        </message>
        <message>
            <source>Vis/RoiRatios</source>
            <extracomment>Region of interest ratios [left, right, top, bottom].</extracomment>
            <translation>利率区域[左、右、上、下]。</translation>
        </message>
        <message>
            <source>Vis/SubPixWinSize</source>
            <extracomment>See cv::cornerSubPix().</extracomment>
            <translation>见cv::cornerSubPix ()。</translation>
        </message>
        <message>
            <source>Vis/SubPixIterations</source>
            <extracomment>See cv::cornerSubPix(). 0 disables sub pixel refining.</extracomment>
            <translation>见 cv: cornerSubPix (). 0 禁用子像素精炼 。</translation>
        </message>
        <message>
            <source>Vis/SubPixEps</source>
            <extracomment>See cv::cornerSubPix().</extracomment>
            <translation>见cv::cornerSubPix ()。</translation>
        </message>
        <message>
            <source>Vis/GridRows</source>
            <extracomment>Number of rows of the grid used to extract uniformly "Vis/MaxFeatures / grid cells" features from each cell.</extracomment>
            <translation>用于统一从每个单元格提取“Vis/MaxFeatures/网格”特性的网格行数。</translation>
        </message>
        <message>
            <source>Vis/GridCols</source>
            <extracomment>Number of columns of the grid used to extract uniformly "Vis/MaxFeatures / grid cells" features from each cell.</extracomment>
            <translation>用于统一从每个单元格提取“Vis/MaxFeatures/网格”特性的网格列数。</translation>
        </message>
        <message>
            <source>Vis/CorType</source>
            <extracomment>Correspondences computation approach: 0=Features Matching, 1=Optical Flow</extracomment>
            <translation>对应计算方法: 0 = 属性匹配, 1 = 实用流程</translation>
        </message>
        <message>
            <source>Vis/CorNNType</source>
            <extracomment>[Vis/CorType=0] FLANN Linear=0, FLANN KdTree=1, FLANN LSH=2, Brute Force=3, Brute Force GPU=4, Brute Force Cross Check=5, PyMatcher=6, GMS=7, FLANN KdTree Single=8, NanoFLANN KdTree=9, OnnxMatcher=10. Used for features matching approach.</extracomment>
            <translation>Vis/CorType=0]FLANNLinesar=0,FLANNKdTree=1,FLANNLSH=2, 布鲁特部队=3, 布鲁特部队GPU=4, 布鲁特部队十字检查=5, PyMatcher=6, GMS=7,FLANNKdTree Single=8, 纳米FLANN KdTree=9, OnnxMatcher=10。 用于功能匹配方法 。</translation>
        </message>
        <message>
            <source>Vis/CorNNDR</source>
            <extracomment>[Vis/CorType=0] NNDR: nearest neighbor distance ratio. Used for knn features matching approach.</extracomment>
            <translation>Vis/CorType=0] NNDR: 最近的邻居距离比率。 knn 特征匹配方法使用。</translation>
        </message>
        <message>
            <source>Vis/CorGuessWinSize</source>
            <extracomment>[Vis/CorType=0] Matching window size (pixels) around projected points when a guess transform is provided to find correspondences. 0 means disabled.</extracomment>
            <translation>Vis/CorType=0] 在提供猜想变换以查找通信时, 匹配窗口大小( 像素) 。 0 表示禁用 。</translation>
        </message>
        <message>
            <source>Vis/CorGuessMatchToProjection</source>
            <extracomment>[Vis/CorType=0] Match frame's corners to source's projected points (when guess transform is provided) instead of projected points to frame's corners.</extracomment>
            <translation>Vis/CorType=0] 匹配框架的角到源的预测点( 当提供猜想变换时) , 而不是预测框架角的角 。</translation>
        </message>
        <message>
            <source>Vis/CorFlowWinSize</source>
            <extracomment>[Vis/CorType=1] See cv::calcOpticalFlowPyrLK(). Used for optical flow approach.</extracomment>
            <translation>Vis/CorType=1] 见 cv:: Calcoptical FlowPyrLK (). 用于光学流法。</translation>
        </message>
        <message>
            <source>Vis/CorFlowIterations</source>
            <extracomment>[Vis/CorType=1] See cv::calcOpticalFlowPyrLK(). Used for optical flow approach.</extracomment>
            <translation>Vis/CorType=1] 见 cv:: Calcoptical FlowPyrLK (). 用于光学流法。</translation>
        </message>
        <message>
            <source>Vis/CorFlowEps</source>
            <extracomment>[Vis/CorType=1] See cv::calcOpticalFlowPyrLK(). Used for optical flow approach.</extracomment>
            <translation>Vis/CorType=1] 见 cv:: Calcoptical FlowPyrLK (). 用于光学流法。</translation>
        </message>
        <message>
            <source>Vis/CorFlowMaxLevel</source>
            <extracomment>[Vis/CorType=1] See cv::calcOpticalFlowPyrLK(). Used for optical flow approach.</extracomment>
            <translation>Vis/CorType=1] 见 cv:: Calcoptical FlowPyrLK (). 用于光学流法。</translation>
        </message>
        <message>
            <source>Vis/CorFlowUseMinEigenVals</source>
            <extracomment>[Vis/CorType=1] See cv::calcOpticalFlowPyrLK(). Used for optical flow approach. Use minimum eigen values as an error measure, otherwise L1 distance between patches is used as an error measure.</extracomment>
            <translation>Vis/CorType=1] 见 cv:: Calcoptical FlowPyrLK ()。 用于光学流处理。 使用最小的eigen值作为误差测量, 否则补丁之间的L1距离被用作误差测量 。</translation>
        </message>
        <message>
            <source>Vis/CorFlowMinEigThreshold</source>
            <extracomment>[Vis/CorFlowUseMinEigenVals=true] If the minimum eigenvalue of a feature's spatial gradient matrix is less than this threshold, then the feature is filtered out.</extracomment>
            <translation>Vis/CorFlowUseMinEigenVals= true] 如果一个特性的空间梯度矩阵的最小电子元值小于此阈值, 则该特性将被过滤出去 。</translation>
        </message>
        <message>
            <source>Vis/CorFlowErrorThreshold</source>
            <extracomment>[Vis/CorFlowUseMinEigenVals=false] Filter out features with error greater than this threshold.</extracomment>
            <translation>Vis/CorFlowUseMinEigenVals=false] 过滤出错误大于此阈值的特性。</translation>
        </message>
        <message>
            <source>Vis/CorFlowGpu</source>
            <extracomment>[Vis/CorType=1] Enable GPU version of the optical flow approach (only available if OpenCV is built with CUDA). Note that Vis/CorFlowUseMinEigenVals is not used in the GPU implementation.</extracomment>
            <translation>Vis/CorType=1] 启用光学流法的 GPU 版本( 只有当OpenCV与CUDA一起构建时才能使用) 。 注意Vis/CorFlowUseMinEigenVals不用于 GPU 实施 。</translation>
        </message>
        <message>
            <source>Vis/BundleAdjustment</source>
            <extracomment>Optimization with bundle adjustment. Value matches the Optimizer/Strategy parameter: 0=disabled (TORO is not BA-capable), 1=g2o, 2=GTSAM, 3=Ceres, 4=cvsba.</extracomment>
            <translation>优化后按捆绑调整。 值符合Optimizer/Strategy参数 : 0 = 残疾( TORO 不可用 BA ) , 1 =g2o, 2 =GTSAM, 3 = Ceres, 4 = cvsba 。</translation>
        </message>
        <message>
            <source>PyMatcher/Path</source>
            <extracomment>Path to python script file (see available ones in rtabmap/corelib/src/python/*). See the header to see where the script should be copied.</extracomment>
            <translation>Python 脚本文件的路径( 参见 rtabmap/ corelib/ src/ python/ * 中的可用路径) 。 请查看页眉查看脚本的复制位置 。</translation>
        </message>
        <message>
            <source>PyMatcher/Iterations</source>
            <extracomment>Sinkhorn iterations. Used by SuperGlue.</extracomment>
            <translation>辛克霍恩的迭代 超级胶液用的</translation>
        </message>
        <message>
            <source>PyMatcher/Threshold</source>
            <extracomment>Used by SuperGlue.</extracomment>
            <translation>被超级胶水所利用</translation>
        </message>
        <message>
            <source>PyMatcher/Cuda</source>
            <extracomment>Used by SuperGlue.</extracomment>
            <translation>被超级胶水所利用</translation>
        </message>
        <message>
            <source>PyMatcher/Model</source>
            <extracomment>For SuperGlue, set only "indoor" or "outdoor". For OANet, set path to one of the pth file (e.g., "OANet/model/gl3d/sift-4000/model_best.pth").</extracomment>
            <translation>对于 SuperGlue , 只设置“ 室内” 或“ 室外 ” 。 对于 OANet , 设定 pth 文件之一的路径( 例如,OANet/model/ gl3d/ sift-4000/ model_ best. pth ) 。</translation>
        </message>
        <message>
            <source>OnnxMatcher/ModelPath</source>
            <extracomment>[Required] Path to the ONNX model (*.onnx) of the matcher, e.g., LightGlue. See rtabmap/corelib/src/onnx/README.md for the expected inputs/outputs of the model and how to export one. Only float descriptors are supported, the model should have been trained with the descriptors of the feature type used.</extracomment>
            <translation>匹配者的 ONNX 模型*.onnx 路径, 例如 LightGlue 。 模型的预期输入/ 输出和如何导出 。 只有浮标描述符得到支持, 该模型应该经过使用特性类型的描述符的培训 。</translation>
        </message>
        <message>
            <source>OnnxMatcher/Threshold</source>
            <extracomment>Minimum score of a match (when the model outputs match scores). See also the Onnx/* parameters.</extracomment>
            <translation>匹配的最小分数( 当模型输出与分数匹配时) 。 ưμ㼯A</translation>
        </message>
        <message>
            <source>GMS/WithRotation</source>
            <extracomment>Take rotation transformation into account.</extracomment>
            <translation>将旋转转换考虑在内。</translation>
        </message>
        <message>
            <source>GMS/WithScale</source>
            <extracomment>Take scale transformation into account.</extracomment>
            <translation>将规模转换考虑在内。</translation>
        </message>
        <message>
            <source>GMS/ThresholdFactor</source>
            <extracomment>The higher, the less matches.</extracomment>
            <translation>越高,火柴就越少</translation>
        </message>
        <message>
            <source>PyDescriptor/Path</source>
            <extracomment>Path to python script file (see available ones in rtabmap/corelib/src/pydescriptor/*). See the header to see where the script should be used.</extracomment>
            <translation>python 脚本文件的路径( 参见 rtabmap/ corelib/ src/ pydescripor/ * 中可用的路径) 。 请查看页眉以查看脚本应在哪里使用 。</translation>
        </message>
        <message>
            <source>PyDescriptor/Dim</source>
            <extracomment>Descriptor dimension.</extracomment>
            <translation>描述性维度。</translation>
        </message>
        <message>
            <source>OnnxDescriptor/ModelPath</source>
            <extracomment>[Required] Path to the ONNX model (*.onnx) of the global descriptor, e.g., NetVLAD. See rtabmap/corelib/src/onnx/README.md for the expected input/output of the model and how to export one.</extracomment>
            <translation>[要求]全球描述符的ONNX模式*.onnx路径,例如NetVLAD。关于模型的预期输入/输出以及如何导出,见rtabmap/corelib/src/onnx/README.md。</translation>
        </message>
        <message>
            <source>OnnxDescriptor/Dim</source>
            <extracomment>Keep only the first values of the descriptor (re-normalized), 0 keeps the whole descriptor. See also the Onnx/* parameters.</extracomment>
            <translation>仅保留描述符( 重新规范) 的第一个值, 0 保留整个描述符。 另请参见 Onnx/ * 参数 。</translation>
        </message>
        <message>
            <source>Icp/Strategy</source>
            <extracomment>ICP implementation: 0=Point Cloud Library, 1=libpointmatcher, 2=CCCoreLib (CloudCompare).</extracomment>
            <translation>ICP执行: 0= 点云库, 1=libpointmatcher, 2= CCCoreLib (CloudCompare) 。</translation>
        </message>
        <message>
            <source>Icp/MaxTranslation</source>
            <extracomment>Maximum ICP translation correction accepted (m).</extracomment>
            <translation>接受最大ICP翻译更正 (m) 。</translation>
        </message>
        <message>
            <source>Icp/MaxRotation</source>
            <extracomment>Maximum ICP rotation correction accepted (rad).</extracomment>
            <translation>接受最大ICP旋转校正( rad) 。</translation>
        </message>
        <message>
            <source>Icp/VoxelSize</source>
            <extracomment>Uniform sampling voxel size (0=disabled).</extracomment>
            <translation>统一取样的Voxel尺寸(0=残疾)。</translation>
        </message>
        <message>
            <source>Icp/DownsamplingStep</source>
            <extracomment>Downsampling step size (1=no sampling). This is done before uniform sampling.</extracomment>
            <translation>降采样步长。1 表示不进行降采样。在均匀采样之前执行。</translation>
        </message>
        <message>
            <source>Icp/RangeMin</source>
            <extracomment>Minimum range filtering (0=disabled).</extracomment>
            <translation>最小范围过滤( 0=残疾) 。</translation>
        </message>
        <message>
            <source>Icp/RangeMax</source>
            <extracomment>Maximum range filtering (0=disabled).</extracomment>
            <translation>最大范围过滤( 0=残疾) 。</translation>
        </message>
        <message>
            <source>Icp/MaxCorrespondenceDistance</source>
            <extracomment>Max distance for point correspondences.</extracomment>
            <translation>点对称最大距离 。</translation>
        </message>
        <message>
            <source>Icp/ReciprocalCorrespondences</source>
            <extracomment>To be a valid correspondence, the corresponding point in target cloud to point in source cloud should be both their closest closest correspondence.</extracomment>
            <translation>要成为有效的对应,目标云中指向源云的相应点应该是它们最接近的对应点。</translation>
        </message>
        <message>
            <source>Icp/Iterations</source>
            <extracomment>Max iterations.</extracomment>
            <translation>最大迭代。</translation>
        </message>
        <message>
            <source>Icp/Epsilon</source>
            <extracomment>Set the transformation epsilon (maximum allowable difference between two consecutive transformations) in order for an optimization to be considered as having converged to the final solution.</extracomment>
            <translation>设置变换 epsilon (两个连续变换之间的最大允许差) , 以便将优化视为已趋同到最终解决方案 。</translation>
        </message>
        <message>
            <source>Icp/CorrespondenceRatio</source>
            <extracomment>Ratio of matching correspondences to accept the transform.</extracomment>
            <translation>对应信件接受变换的比例 。</translation>
        </message>
        <message>
            <source>Icp/Force4DoF</source>
            <extracomment>Limit ICP to x, y, z and yaw DoF. Available if Icp/Strategy &gt; 0.</extracomment>
            <translation>将ICP限制为 x、y、z 和 yaw DoF。 如果Icp/Strategy&gt; 0, 则可用 。</translation>
        </message>
        <message>
            <source>Icp/FiltersEnabled</source>
            <extracomment>Flag to enable filters: 1="from" cloud only, 2="to" cloud only, 3=both.</extracomment>
            <translation>启用过滤器的标志 : 1 = "仅来自" 云, 2 = "仅来自" 云, 3 = 均来自 。</translation>
        </message>
        <message>
            <source>Icp/PointToPlane</source>
            <extracomment>Use point to plane ICP.</extracomment>
            <translation>使用点到平面ICP。</translation>
        </message>
        <message>
            <source>Icp/PointToPlaneK</source>
            <extracomment>Number of neighbors to compute normals for point to plane if the cloud doesn't have already normals.</extracomment>
            <translation>如果云没有正常的话, 用来计算正数的邻居数 。</translation>
        </message>
        <message>
            <source>Icp/PointToPlaneRadius</source>
            <extracomment>Search radius to compute normals for point to plane if the cloud doesn't have already normals.</extracomment>
            <translation>搜索半径以计算正态, 如果云没有正常的话, 则计算点到平面 。</translation>
        </message>
        <message>
            <source>Icp/PointToPlaneGroundNormalsUp</source>
            <extracomment>Invert normals on ground if they are pointing down (useful for ring-like 3D LiDARs). 0 means disabled, 1 means only normals perfectly aligned with -z axis. This is only done with 3D scans.</extracomment>
            <translation>向下反转的正常值( 用于环形 3D LiDARs ) 。 0 表示禁用, 1 表示仅指与 -z 轴完全对齐的正常值。 这只涉及 3D 扫描 。</translation>
        </message>
        <message>
            <source>Icp/PointToPlaneMinComplexity</source>
            <extracomment>Minimum structural complexity (0.0=low, 1.0=high) of the scan to do PointToPlane registration, otherwise PointToPoint registration is done instead and strategy from Icp/PointToPlaneLowComplexityStrategy is used. This check is done only when Icp/PointToPlane=true.</extracomment>
            <translation>进行点图图登记所需的扫描的最小结构复杂度( 0.0 = low, 1.0 = high) , 否则则进行点图图登记, 并使用Icp/PointToPlaneLowComplexityStrategy的战略 。 此检查只有在Icp/PointToPlane= true 时才进行 。</translation>
        </message>
        <message>
            <source>Icp/PointToPlaneComplexityCentered</source>
            <extracomment>If false (default), the complexity metric uses the uncentered second-moment matrix (1/N) * sum(n_i * n_i^T), whose smallest eigenvalue directly measures how well the surface normals span R^N. If true, uses centered PCA (cv::PCA covariance) for backwards compatibility -- but the centered metric is known to mis-classify perpendicular-surface scenes as degenerate when normals are consistently viewpoint-flipped (only N distinct directions in N-D collapse to rank N-1 after centering). For true degeneracies (parallel surfaces, e.g. corridors) the two metrics agree because the normal mean is zero. The Icp/PointToPlaneMinComplexity threshold of 0.02 works under either setting.</extracomment>
            <translation>If false (default), the complexity metric uses the uncentered second-moment matrix (1/N) * sum(n_i * n_i^T), whose smallest eigenvalue directly measures how well the surface normals span R^N. 如果真是这样,则使用中央五氯苯甲醚(cv::PCA 共差)来进行反向兼容性,但中心度量法已知,当正常度一直被反射时,会将垂直表面场景误分类为退化(在 N-D 崩溃时,只有N-D 不同方向,在中心后排在N-1 级)。 对于真正的退化(平行表面,例如走廊),两种衡量标准都同意,因为正常平均值是零。 Icp/PointToPlaneMinComplexity值为 0.02 的阈值在两种情况下都起作用。</translation>
        </message>
        <message>
            <source>Icp/PointToPlaneLowComplexityStrategy</source>
            <extracomment>If structural complexity is below Icp/PointToPlaneMinComplexity: set to 0 so that the transform is automatically rejected, set to 1 (default, legacy) to recompute the transform with PointToPoint and limit its correction in axes with most constraints (e.g., for a corridor-like environment, the resulting transform will be limited in y and yaw, x will taken from the guess), set to 2 to recompute the transform with PointToPoint and accept it "as is", set to 3 to keep the PointToPlane transform and apply the same axis-constrained projection as strategy 1.</extracomment>
            <translation>如果结构复杂度低于Icp/PointToPlaneMinComplexity: 设置为 0 , 以便自动拒绝变换, 设置为 1 (默认值, 遗留值) , 以便用 Point 重新計算变换, 并将变换限制在大多数限制( 例如, 对于像走廊的环境, 由此产生的变换将限制在 y 和 yaw 中, x 将从猜测中提取) 的轴中, 设置为 2 , 以用 PointTopoint 重新計算变换, 并接受“ 如 现状 ” , 设置为 3 以保持点Toplane 变换, 并应用相同的轴限制的投影作为战略 1 。</translation>
        </message>
        <message>
            <source>Icp/OutlierRatio</source>
            <extracomment>Outlier ratio. For libpointmatcher (Icp/Strategy=1), sets TrimmedDistOutlierFilter/ratio for convenience when configuration file is not set. For CCCoreLib (Icp/Strategy=2), sets "finalOverlapRatio". For PCL (Icp/Strategy=0), if 0&lt;value&lt;1, installs a RANSAC correspondence rejector with inlier threshold = value * Icp/MaxCorrespondenceDistance. The value should be between 0 and 1.</extracomment>
            <translation>外差比。 对于libpointmatcherIcp/Strategy=1) , 在配置文件未设置时设置TrimmedDistOutlierFilter/ratio方便。 对于 CCCoreLib Icp/Strategy=2) , 设置“ 最终重叠Ratio ” 。 对于 PCL Icp/Strategy=0) , 如果 0 &lt; value &lt; 1 &gt; , 则安装RANSAC对应拒绝器, 其值为 irer 门槛=Icp/MaxCorrespondenceDistance。 值应该在 0 和 1 之间 。</translation>
        </message>
        <message>
            <source>Icp/DebugExportFormat</source>
            <extracomment>Export scans used for ICP in the specified format (a warning on terminal will be shown with the file paths used). Supported formats are "pcd", "ply" or "vtk". If logger level is debug, from and to scans will stamped, so previous files won't be overwritten.</extracomment>
            <translation>导出指定格式中用于ICP的扫描( 在终端上将显示警告, 并使用文件路径) 。 支持的格式是“ pcd ”、“ ply ” 或“ vtk ” 。 如果对帐层进行调试, 则会从上到下加盖, 因此以前的文件不会被覆盖 。</translation>
        </message>
        <message>
            <source>Icp/PMConfig</source>
            <extracomment>Configuration file (*.yaml) used by libpointmatcher. Note that data filters set for libpointmatcher are done after filtering done by rtabmap (i.e., Icp/VoxelSize, Icp/DownsamplingStep), so make sure to disable those in rtabmap if you want to use only those from libpointmatcher. Parameters Icp/Iterations, Icp/Epsilon and Icp/MaxCorrespondenceDistance are also ignored if configuration file is set.</extracomment>
            <translation>libpointmatcher使用的配置文件*.yaml 。 请注意,libpointmatcher的数据过滤器是在 rtabmap (即Icp/VoxelSize、Icp/DownsamplingStep 过滤后完成的, 所以如果您想要只使用libpointmatcher的 rtabmap 中的人, 请确定禁用 rtabmap 中的人 。 参数Icp/Iterations、Icp/Epsilon和Icp/MaxCorrespondenceDistance如果设置了配置文件, 也会被忽略 。</translation>
        </message>
        <message>
            <source>Icp/PMMatcherKnn</source>
            <extracomment>KDTreeMatcher/knn: number of nearest neighbors to consider it the reference. For convenience when configuration file is not set.</extracomment>
            <translation>KDTreeMatcher/knn: 将它视为引用的最近的邻居数量。 为方便起见, 当配置文件未设置时 。</translation>
        </message>
        <message>
            <source>Icp/PMMatcherEpsilon</source>
            <extracomment>KDTreeMatcher/epsilon: approximation to use for the nearest-neighbor search. For convenience when configuration file is not set.</extracomment>
            <translation>KDTreeMatcher/epsilon: 用于最近邻居搜索的近似值。 在配置文件未设置时为方便起见 。</translation>
        </message>
        <message>
            <source>Icp/PMMatcherIntensity</source>
            <extracomment>KDTreeMatcher:  among nearest neighbors, keep only the one with the most similar intensity. This only work with Icp/PMMatcherKnn&gt;1.</extracomment>
            <translation>KDTreeMatcher: 在最近的邻居中, 只保留最相似的强度。 这只使用Icp/PMMatcherKnn&gt; 1 。</translation>
        </message>
        <message>
            <source>Icp/CCSamplingLimit</source>
            <extracomment>Maximum number of points per cloud (they are randomly resampled below this limit otherwise).</extracomment>
            <translation>每幅点云的最大点数。超出上限时随机重采样，将点数降至限制以内。</translation>
        </message>
        <message>
            <source>Icp/CCFilterOutFarthestPoints</source>
            <extracomment>If true, the algorithm will automatically ignore farthest points from the reference, for better convergence.</extracomment>
            <translation>如果确实如此,算法将自动忽略引用中最远的点,以更好地趋同。</translation>
        </message>
        <message>
            <source>Icp/CCMaxFinalRMS</source>
            <extracomment>Maximum final RMS error.</extracomment>
            <translation>最大最后 RMS 错误 。</translation>
        </message>
        <message>
            <source>Stereo/WinWidth</source>
            <extracomment>Window width.</extracomment>
            <translation>窗口宽度 。</translation>
        </message>
        <message>
            <source>Stereo/WinHeight</source>
            <extracomment>Window height.</extracomment>
            <translation>窗户高度。</translation>
        </message>
        <message>
            <source>Stereo/Iterations</source>
            <extracomment>Maximum iterations.</extracomment>
            <translation>最大迭代数 。</translation>
        </message>
        <message>
            <source>Stereo/MaxLevel</source>
            <extracomment>Maximum pyramid level.</extracomment>
            <translation>最高金字塔级</translation>
        </message>
        <message>
            <source>Stereo/MinDisparity</source>
            <extracomment>Minimum disparity.</extracomment>
            <translation>最小差异。</translation>
        </message>
        <message>
            <source>Stereo/MaxDisparity</source>
            <extracomment>Maximum disparity.</extracomment>
            <translation>最大差异。</translation>
        </message>
        <message>
            <source>Stereo/OpticalFlow</source>
            <extracomment>Use optical flow to find stereo correspondences, otherwise a simple block matching approach is used.</extracomment>
            <translation>使用光学流寻找立体对等器,否则就采用简单的区块匹配方法。</translation>
        </message>
        <message>
            <source>Stereo/SSD</source>
            <extracomment>[Stereo/OpticalFlow=false] Use Sum of Squared Differences (SSD) window, otherwise Sum of Absolute Differences (SAD) window is used.</extracomment>
            <translation>Stereo/OpticalFlow=false] 使用平方差(SSD) 窗口的和, 否则则使用绝对差(SAD) 窗口的和 。</translation>
        </message>
        <message>
            <source>Stereo/Eps</source>
            <extracomment>[Stereo/OpticalFlow=true] Epsilon stop criterion.</extracomment>
            <translation>[Stereo/OpticalFlowEpsilon 停止标准 。</translation>
        </message>
        <message>
            <source>Stereo/UseMinEigenVals</source>
            <extracomment>[Stereo/OpticalFlow=true] Use minimum eigen values as an error measure, otherwise L1 distance between patches is used as an error measure.</extracomment>
            <translation>Stereo/OpticalFlow=ret] 使用最小eigen值作为误差量,否则补丁之间的L1距离用作误差量量。</translation>
        </message>
        <message>
            <source>Stereo/MinEigThreshold</source>
            <extracomment>[Stereo/UseMinEigenVals=true] If the minimum eigenvalue of a feature's spatial gradient matrix is less than this threshold, then the feature is filtered out.</extracomment>
            <translation>Stereo/UseMinEigenVals= true] 如果一个特性的空间梯度矩阵的最小电子元值小于此阈值, 则该特性将被过滤出去 。</translation>
        </message>
        <message>
            <source>Stereo/ErrorThreshold</source>
            <extracomment>[Stereo/UseMinEigenVals=false] Filter out features with error greater than this threshold.</extracomment>
            <translation>Stereo/UseMinEigenVals=false] 过滤出错误大于此阈值的特性。</translation>
        </message>
        <message>
            <source>Stereo/Gpu</source>
            <extracomment>[Stereo/OpticalFlow=true] Enable GPU version of the optical flow approach (only available if OpenCV is built with CUDA). Note that Stereo/UseMinEigenVals is not used in the GPU implementation.</extracomment>
            <translation>Stereo/OpticalFlow=ret] 启用光学流法的 GPU 版本( 只有当OpenCV与CUDA一起构建时才能使用) 。 请注意,Stereo/UseMinEigenVals不用于 GPU 执行 。</translation>
        </message>
        <message>
            <source>Stereo/DenseStrategy</source>
            <extracomment>0=cv::StereoBM, 1=cv::StereoSGBM</extracomment>
            <translation>0=cv: 系统型, 1=cv: 系统型SGBM</translation>
        </message>
        <message>
            <source>StereoBM/BlockSize</source>
            <extracomment>See cv::StereoBM</extracomment>
            <translation>见Cv: 模式</translation>
        </message>
        <message>
            <source>StereoBM/MinDisparity</source>
            <extracomment>See cv::StereoBM</extracomment>
            <translation>见Cv: 模式</translation>
        </message>
        <message>
            <source>StereoBM/NumDisparities</source>
            <extracomment>See cv::StereoBM</extracomment>
            <translation>见Cv: 模式</translation>
        </message>
        <message>
            <source>StereoBM/PreFilterSize</source>
            <extracomment>See cv::StereoBM</extracomment>
            <translation>见Cv: 模式</translation>
        </message>
        <message>
            <source>StereoBM/PreFilterCap</source>
            <extracomment>See cv::StereoBM</extracomment>
            <translation>见Cv: 模式</translation>
        </message>
        <message>
            <source>StereoBM/UniquenessRatio</source>
            <extracomment>See cv::StereoBM</extracomment>
            <translation>见Cv: 模式</translation>
        </message>
        <message>
            <source>StereoBM/TextureThreshold</source>
            <extracomment>See cv::StereoBM</extracomment>
            <translation>见Cv: 模式</translation>
        </message>
        <message>
            <source>StereoBM/SpeckleWindowSize</source>
            <extracomment>See cv::StereoBM</extracomment>
            <translation>见Cv: 模式</translation>
        </message>
        <message>
            <source>StereoBM/SpeckleRange</source>
            <extracomment>See cv::StereoBM</extracomment>
            <translation>见Cv: 模式</translation>
        </message>
        <message>
            <source>StereoBM/Disp12MaxDiff</source>
            <extracomment>See cv::StereoBM</extracomment>
            <translation>见Cv: 模式</translation>
        </message>
        <message>
            <source>StereoSGBM/BlockSize</source>
            <extracomment>See cv::StereoSGBM</extracomment>
            <translation>见Cv:StereoSGBM</translation>
        </message>
        <message>
            <source>StereoSGBM/MinDisparity</source>
            <extracomment>See cv::StereoSGBM</extracomment>
            <translation>见Cv:StereoSGBM</translation>
        </message>
        <message>
            <source>StereoSGBM/NumDisparities</source>
            <extracomment>See cv::StereoSGBM</extracomment>
            <translation>见Cv:StereoSGBM</translation>
        </message>
        <message>
            <source>StereoSGBM/PreFilterCap</source>
            <extracomment>See cv::StereoSGBM</extracomment>
            <translation>见Cv:StereoSGBM</translation>
        </message>
        <message>
            <source>StereoSGBM/UniquenessRatio</source>
            <extracomment>See cv::StereoSGBM</extracomment>
            <translation>见Cv:StereoSGBM</translation>
        </message>
        <message>
            <source>StereoSGBM/SpeckleWindowSize</source>
            <extracomment>See cv::StereoSGBM</extracomment>
            <translation>见Cv:StereoSGBM</translation>
        </message>
        <message>
            <source>StereoSGBM/SpeckleRange</source>
            <extracomment>See cv::StereoSGBM</extracomment>
            <translation>见Cv:StereoSGBM</translation>
        </message>
        <message>
            <source>StereoSGBM/Disp12MaxDiff</source>
            <extracomment>See cv::StereoSGBM</extracomment>
            <translation>见Cv:StereoSGBM</translation>
        </message>
        <message>
            <source>StereoSGBM/P1</source>
            <extracomment>See cv::StereoSGBM</extracomment>
            <translation>见Cv:StereoSGBM</translation>
        </message>
        <message>
            <source>StereoSGBM/P2</source>
            <extracomment>See cv::StereoSGBM</extracomment>
            <translation>见Cv:StereoSGBM</translation>
        </message>
        <message>
            <source>StereoSGBM/Mode</source>
            <extracomment>See cv::StereoSGBM</extracomment>
            <translation>见Cv:StereoSGBM</translation>
        </message>
        <message>
            <source>Grid/Sensor</source>
            <extracomment>Create occupancy grid from selected sensor: 0=laser scan, 1=depth image(s) or 2=both laser scan and depth image(s).</extracomment>
            <translation>从选中的传感器创建占用网格: 0=激光扫描, 1=深度图像, 2=激光扫描和深度图像。</translation>
        </message>
        <message>
            <source>Grid/DepthDecimation</source>
            <extracomment>[Grid/DepthDecimation=true] Decimation of the depth image before creating cloud.</extracomment>
            <translation>Grid/DepthDecimation= true] 创建云之前的深度图像淡化 。</translation>
        </message>
        <message>
            <source>Grid/RangeMin</source>
            <extracomment>Minimum range from sensor.</extracomment>
            <translation>传感器的最低范围 。</translation>
        </message>
        <message>
            <source>Grid/RangeMax</source>
            <extracomment>Maximum range from sensor. 0=inf.</extracomment>
            <translation>传感器的最大范围。 0=inf。</translation>
        </message>
        <message>
            <source>Grid/DepthRoiRatios</source>
            <extracomment>[Grid/Sensor&gt;=1] Region of interest ratios [left, right, top, bottom].</extracomment>
            <translation>Grid/Sensor+1] 利率区域[左、右、上、下]。</translation>
        </message>
        <message>
            <source>Grid/FootprintLength</source>
            <extracomment>Footprint length used to filter points over the footprint of the robot.</extracomment>
            <translation>用于过滤机器人足迹上的点的足印长度 。</translation>
        </message>
        <message>
            <source>Grid/FootprintWidth</source>
            <extracomment>Footprint width used to filter points over the footprint of the robot. Footprint length should be set.</extracomment>
            <translation>用于过滤机器人足迹上的点的足印宽度。 应设定足印长度 。</translation>
        </message>
        <message>
            <source>Grid/FootprintHeight</source>
            <extracomment>Footprint height used to filter points over the footprint of the robot. Footprint length and width should be set.</extracomment>
            <translation>用于过滤机器人足迹上的点的足印高度。 应设定足印长度和宽度 。</translation>
        </message>
        <message>
            <source>Grid/ScanDecimation</source>
            <extracomment>[Grid/Sensor=0 or 2] Decimation of the laser scan before creating cloud.</extracomment>
            <translation>Grid/Sensor=0或2] 激光扫描在生成云之前的衰减。</translation>
        </message>
        <message>
            <source>Grid/CellSize</source>
            <extracomment>Resolution of the occupancy grid.</extracomment>
            <translation>解决占用网格问题。</translation>
        </message>
        <message>
            <source>Grid/PreVoxelFiltering</source>
            <extracomment>Input cloud is downsampled by voxel filter (voxel size is "Grid/CellSize") before doing segmentation of obstacles and ground.</extracomment>
            <translation>输入云在对障碍物和地面进行分块之前先用 voxel 过滤器(voxel 尺寸为 "Grid/CellSize" )进行下游取样。</translation>
        </message>
        <message>
            <source>Grid/MapFrameProjection</source>
            <extracomment>Projection in map frame. On a 3D terrain and a fixed local camera transform (the cloud is created relative to ground), you may want to disable this to do the projection in robot frame instead.</extracomment>
            <translation>投影在地图框中。在 3D 地形和固定的本地相机变形( 相对于地面的云被创建) 中, 您可能想要禁用此功能, 而不是在机器人框中投影 。</translation>
        </message>
        <message>
            <source>Grid/NormalsSegmentation</source>
            <extracomment>Segment ground from obstacles using point normals, otherwise a fast passthrough is used.</extracomment>
            <translation>使用点常态障碍物的片段地段,否则使用快速通路。</translation>
        </message>
        <message>
            <source>Grid/MaxObstacleHeight</source>
            <extracomment>Maximum obstacles height (0=disabled).</extracomment>
            <translation>最大障碍身高( 0=残疾)。</translation>
        </message>
        <message>
            <source>Grid/MinGroundHeight</source>
            <extracomment>Minimum ground height (0=disabled).</extracomment>
            <translation>最低地面高度(0=残疾)。</translation>
        </message>
        <message>
            <source>Grid/MaxGroundHeight</source>
            <extracomment>Maximum ground height (0=disabled). Should be set if "Grid/NormalsSegmentation" is false.</extracomment>
            <translation>最大地面高度( 0 =残疾) 。 如果 "Grid/NormalsSegmentation" 是假的, 则应该设置 。</translation>
        </message>
        <message>
            <source>Grid/MaxGroundAngle</source>
            <extracomment>[Grid/NormalsSegmentation=true] Maximum angle (degrees) between point's normal to ground's normal to label it as ground. Points with higher angle difference are considered as obstacles.</extracomment>
            <translation>Grid/NormalsSegmentation=ret] 点的正常度与地面的正常度之间的最大角(度)将其标记为地面。 角度差异较大的点被视为障碍。</translation>
        </message>
        <message>
            <source>Grid/NormalK</source>
            <extracomment>[Grid/NormalsSegmentation=true] K neighbors to compute normals.</extracomment>
            <translation>[Grid/NormalsSegmentationK邻居来计算正常。</translation>
        </message>
        <message>
            <source>Grid/ClusterRadius</source>
            <extracomment>[Grid/NormalsSegmentation=true] Cluster maximum radius.</extracomment>
            <translation>Grid/NormalsSegmentation= true] 群集最大半径。</translation>
        </message>
        <message>
            <source>Grid/MinClusterSize</source>
            <extracomment>[Grid/NormalsSegmentation=true] Minimum cluster size to project the points.</extracomment>
            <translation>Grid/NormalsSegmentation=ret] 最小集大小以预测点 。</translation>
        </message>
        <message>
            <source>Grid/FlatObstacleDetected</source>
            <extracomment>[Grid/NormalsSegmentation=true] Flat obstacles detected.</extracomment>
            <translation>Grid/NormalsSegmentation= true] 检测到平坦的屏障。</translation>
        </message>
        <message>
            <source>Grid/3D</source>
            <extracomment>A 3D occupancy grid is required if you want an OctoMap (3D ray tracing). Set to false if you want only a 2D map, the cloud will be projected on xy plane. A 2D map can be still generated if checked, but it requires more memory and time to generate it. Ignored if laser scan is 2D and "Grid/Sensor" is 0.</extracomment>
            <translation>如果您想要OctoMap(3D 射线跟踪) , 需要一个 3D 占用网格。 如果您只想要 2D 映射, 则设置为假 。 如果选中的话, 2D 映射仍然可以生成, 但需要更多内存和时间来生成它。 如果激光扫描为 2D , "Grid/Sensor" 是 0 , 则忽略它 。</translation>
        </message>
        <message>
            <source>Grid/GroundIsObstacle</source>
            <extracomment>[Grid/3D=true] Ground segmentation (Grid/NormalsSegmentation) is ignored, all points are obstacles. Use this only if you want an OctoMap with ground identified as an obstacle (e.g., with an UAV).</extracomment>
            <translation>[Grid/3D=ret] 地面分割Grid/NormalsSegmentation 被忽略, 所有点都是障碍。 只有当您想要有被确定为障碍的OctoMap(例如, 使用无人驾驶飞行器) 时, 才会使用此点 。</translation>
        </message>
        <message>
            <source>Grid/NoiseFilteringRadius</source>
            <extracomment>Noise filtering radius (0=disabled). Done after segmentation.</extracomment>
            <translation>噪音过滤半径 (0 = 残疾) 。 在分割后完成 。</translation>
        </message>
        <message>
            <source>Grid/NoiseFilteringMinNeighbors</source>
            <extracomment>Noise filtering minimum neighbors.</extracomment>
            <translation>噪声过滤最小的邻居。</translation>
        </message>
        <message>
            <source>Grid/Scan2dUnknownSpaceFilled</source>
            <extracomment>Unknown space filled. Only used with 2D laser scans. Use Grid/RangeMax to set maximum range if laser scan max range is to set.</extracomment>
            <translation>未知空间已填充。 仅用于 2D 激光扫描 。 如果要设定最大范围, 请使用Grid/RangeMax来设定最大范围 。</translation>
        </message>
        <message>
            <source>Grid/RayTracing</source>
            <extracomment>Ray tracing is done for each occupied cell, filling unknown space between the sensor and occupied cells. If Grid/3D=true, RTAB-Map should be built with OctoMap support, otherwise 3D ray tracing is ignored.</extracomment>
            <translation>对每个被占用的单元格进行 Ray 跟踪, 填充传感器和被占用单元格之间的未知空间。 如果Grid/3D=real,RTAB-Map应该使用OctoMap支持来构建, 否则则忽略 3D 射线跟踪 。</translation>
        </message>
        <message>
            <source>GridGlobal/UpdateError</source>
            <extracomment>Graph changed detection error (m). Update map only if poses in new optimized graph have moved more than this value.</extracomment>
            <translation>图表更改了探测错误(m)。 更新地图时, 只有在新优化的图形中显示的移动量超过此值时 。</translation>
        </message>
        <message>
            <source>GridGlobal/FootprintRadius</source>
            <extracomment>Footprint radius (m) used to clear all obstacles under the graph.</extracomment>
            <translation>用于清除图形下所有障碍的足迹半径(m)。</translation>
        </message>
        <message>
            <source>GridGlobal/MinSize</source>
            <extracomment>Minimum map size (m).</extracomment>
            <translation>最低地图大小(米)。</translation>
        </message>
        <message>
            <source>GridGlobal/Eroded</source>
            <extracomment>Erode obstacle cells.</extracomment>
            <translation>破解障碍细胞</translation>
        </message>
        <message>
            <source>GridGlobal/MaxNodes</source>
            <extracomment>Maximum nodes assembled in the map starting from the last node (0=unlimited).</extracomment>
            <translation>地图中的最大节点从最后一个节点( 0 = 无限制) 开始组装 。</translation>
        </message>
        <message>
            <source>GridGlobal/AltitudeDelta</source>
            <extracomment>Assemble only nodes that have the same altitude of +-delta meters of the current pose (0=disabled). This is used to generate 2D occupancy grid based on the current altitude (e.g., multi-floor building).</extracomment>
            <translation>组合的节点只有与当前表面(0=残疾)具有相同高度的+- delta 仪表的节点,用于产生基于当前高度的2D占用网格(如多层楼)。</translation>
        </message>
        <message>
            <source>GridGlobal/OccupancyThr</source>
            <extracomment>Occupancy threshold (value between 0 and 1).</extracomment>
            <translation>占用门槛值(值介于0至1之间)。</translation>
        </message>
        <message>
            <source>GridGlobal/ProbHit</source>
            <extracomment>Probability of a hit (value between 0.5 and 1).</extracomment>
            <translation>击中的可能性(值在0.5到1之间)。</translation>
        </message>
        <message>
            <source>GridGlobal/ProbMiss</source>
            <extracomment>Probability of a miss (value between 0 and 0.5).</extracomment>
            <translation>误差概率(值在0至0.5之间)。</translation>
        </message>
        <message>
            <source>GridGlobal/ProbClampingMin</source>
            <extracomment>Probability clamping minimum (value between 0 and 1).</extracomment>
            <translation>最小概率夹击(0至1之间的数值)。</translation>
        </message>
        <message>
            <source>GridGlobal/ProbClampingMax</source>
            <extracomment>Probability clamping maximum (value between 0 and 1).</extracomment>
            <translation>最大概率夹定( 值介于 0 和 1 之间)</translation>
        </message>
        <message>
            <source>GridGlobal/FloodFillDepth</source>
            <extracomment>Flood fill filter (0=disabled), used to remove empty cells outside the map. The flood fill is done at the specified depth (between 1 and 16) of the OctoMap.</extracomment>
            <translation>填充过滤器( 0=残疾) , 用于移除地图外的空单元格。 填充时在OctoMap的指定深度( 1 至 16) 进行 。</translation>
        </message>
        <message>
            <source>Marker/Strategy</source>
            <extracomment>Marker detection implementation: 0=OpenCV, 1=AprilTag</extracomment>
            <translation>标记检测实施: 0=OpenCV, 1=AprilTag</translation>
        </message>
        <message>
            <source>Marker/Dictionary</source>
            <extracomment>Dictionary to use: DICT_ARUCO_4X4_50=0, DICT_ARUCO_4X4_100=1, DICT_ARUCO_4X4_250=2, DICT_ARUCO_4X4_1000=3, DICT_ARUCO_5X5_50=4, DICT_ARUCO_5X5_100=5, DICT_ARUCO_5X5_250=6, DICT_ARUCO_5X5_1000=7, DICT_ARUCO_6X6_50=8, DICT_ARUCO_6X6_100=9, DICT_ARUCO_6X6_250=10, DICT_ARUCO_6X6_1000=11, DICT_ARUCO_7X7_50=12, DICT_ARUCO_7X7_100=13, DICT_ARUCO_7X7_250=14, DICT_ARUCO_7X7_1000=15, DICT_ARUCO_ORIGINAL = 16, DICT_APRILTAG_16h5=17, DICT_APRILTAG_25h9=18, DICT_APRILTAG_36h10=19, DICT_APRILTAG_36h11=20, DICT_ARUCO_MIP_36H12=21</extracomment>
            <translation>可用的标记字典： DICT_ARUCO_4X4_50=0, DICT_ARUCO_4X4_100=1, DICT_ARUCO_4X4_250=2, DICT_ARUCO_4X4_1000=3, DICT_ARUCO_5X5_50=4, DICT_ARUCO_5X5_100=5, DICT_ARUCO_5X5_250=6, DICT_ARUCO_5X5_1000=7, DICT_ARUCO_6X6_50=8, DICT_ARUCO_6X6_100=9, DICT_ARUCO_6X6_250=10, DICT_ARUCO_6X6_1000=11, DICT_ARUCO_7X7_50=12, DICT_ARUCO_7X7_100=13, DICT_ARUCO_7X7_250=14, DICT_ARUCO_7X7_1000=15, DICT_ARUCO_ORIGINAL = 16, DICT_APRILTAG_16h5=17, DICT_APRILTAG_25h9=18, DICT_APRILTAG_36h10=19, DICT_APRILTAG_36h11=20, DICT_ARUCO_MIP_36H12=21</translation>
        </message>
        <message>
            <source>Marker/Length</source>
            <extracomment>The length (m) of the markers' side. Value &lt;=0 means automatic marker length estimation using the depth image (the camera should look at the marker perpendicularly for initialization). If 0, the length is estimated only on the first marker detected, then re-used for all next detections (i.e., this assumes that markers have all the same length). With &lt;0, the length is estimated once for each unique marker, then re-used for next detections with the same marker ID.</extracomment>
            <translation>标记面的长度( m) 。 值 = = 0 表示使用深度图像进行自动标记长度估计( 相机应直观地查看标记, 以便初始化 ) 。 如果 0 , 则仅在第一个标记上估计了长度, 然后重新用于所有下一次探测( 即假设标记的长度相同 ) 。 如果有 &lt; 0 , 则每个独特的标记的长度都估计一次, 然后用相同的标记ID 重新用于下一次探测 。</translation>
        </message>
        <message>
            <source>Marker/Lengths</source>
            <extracomment>List of markers to detect. Format is the marker's ID followed by its length (in meters), multiple markers are separated by a vertical line ("id1 length|id2 length"). We can also define a range of markers with "id1:id2 length" (id2 included). If empty, all markers of the chosen dictionary can be detected and their length is set/estimated based on Marker/Length. For example, to detect markers 12 and 14 with lengths of 8 and 15 cm respectively, and all markers between 30 and 40 with a length of 10 cm, set "12 0.08|14 0.15|30:40 0.1".</extracomment>
            <translation>要检测的标记列表 。 格式是标记的代号,后面是长度(米),多个标记用垂直线(“id1 长度”===id2长度)分隔。 我们还可以定义“id1:id2 长度”(包括id2)的标记范围。 如果为空,则可以检测到所选字典的所有标记,其长度根据Marker/Length设定/估计。 For example, to detect markers 12 and 14 with lengths of 8 and 15 cm respectively, and all markers between 30 and 40 with a length of 10 cm, set "12 0.08|14 0.15|30:40 0.1".</translation>
        </message>
        <message>
            <source>Marker/MaxDepthError</source>
            <extracomment>Maximum depth error between all corners of a marker when estimating the marker length (when Marker/Length is 0). The smaller it is, the more perpendicular the camera should be toward the marker to initialize the length.</extracomment>
            <translation>在估计标记长度时( 当Marker/Length值为 0), 标记所有角的最大深度错误。 越小, 相机越直向标记, 以初始化标记长度 。</translation>
        </message>
        <message>
            <source>Marker/VarianceLinear</source>
            <extracomment>Linear variance to set on marker detections. If Marker/VarianceOrientationIgnored is enabled and Optimizer/Strategy=2 (GTSAM): it is the variance of the range factor, with 9999 to disable range factor and to do only bearing.</extracomment>
            <translation>在标记检测上设定线性差异。 如果启用Marker/VarianceOrientationIgnored和Optimizer/Strategy=2 GTSAM , 则是范围因子的差异, 9999 将禁用范围因子, 并只进行轴承 。</translation>
        </message>
        <message>
            <source>Marker/VarianceAngular</source>
            <extracomment>Angular variance to set on marker detections. If Marker/VarianceOrientationIgnored is enabled, it is ignored with Optimizer/Strategy=1 (g2o) and it corresponds to bearing variance with Optimizer/Strategy=2 (GTSAM).</extracomment>
            <translation>要设定标记检测的角差。 如果启用Marker/VarianceOrientationIgnored, 它会被Optimizer/Strategy=1 g2o 忽略, 并且它与Optimizer/Strategy=2 GTSAM 相悖 。</translation>
        </message>
        <message>
            <source>Marker/VarianceOrientationIgnored</source>
            <extracomment>When this setting is false, the landmark's orientation is optimized during graph optimization. When this setting is true, only the position of the landmark is optimized. This can be useful when the landmark's orientation estimation is not reliable. Note that for Optimizer/Strategy=1 (g2o), only Marker/VarianceLinear needs be set if we ignore orientation. For Optimizer/Strategy=2 (GTSAM), instead of optimizing the landmark's position directly, a bearing/range factor is used, with Marker/VarianceLinear as the variance of the range factor (with 9999 to optimize the position with only a bearing factor) and Marker/VarianceAngular as the variance of the bearing factor (pitch/yaw).</extracomment>
            <translation>当此设置为假时, 在图形优化时会优化地标方向 。 当这个设置是真实的, 只有地标的位置是优化的 。 如果里程碑的定向估计不可靠,这可能会有用。 请注意,对于Optimizer/Strategy=1 g2o , 如果我们忽略方向, 只设置Marker/VarianceLinear。 对于Optimizer/Strategy= 2 GTSAM, 与其直接优化地标位置, 不如使用一个轴承/范围系数, 以Marker/VarianceLinear为范围系数的差数( 999999 用于仅使用轴承系数优化位置) , 以Marker/VarianceAngular为轴承系数的差数( pitch/yaw)。</translation>
        </message>
        <message>
            <source>Marker/MaxRange</source>
            <extracomment>Maximum range in which markers will be detected. &lt;=0 for unlimited range.</extracomment>
            <translation>检测标记的最大范围 。 @% 0 为无限范围 。</translation>
        </message>
        <message>
            <source>Marker/MinRange</source>
            <extracomment>Miniminum range in which markers will be detected. &lt;=0 for unlimited range.</extracomment>
            <translation>将检测到标记的最小范围 。 @% 0 为无限范围 。</translation>
        </message>
        <message>
            <source>Marker/Priors</source>
            <extracomment>World prior locations of the markers. The map will be transformed in marker's world frame when a tag is detected. Format is the marker's ID followed by its position (angles in rad), multiple markers are separated by vertical line ("id1 x y z roll pitch yaw|id2 x y z roll pitch yaw"). Example:  "1 0 0 1 0 0 0|2 1 0 1 0 0 1.57" (marker 2 is 1 meter forward than marker 1 with 90 deg yaw rotation). The priors are used only if Optimizer/PriorsIgnored is false.</extracomment>
            <translation>World prior locations of the markers. The map will be transformed in marker's world frame when a tag is detected. Format is the marker's ID followed by its position (angles in rad), multiple markers are separated by vertical line ("id1 x y z roll pitch yaw|id2 x y z roll pitch yaw"). Example:  "1 0 0 1 0 0 0|2 1 0 1 0 0 1.57" (marker 2 is 1 meter forward than marker 1 with 90 deg yaw rotation). The priors are used only if Optimizer/PriorsIgnored 是错的。</translation>
        </message>
        <message>
            <source>Marker/PriorsVarianceLinear</source>
            <extracomment>Linear variance to set on marker priors.</extracomment>
            <translation>要设定标记前置的线性差异 。</translation>
        </message>
        <message>
            <source>Marker/PriorsVarianceAngular</source>
            <extracomment>Angular variance to set on marker priors.</extracomment>
            <translation>设定标记前置标记的角变量 。</translation>
        </message>
        <message>
            <source>MarkerAprilTag/NThreads</source>
            <extracomment>How many threads should be used?</extracomment>
            <translation>应该使用多少条线?</translation>
        </message>
        <message>
            <source>MarkerAprilTag/QuadDecimate</source>
            <extracomment>Detection of quads can be done on a lower-resolution image, improving speed at a cost of pose accuracy and a slight decrease in detection rate. Decoding the binary payload is still done at full resolution.</extracomment>
            <translation>检测四分位数的方法可以是低分辨率图像,提高速度,以降低方位精确度和小幅降低探测率。</translation>
        </message>
        <message>
            <source>MarkerAprilTag/QuadSigma</source>
            <extracomment>What Gaussian blur should be applied to the segmented image (used for quad detection?)  Parameter is the standard deviation in pixels.  Very noisy images benefit from non-zero values (e.g. 0.8).</extracomment>
            <translation>分割图像用于检测四边形前的高斯模糊强度。参数为标准差，单位为像素。对噪声较大的图像，设为非零值会有所帮助，例如 0.8。</translation>
        </message>
        <message>
            <source>MarkerAprilTag/RefineEdges</source>
            <extracomment>When true, the edges of the each quad are adjusted to "snap to" strong gradients nearby. This is useful when decimation is employed, as it can increase the quality of the initial quad estimate substantially. Generally recommended to be on (true). Very computationally inexpensive. Option is ignored if MarkerAprilTag/QuadDecimate = 1.</extracomment>
            <translation>启用时，四边形边缘会对齐到邻近的强梯度。使用降采样时，此选项可明显改善初始四边形估计。通常建议开启，计算开销较低。MarkerAprilTag/QuadDecimate = 1 时忽略此选项。</translation>
        </message>
        <message>
            <source>MarkerAprilTag/DecodeSharpening</source>
            <extracomment>How much sharpening should be done to decoded images? This can help decode small tags but may or may not help in odd lighting conditions or low light conditions.</extracomment>
            <translation>解码图像需要做多少磨损? 这可以帮助解码小标签,但对于奇特的照明条件或低光条件也许有用,也可能没有帮助。</translation>
        </message>
        <message>
            <source>MarkerAprilTag/Debug</source>
            <extracomment>When true, write a variety of debugging images to the working directory where the app started (not Rtabmap/WorkingDirectory) at various stages through the detection process. (Somewhat slow).</extracomment>
            <translation>当真时, 将各种调试图像写入应用程序在检测过程的不同阶段启动( 不是Rtabmap/WorkingDirectory 的工作目录 。 (有些慢) 。</translation>
        </message>
        <message>
            <source>MarkerAprilTag/Upright</source>
            <extracomment>Which way is up for AprilTag dictionaries (Marker/Dictionary=17-20), as it defines the orientation of the marker frame (x right, y up, z out of the marker). The two conventions differ by 180 deg around the marker's normal: 0=OpenCV (tags generated by OpenCV, e.g., cv::aruco::generateImageMarker()), 1=Official AprilTag (tags from https://github.com/AprilRobotics/apriltag-imgs). Same for both Marker/Strategy values. Ignored for ArUco dictionaries.</extracomment>
            <translation>哪条路是上 AprilTag 字典Marker/Dictionary= 17-20),因为它定义了标记框架的方向(x right, y up, z out of the marg ) 。两个公约在标记的正常位置上相差180 度: 0=OpenCV (由下列因素生成的牌子) OpenCV,例如, cv::aruco::generateImaage Marker(), 1=官方 AprilTag (从 https://github.com/AprilRobotics/apriltag-imgs). 两者都一样 Marker/Strategy 值。 ArUco 字典</translation>
        </message>
        <message>
            <source>MarkerAprilTag/OpenCVPnP</source>
            <extracomment>Estimate the pose of the tags with OpenCV's solvePnP() (like Marker/Strategy=0) instead of the AprilTag library's pose estimation. Unlike the AprilTag library, it uses the distortion coefficients of the camera model (useful if the images are not rectified), and it gives fewer wrong orientations on small or noisy tags.</extracomment>
            <translation>使用OpenCV的 subjectPnP () 来估计标记的外观( 如Marker/Strategy= 0) , 而不是AprilTag库的外观估计。 与AprilTag库不同, 它使用相机模型的扭曲系数( 如果图像没有被校正, 有用) , 而且它给小标签或吵闹标签的错误方向更少 。</translation>
        </message>
        <message>
            <source>MarkerOpenCV/CornerRefinementMethod</source>
            <extracomment>Corner refinement method for OpenCV strategy (0: None, 1: Subpixel, 2:contour, 3: AprilTag2). Subpixel gives accurate orientations at longer range than the others, and AprilTag2 is a lot slower. For OpenCV &lt;3.3.0, this is "doCornerRefinement" parameter: set 0 for false and 1 for true.</extracomment>
            <translation>OpenCV战略的角精炼方法 (0: 无, 1 : 子像素, 2 : 连续, 3 : AprilTag2) 。 子像素给出的精确方向比其他的要长, 而 AprilTag2 则要慢得多 。 对于OpenCV&lt; 3. 3. 0. , 这是“ doCornerRefinement” 参数 : 设置为0 假的, 设置为 1 真实的 。</translation>
        </message>
        <message>
            <source>ImuFilter/MadgwickGain</source>
            <extracomment>Gain of the filter. Higher values lead to faster convergence but more noise. Lower values lead to slower convergence but smoother signal, belongs in [0, 1].</extracomment>
            <translation>获取过滤器。 高值会导致更快的趋同, 但噪音更多 。 低值会导致较慢的趋同, 但信号更平滑, 属于 [ 0, 1] 。</translation>
        </message>
        <message>
            <source>ImuFilter/MadgwickZeta</source>
            <extracomment>Gyro drift gain (approx. rad/s), belongs in [-1, 1].</extracomment>
            <translation>陀螺漂移收益(约0.rad/s),属于[-1,1]。</translation>
        </message>
        <message>
            <source>ImuFilter/ComplementaryGainAcc</source>
            <extracomment>Gain parameter for the complementary filter, belongs in [0, 1].</extracomment>
            <translation>补充过滤器的增益参数,属于 [0, 1] 。</translation>
        </message>
        <message>
            <source>ImuFilter/ComplementaryBiasAlpha</source>
            <extracomment>Bias estimation gain parameter, belongs in [0, 1].</extracomment>
            <translation>Bias 估计增益参数,属于 [0, 1] 。</translation>
        </message>
        <message>
            <source>ImuFilter/ComplementaryDoBiasEstimation</source>
            <extracomment>Parameter whether to do bias estimation or not.</extracomment>
            <translation>是否进行偏差估计的参数 。</translation>
        </message>
        <message>
            <source>ImuFilter/ComplementaryDoAdpativeGain</source>
            <extracomment>Parameter whether to do adaptive gain or not.</extracomment>
            <translation>参数 是否做适应性收益。</translation>
        </message>
        <message>
            <source>RGBD/LinearUpdate</source>
            <extracomment>Minimum linear displacement (m) to update the map. Rehearsal is done prior to this, so weights are still updated. To update the map when not moving, both RGBD/LinearUpdate and RGBD/AngularUpdate should be set to 0.</extracomment>
            <translation>更新地图所需的最小线位移（米）。此检查在节点合并之后进行，因此仍会更新权重。若要在静止时更新地图，请将 RGBD/LinearUpdate 和 RGBD/AngularUpdate 均设为 0。</translation>
        </message>
        <message>
            <source>RGBD/AngularUpdate</source>
            <extracomment>Minimum angular displacement (rad) to update the map. Rehearsal is done prior to this, so weights are still updated. To update the map when not moving, both RGBD/LinearUpdate and RGBD/AngularUpdate should be set to 0.</extracomment>
            <translation>更新地图所需的最小角位移（弧度）。此检查在节点合并之后进行，因此仍会更新权重。若要在静止时更新地图，请将 RGBD/LinearUpdate 和 RGBD/AngularUpdate 均设为 0。</translation>
        </message>
    </context>
    <context>
        <name>StatisticNames</name>
        <message>
            <source>Id</source>
            <translation>ID</translation>
        </message>
        <message>
            <source>RejectedHypothesis</source>
            <translation>被拒绝的假设</translation>
        </message>
        <message>
            <source>Localization_delayed</source>
            <translation>定位延迟</translation>
        </message>
        <message>
            <source>Accepted_hypothesis_id</source>
            <translation>已接受的假设 ID</translation>
        </message>
        <message>
            <source>Suppressed_hypothesis_id</source>
            <translation>假设</translation>
        </message>
        <message>
            <source>Highest_hypothesis_id</source>
            <translation>最高得分假设 ID</translation>
        </message>
        <message>
            <source>Highest_hypothesis_value</source>
            <translation>最高假设得分</translation>
        </message>
        <message>
            <source>Vp_hypothesis</source>
            <translation>Vp 假设</translation>
        </message>
        <message>
            <source>Reactivate_id</source>
            <translation>重新激活的节点 ID</translation>
        </message>
        <message>
            <source>Hypothesis_ratio</source>
            <translation>假设比率</translation>
        </message>
        <message>
            <source>Hypothesis_reactivated</source>
            <translation>恢复了假设</translation>
        </message>
        <message>
            <source>Map_id</source>
            <translation>地图ID</translation>
        </message>
        <message>
            <source>Visual_words</source>
            <translation>视觉词数</translation>
        </message>
        <message>
            <source>Visual_inliers</source>
            <translation>视觉内点数</translation>
        </message>
        <message>
            <source>Visual_inliers_ratio</source>
            <translation>视觉内点占比</translation>
        </message>
        <message>
            <source>Visual_matches</source>
            <translation>视觉匹配数</translation>
        </message>
        <message>
            <source>Visual_variance</source>
            <translation>视觉差异</translation>
        </message>
        <message>
            <source>Distance_since_last_loc</source>
            <translation>距上次定位的距离</translation>
        </message>
        <message>
            <source>Last_id</source>
            <translation>最后一个ID</translation>
        </message>
        <message>
            <source>Optimization_max_error</source>
            <translation>优化最大错误</translation>
        </message>
        <message>
            <source>Optimization_max_error_ratio</source>
            <translation>优化最大错误比率</translation>
        </message>
        <message>
            <source>Optimization_max_ang_error</source>
            <translation>优化最大 Ang 错误</translation>
        </message>
        <message>
            <source>Optimization_max_ang_error_ratio</source>
            <translation>优化最大 Ang 错误率</translation>
        </message>
        <message>
            <source>Optimization_error</source>
            <translation>优化错误</translation>
        </message>
        <message>
            <source>Optimization_iterations</source>
            <translation>优化迭代</translation>
        </message>
        <message>
            <source>Optimization_max_error_from_id</source>
            <translation>从 id 优化最大错误</translation>
        </message>
        <message>
            <source>Optimization_max_error_to_id</source>
            <translation>优化最大错误到id</translation>
        </message>
        <message>
            <source>Optimization_max_ang_error_from_id</source>
            <translation>从 id 优化最大 Ang 错误</translation>
        </message>
        <message>
            <source>Optimization_max_ang_error_to_id</source>
            <translation>优化最大 Ang 错误到id</translation>
        </message>
        <message>
            <source>Optimization_max_error_removed_from_id</source>
            <translation>从 ID 中删除最大错误优化</translation>
        </message>
        <message>
            <source>Optimization_max_error_removed_to_id</source>
            <translation>优化最大错误已删除到id</translation>
        </message>
        <message>
            <source>Optimization_max_error_removed_count</source>
            <translation>优化最大错误已删除计数</translation>
        </message>
        <message>
            <source>Linear_variance</source>
            <translation>线性差异</translation>
        </message>
        <message>
            <source>Angular_variance</source>
            <translation>角变化</translation>
        </message>
        <message>
            <source>Landmark_detected</source>
            <translation>探测到的地标</translation>
        </message>
        <message>
            <source>Landmark_detected_node_ref</source>
            <translation>检测到的陆界标记节点</translation>
        </message>
        <message>
            <source>Landmark_normal_rejected</source>
            <translation>兰马克正常状态被拒绝</translation>
        </message>
        <message>
            <source>Landmark_normal_error</source>
            <translation>标记普通错误</translation>
        </message>
        <message>
            <source>Visual_inliers_mean_dist</source>
            <translation>视觉内线指开关</translation>
        </message>
        <message>
            <source>Visual_inliers_distribution</source>
            <translation>视觉内线分布</translation>
        </message>
        <message>
            <source>Proximity_links_cleared</source>
            <translation>清除近似链接</translation>
        </message>
        <message>
            <source>Odom_correction_norm</source>
            <translation>里程计校正量的模长</translation>
        </message>
        <message>
            <source>Odom_correction_angle</source>
            <translation>里程计校正角</translation>
        </message>
        <message>
            <source>Odom_correction_x</source>
            <translation>里程计 X 轴校正量</translation>
        </message>
        <message>
            <source>Odom_correction_y</source>
            <translation>里程计 Y 轴校正量</translation>
        </message>
        <message>
            <source>Odom_correction_z</source>
            <translation>里程计 Z 轴校正量</translation>
        </message>
        <message>
            <source>Odom_correction_roll</source>
            <translation>里程计横滚校正量</translation>
        </message>
        <message>
            <source>Odom_correction_pitch</source>
            <translation>里程计俯仰校正量</translation>
        </message>
        <message>
            <source>Odom_correction_yaw</source>
            <translation>里程计偏航校正量</translation>
        </message>
        <message>
            <source>MapToOdom_norm</source>
            <translation>映射到奥多姆规范</translation>
        </message>
        <message>
            <source>MapToOdom_angle</source>
            <translation>映射到 Odom 角度</translation>
        </message>
        <message>
            <source>MapToOdom_x</source>
            <translation>地图到 Odom x</translation>
        </message>
        <message>
            <source>MapToOdom_y</source>
            <translation>地图到奥多姆 y</translation>
        </message>
        <message>
            <source>MapToOdom_z</source>
            <translation>地图为 Odom z</translation>
        </message>
        <message>
            <source>MapToOdom_roll</source>
            <translation>地图到奥多姆滚动</translation>
        </message>
        <message>
            <source>MapToOdom_pitch</source>
            <translation>映射到奥多姆投球</translation>
        </message>
        <message>
            <source>MapToOdom_yaw</source>
            <translation>地图为 Odom Yaw</translation>
        </message>
        <message>
            <source>MapToBase_x</source>
            <translation>地图到 Base x</translation>
        </message>
        <message>
            <source>MapToBase_y</source>
            <translation>地图基础 Y</translation>
        </message>
        <message>
            <source>MapToBase_z</source>
            <translation>地图到 Base z</translation>
        </message>
        <message>
            <source>MapToBase_roll</source>
            <translation>地图到底盘</translation>
        </message>
        <message>
            <source>MapToBase_pitch</source>
            <translation>地图到 Base 阵列</translation>
        </message>
        <message>
            <source>MapToBase_yaw</source>
            <translation>映射到基准 Yaw</translation>
        </message>
        <message>
            <source>MapToBase_lin_std</source>
            <translation>地图到 Base Lin Std</translation>
        </message>
        <message>
            <source>MapToBase_lin_var</source>
            <translation>地图到 Base Lin var</translation>
        </message>
        <message>
            <source>Time_detections</source>
            <translation>时间探测</translation>
        </message>
        <message>
            <source>Space_last_detection_id</source>
            <translation>空间最后一次检测id</translation>
        </message>
        <message>
            <source>Space_paths</source>
            <translation>空间路径</translation>
        </message>
        <message>
            <source>Space_visual_paths_checked</source>
            <translation>检查了空间视觉路径</translation>
        </message>
        <message>
            <source>Space_scan_paths_checked</source>
            <translation>已检查空间扫描路径</translation>
        </message>
        <message>
            <source>Space_detections_added_visually</source>
            <translation>增加空间探测目视</translation>
        </message>
        <message>
            <source>Space_detections_added_icp_multi</source>
            <translation>增加空间探测 icp 多功能</translation>
        </message>
        <message>
            <source>Space_detections_added_icp_global</source>
            <translation>增加空间探测全球象牙</translation>
        </message>
        <message>
            <source>Accepted</source>
            <translation>已接受</translation>
        </message>
        <message>
            <source>Inliers</source>
            <translation>内点</translation>
        </message>
        <message>
            <source>ICP_inliers_ratio</source>
            <translation>ICP 内点占比</translation>
        </message>
        <message>
            <source>ICP_rotation</source>
            <translation>ICP 旋转量</translation>
        </message>
        <message>
            <source>ICP_translation</source>
            <translation>ICP翻译</translation>
        </message>
        <message>
            <source>ICP_complexity</source>
            <translation>ICP复杂程度</translation>
        </message>
        <message>
            <source>Variance</source>
            <translation>差额</translation>
        </message>
        <message>
            <source>Pts</source>
            <translation>点数</translation>
        </message>
        <message>
            <source>Working_memory_size</source>
            <translation>工作内存大小</translation>
        </message>
        <message>
            <source>Working_memory_inter_size</source>
            <translation>工作内存之间大小</translation>
        </message>
        <message>
            <source>Short_time_memory_size</source>
            <translation>短时间内存大小</translation>
        </message>
        <message>
            <source>Short_time_memory_inter_size</source>
            <translation>短时间内存间距大小</translation>
        </message>
        <message>
            <source>Database_memory_used</source>
            <translation>使用的数据库内存</translation>
        </message>
        <message>
            <source>Signatures_removed</source>
            <translation>已删除签名</translation>
        </message>
        <message>
            <source>Immunized_globally</source>
            <translation>全球免疫</translation>
        </message>
        <message>
            <source>Immunized_locally</source>
            <translation>当地免疫</translation>
        </message>
        <message>
            <source>Immunized_locally_max</source>
            <translation>本地最大免疫量</translation>
        </message>
        <message>
            <source>Signatures_retrieved</source>
            <translation>签名已恢复</translation>
        </message>
        <message>
            <source>Images_buffered</source>
            <translation>缓冲图像</translation>
        </message>
        <message>
            <source>Rehearsal_sim</source>
            <translation>排练模拟</translation>
        </message>
        <message>
            <source>Rehearsal_id</source>
            <translation>排练代号</translation>
        </message>
        <message>
            <source>Rehearsal_merged</source>
            <translation>排练合并</translation>
        </message>
        <message>
            <source>Local_graph_size</source>
            <translation>本地图形大小</translation>
        </message>
        <message>
            <source>Odom_cache_poses</source>
            <translation>Odom 缓存配置</translation>
        </message>
        <message>
            <source>Odom_cache_links</source>
            <translation>里程计缓存中的约束</translation>
        </message>
        <message>
            <source>Small_movement</source>
            <translation>小规模运动</translation>
        </message>
        <message>
            <source>Fast_movement</source>
            <translation>快速移动</translation>
        </message>
        <message>
            <source>New_landmark</source>
            <translation>新建里程碑</translation>
        </message>
        <message>
            <source>Odometry_variance_ang</source>
            <translation>不对称变化 Ag</translation>
        </message>
        <message>
            <source>Odometry_variance_lin</source>
            <translation>偏差度变化 lin</translation>
        </message>
        <message>
            <source>Distance_travelled</source>
            <translation>旅行距离</translation>
        </message>
        <message>
            <source>RAM_usage</source>
            <translation>记录和档案管理的使用</translation>
        </message>
        <message>
            <source>RAM_estimated</source>
            <translation>内存估计值</translation>
        </message>
        <message>
            <source>Triangulated_points</source>
            <translation>三角点</translation>
        </message>
        <message>
            <source>Closest_node_distance</source>
            <translation>最接近节点距离</translation>
        </message>
        <message>
            <source>Closest_node_angle</source>
            <translation>最接近节点角度</translation>
        </message>
        <message>
            <source>Memory_update</source>
            <translation>内存更新</translation>
        </message>
        <message>
            <source>Neighbor_link_refining</source>
            <translation>细化相邻节点约束</translation>
        </message>
        <message>
            <source>Proximity_by_time</source>
            <translation>时间接近</translation>
        </message>
        <message>
            <source>Proximity_by_space_search</source>
            <translation>空间搜索接近</translation>
        </message>
        <message>
            <source>Proximity_by_space_visual</source>
            <translation>空间视觉近似</translation>
        </message>
        <message>
            <source>Proximity_by_space</source>
            <translation>空间接近</translation>
        </message>
        <message>
            <source>Cleaning_neighbors</source>
            <translation>清洁邻居</translation>
        </message>
        <message>
            <source>Reactivation</source>
            <translation>重新激活</translation>
        </message>
        <message>
            <source>Add_loop_closure_link</source>
            <translation>添加回环链接</translation>
        </message>
        <message>
            <source>Map_optimization</source>
            <translation>地图优化</translation>
        </message>
        <message>
            <source>Likelihood_computation</source>
            <translation>可能性计算</translation>
        </message>
        <message>
            <source>Posterior_computation</source>
            <translation>计算后验概率</translation>
        </message>
        <message>
            <source>Hypotheses_creation</source>
            <translation>假设创建</translation>
        </message>
        <message>
            <source>Hypotheses_validation</source>
            <translation>假设的验证</translation>
        </message>
        <message>
            <source>Statistics_creation</source>
            <translation>创建统计数据</translation>
        </message>
        <message>
            <source>Memory_cleanup</source>
            <translation>内存清理</translation>
        </message>
        <message>
            <source>Total</source>
            <translation>共计</translation>
        </message>
        <message>
            <source>Forgetting</source>
            <translation>忘记</translation>
        </message>
        <message>
            <source>Joining_trash</source>
            <translation>加入废件夹</translation>
        </message>
        <message>
            <source>Emptying_trash</source>
            <translation>正在清除垃圾</translation>
        </message>
        <message>
            <source>Finalizing_statistics</source>
            <translation>最后确定统计数据</translation>
        </message>
        <message>
            <source>RAM_estimation</source>
            <translation>内存估计</translation>
        </message>
        <message>
            <source>Pre_update</source>
            <translation>预先更新</translation>
        </message>
        <message>
            <source>Signature_creation</source>
            <translation>签名创建</translation>
        </message>
        <message>
            <source>Rehearsal</source>
            <translation>节点合并</translation>
        </message>
        <message>
            <source>Keypoints_detection</source>
            <translation>关键点探测</translation>
        </message>
        <message>
            <source>Subpixel</source>
            <translation>亚像素</translation>
        </message>
        <message>
            <source>Stereo_correspondences</source>
            <translation>立体声通信</translation>
        </message>
        <message>
            <source>Descriptors_extraction</source>
            <translation>描述符提取</translation>
        </message>
        <message>
            <source>Descriptors_quantization</source>
            <translation>描述符量化</translation>
        </message>
        <message>
            <source>Rectification</source>
            <translation>校正</translation>
        </message>
        <message>
            <source>Keypoints_3D</source>
            <translation>关键点 3D</translation>
        </message>
        <message>
            <source>Keypoints_3D_motion</source>
            <translation>关键点 3D 动作</translation>
        </message>
        <message>
            <source>Joining_dictionary_update</source>
            <translation>正在加入字典更新</translation>
        </message>
        <message>
            <source>Add_new_words</source>
            <translation>添加新单词</translation>
        </message>
        <message>
            <source>Compressing_data</source>
            <translation>压缩数据</translation>
        </message>
        <message>
            <source>Post_decimation</source>
            <translation>屠杀后</translation>
        </message>
        <message>
            <source>Scan_filtering</source>
            <translation>扫描过滤</translation>
        </message>
        <message>
            <source>Occupancy_grid</source>
            <translation>占用网格</translation>
        </message>
        <message>
            <source>Markers_detection</source>
            <translation>标记检测</translation>
        </message>
        <message>
            <source>Dictionary_size</source>
            <translation>字典大小</translation>
        </message>
        <message>
            <source>Current_frame</source>
            <translation>当前框架</translation>
        </message>
        <message>
            <source>Indexed_words</source>
            <translation>索引单词</translation>
        </message>
        <message>
            <source>Index_memory_usage</source>
            <translation>索引内存使用率</translation>
        </message>
        <message>
            <source>Translational_rmse</source>
            <translation>平移均方根误差</translation>
        </message>
        <message>
            <source>Translational_mean</source>
            <translation>翻译平均值</translation>
        </message>
        <message>
            <source>Translational_median</source>
            <translation>翻译中位数</translation>
        </message>
        <message>
            <source>Translational_std</source>
            <translation>翻译标准</translation>
        </message>
        <message>
            <source>Translational_min</source>
            <translation>翻译分钟</translation>
        </message>
        <message>
            <source>Translational_max</source>
            <translation>翻译最多</translation>
        </message>
        <message>
            <source>Rotational_rmse</source>
            <translation>旋转均方根误差</translation>
        </message>
        <message>
            <source>Rotational_mean</source>
            <translation>旋转平均误差</translation>
        </message>
        <message>
            <source>Rotational_median</source>
            <translation>旋转中位数</translation>
        </message>
        <message>
            <source>Rotational_std</source>
            <translation>旋转误差标准差</translation>
        </message>
        <message>
            <source>Rotational_min</source>
            <translation>旋转误差最小值</translation>
        </message>
        <message>
            <source>Rotational_max</source>
            <translation>旋转误差最大值</translation>
        </message>
        <message>
            <source>Localization_linear_error</source>
            <translation>定位线性错误</translation>
        </message>
        <message>
            <source>Localization_angular_error</source>
            <translation>定位角错误</translation>
        </message>
    </context>
    <context>
        <name>StatisticGroups</name>
        <message>
            <source>Global</source>
            <translation>全球</translation>
        </message>
        <message>
            <source>Loop</source>
            <translation>回环</translation>
        </message>
        <message>
            <source>Proximity</source>
            <translation>近似数</translation>
        </message>
        <message>
            <source>NeighborLinkRefining</source>
            <translation>改进邻居链接</translation>
        </message>
        <message>
            <source>Memory</source>
            <translation>内存</translation>
        </message>
        <message>
            <source>Timing</source>
            <translation>计时</translation>
        </message>
        <message>
            <source>TimingMem</source>
            <translation>内存计时</translation>
        </message>
        <message>
            <source>Keypoint</source>
            <translation>特征点</translation>
        </message>
        <message>
            <source>Gt</source>
            <translation>真值</translation>
        </message>
    </context>
    <context>
        <name>QPlatformTheme</name>
        <message>
            <source>&amp;OK</source>
            <translation>确定(&amp;O)</translation>
        </message>
        <message>
            <source>&amp;Cancel</source>
            <translation>取消(&amp;C)</translation>
        </message>
        <message>
            <source>&amp;Close</source>
            <translation>关闭(&amp;C)</translation>
        </message>
        <message>
            <source>&amp;Save</source>
            <translation>保存(&amp;S)</translation>
        </message>
        <message>
            <source>&amp;Open</source>
            <translation>打开(&amp;O)</translation>
        </message>
        <message>
            <source>&amp;Yes</source>
            <translation>是(&amp;Y)</translation>
        </message>
        <message>
            <source>&amp;No</source>
            <translation>否(&amp;N)</translation>
        </message>
        <message>
            <source>&amp;Apply</source>
            <translation>应用(&amp;A)</translation>
        </message>
        <message>
            <source>&amp;Retry</source>
            <translation>重试(&amp;R)</translation>
        </message>
        <message>
            <source>&amp;Ignore</source>
            <translation>忽略(&amp;I)</translation>
        </message>
        <message>
            <source>&amp;Abort</source>
            <translation>中止(&amp;A)</translation>
        </message>
        <message>
            <source>OK</source>
            <translation>确定</translation>
        </message>
        <message>
            <source>Cancel</source>
            <translation>取消</translation>
        </message>
        <message>
            <source>Close</source>
            <translation>关闭</translation>
        </message>
        <message>
            <source>Save</source>
            <translation>保存</translation>
        </message>
        <message>
            <source>Open</source>
            <translation>打开</translation>
        </message>
        <message>
            <source>Yes</source>
            <translation>是</translation>
        </message>
        <message>
            <source>No</source>
            <translation>否</translation>
        </message>
        <message>
            <source>Apply</source>
            <translation>应用</translation>
        </message>
        <message>
            <source>Retry</source>
            <translation>重试</translation>
        </message>
        <message>
            <source>Ignore</source>
            <translation>忽略</translation>
        </message>
        <message>
            <source>Abort</source>
            <translation>中止</translation>
        </message>
        <message>
            <source>Reset</source>
            <translation>重置</translation>
        </message>
        <message>
            <source>Restore Defaults</source>
            <translation>恢复默认设置</translation>
        </message>
        <message>
            <source>Yes to &amp;All</source>
            <translation>全部选是(&amp;A)</translation>
        </message>
        <message>
            <source>N&amp;o to All</source>
            <translation>全部选否(&amp;O)</translation>
        </message>
        <message>
            <source>Discard</source>
            <translation>放弃</translation>
        </message>
        <message>
            <source>&amp;Discard</source>
            <translation>放弃(&amp;D)</translation>
        </message>
        <message>
            <source>Save All</source>
            <translation>全部保存</translation>
        </message>
        <message>
            <source>Help</source>
            <translation>帮助</translation>
        </message>
        <message>
            <source>&amp;Help</source>
            <translation>帮助(&amp;H)</translation>
        </message>
    </context>
    <context>
        <name>QDialogButtonBox</name>
        <message>
            <source>&amp;OK</source>
            <translation>确定(&amp;O)</translation>
        </message>
        <message>
            <source>&amp;Cancel</source>
            <translation>取消(&amp;C)</translation>
        </message>
        <message>
            <source>&amp;Close</source>
            <translation>关闭(&amp;C)</translation>
        </message>
        <message>
            <source>&amp;Save</source>
            <translation>保存(&amp;S)</translation>
        </message>
        <message>
            <source>&amp;Open</source>
            <translation>打开(&amp;O)</translation>
        </message>
        <message>
            <source>&amp;Yes</source>
            <translation>是(&amp;Y)</translation>
        </message>
        <message>
            <source>&amp;No</source>
            <translation>否(&amp;N)</translation>
        </message>
        <message>
            <source>&amp;Apply</source>
            <translation>应用(&amp;A)</translation>
        </message>
        <message>
            <source>&amp;Retry</source>
            <translation>重试(&amp;R)</translation>
        </message>
        <message>
            <source>&amp;Ignore</source>
            <translation>忽略(&amp;I)</translation>
        </message>
        <message>
            <source>&amp;Abort</source>
            <translation>中止(&amp;A)</translation>
        </message>
        <message>
            <source>OK</source>
            <translation>确定</translation>
        </message>
        <message>
            <source>Cancel</source>
            <translation>取消</translation>
        </message>
        <message>
            <source>Close</source>
            <translation>关闭</translation>
        </message>
        <message>
            <source>Save</source>
            <translation>保存</translation>
        </message>
        <message>
            <source>Open</source>
            <translation>打开</translation>
        </message>
        <message>
            <source>Yes</source>
            <translation>是</translation>
        </message>
        <message>
            <source>No</source>
            <translation>否</translation>
        </message>
        <message>
            <source>Apply</source>
            <translation>应用</translation>
        </message>
        <message>
            <source>Retry</source>
            <translation>重试</translation>
        </message>
        <message>
            <source>Ignore</source>
            <translation>忽略</translation>
        </message>
        <message>
            <source>Abort</source>
            <translation>中止</translation>
        </message>
        <message>
            <source>Reset</source>
            <translation>重置</translation>
        </message>
        <message>
            <source>Restore Defaults</source>
            <translation>恢复默认设置</translation>
        </message>
        <message>
            <source>Yes to &amp;All</source>
            <translation>全部选是(&amp;A)</translation>
        </message>
        <message>
            <source>N&amp;o to All</source>
            <translation>全部选否(&amp;O)</translation>
        </message>
        <message>
            <source>Discard</source>
            <translation>放弃</translation>
        </message>
        <message>
            <source>&amp;Discard</source>
            <translation>放弃(&amp;D)</translation>
        </message>
        <message>
            <source>Save All</source>
            <translation>全部保存</translation>
        </message>
        <message>
            <source>Help</source>
            <translation>帮助</translation>
        </message>
        <message>
            <source>&amp;Help</source>
            <translation>帮助(&amp;H)</translation>
        </message>
    </context>
    <context>
        <name>QFileDialog</name>
        <message>
            <source>Look in:</source>
            <translation>查找范围：</translation>
        </message>
        <message>
            <source>File &amp;name:</source>
            <translation>文件名(&amp;N)：</translation>
        </message>
        <message>
            <source>File name:</source>
            <translation>文件名：</translation>
        </message>
        <message>
            <source>Files of &amp;type:</source>
            <translation>文件类型(&amp;T)：</translation>
        </message>
        <message>
            <source>Files of type:</source>
            <translation>文件类型：</translation>
        </message>
        <message>
            <source>Open</source>
            <translation>打开</translation>
        </message>
        <message>
            <source>Save As</source>
            <translation>另存为</translation>
        </message>
        <message>
            <source>Find Directory</source>
            <translation>选择目录</translation>
        </message>
        <message>
            <source>&amp;Choose</source>
            <translation>选择(&amp;C)</translation>
        </message>
        <message>
            <source>Choose</source>
            <translation>选择</translation>
        </message>
        <message>
            <source>&amp;Open</source>
            <translation>打开(&amp;O)</translation>
        </message>
        <message>
            <source>&amp;Save</source>
            <translation>保存(&amp;S)</translation>
        </message>
        <message>
            <source>&amp;Cancel</source>
            <translation>取消(&amp;C)</translation>
        </message>
        <message>
            <source>Cancel</source>
            <translation>取消</translation>
        </message>
        <message>
            <source>Parent Directory</source>
            <translation>上一级目录</translation>
        </message>
        <message>
            <source>Back</source>
            <translation>后退</translation>
        </message>
        <message>
            <source>Forward</source>
            <translation>前进</translation>
        </message>
        <message>
            <source>New Folder</source>
            <translation>新建文件夹</translation>
        </message>
        <message>
            <source>&amp;New Folder</source>
            <translation>新建文件夹(&amp;N)</translation>
        </message>
        <message>
            <source>List View</source>
            <translation>列表视图</translation>
        </message>
        <message>
            <source>Detail View</source>
            <translation>详细信息视图</translation>
        </message>
        <message>
            <source>All Files (*)</source>
            <translation>所有文件 (*)</translation>
        </message>
        <message>
            <source>All Files (*.*)</source>
            <translation>所有文件 (*.*)</translation>
        </message>
        <message>
            <source>Show </source>
            <translation>显示 </translation>
        </message>
        <message>
            <source>Show &amp;hidden files</source>
            <translation>显示隐藏文件(&amp;H)</translation>
        </message>
        <message>
            <source>My Computer</source>
            <translation>我的电脑</translation>
        </message>
        <message>
            <source>Directory:</source>
            <translation>目录：</translation>
        </message>
        <message>
            <source>&amp;Rename</source>
            <translation>重命名(&amp;R)</translation>
        </message>
        <message>
            <source>&amp;Delete</source>
            <translation>删除(&amp;D)</translation>
        </message>
        <message>
            <source>%1 already exists.
Do you want to replace it?</source>
            <translation>%1 已存在。
要替换它吗？</translation>
        </message>
        <message>
            <source>%1
File not found.
Please verify the correct file name was given.</source>
            <translation>%1
找不到文件。
请检查文件名。</translation>
        </message>
        <message>
            <source>Are sure you want to delete '%1'?</source>
            <translation>确定要删除“%1”吗？</translation>
        </message>
        <message>
            <source>New Folder %1</source>
            <translation>新建文件夹 %1</translation>
        </message>
    </context>
    <context>
        <name>QFileSystemModel</name>
        <message>
            <source>Name</source>
            <translation>名称</translation>
        </message>
        <message>
            <source>Size</source>
            <translation>大小</translation>
        </message>
        <message>
            <source>Type</source>
            <translation>类型</translation>
        </message>
        <message>
            <source>Date Modified</source>
            <translation>修改日期</translation>
        </message>
        <message>
            <source>Computer</source>
            <translation>计算机</translation>
        </message>
        <message>
            <source>My Computer</source>
            <translation>我的电脑</translation>
        </message>
    </context>
    <context>
        <name>QLineEdit</name>
        <message>
            <source>&amp;Undo</source>
            <translation>撤销(&amp;U)</translation>
        </message>
        <message>
            <source>&amp;Redo</source>
            <translation>重做(&amp;R)</translation>
        </message>
        <message>
            <source>Cu&amp;t</source>
            <translation>剪切(&amp;T)</translation>
        </message>
        <message>
            <source>&amp;Copy</source>
            <translation>复制(&amp;C)</translation>
        </message>
        <message>
            <source>&amp;Paste</source>
            <translation>粘贴(&amp;P)</translation>
        </message>
        <message>
            <source>Delete</source>
            <translation>删除</translation>
        </message>
        <message>
            <source>Select All</source>
            <translation>全选</translation>
        </message>
    </context>
    <context>
        <name>QTextControl</name>
        <message>
            <source>&amp;Undo</source>
            <translation>撤销(&amp;U)</translation>
        </message>
        <message>
            <source>&amp;Redo</source>
            <translation>重做(&amp;R)</translation>
        </message>
        <message>
            <source>Cu&amp;t</source>
            <translation>剪切(&amp;T)</translation>
        </message>
        <message>
            <source>&amp;Copy</source>
            <translation>复制(&amp;C)</translation>
        </message>
        <message>
            <source>&amp;Paste</source>
            <translation>粘贴(&amp;P)</translation>
        </message>
        <message>
            <source>Delete</source>
            <translation>删除</translation>
        </message>
        <message>
            <source>Select All</source>
            <translation>全选</translation>
        </message>
    </context>
    <context>
        <name>QMessageBox</name>
        <message>
            <source>Show Details...</source>
            <translation>显示详细信息…</translation>
        </message>
        <message>
            <source>Hide Details...</source>
            <translation>隐藏详细信息…</translation>
        </message>
    </context>
    <context>
        <name>QColorDialog</name>
        <message>
            <source>Select Color</source>
            <translation>选择颜色</translation>
        </message>
        <message>
            <source>&amp;Basic colors</source>
            <translation>基本颜色(&amp;B)</translation>
        </message>
        <message>
            <source>&amp;Custom colors</source>
            <translation>自定义颜色(&amp;C)</translation>
        </message>
        <message>
            <source>&amp;Add to Custom Colors</source>
            <translation>添加到自定义颜色(&amp;A)</translation>
        </message>
        <message>
            <source>&amp;Red:</source>
            <translation>红色(&amp;R)：</translation>
        </message>
        <message>
            <source>&amp;Green:</source>
            <translation>绿色(&amp;G)：</translation>
        </message>
        <message>
            <source>Bl&amp;ue:</source>
            <translation>蓝色(&amp;U)：</translation>
        </message>
        <message>
            <source>A&amp;lpha channel:</source>
            <translation>透明度(&amp;L)：</translation>
        </message>
        <message>
            <source>Hu&amp;e:</source>
            <translation>色相(&amp;E)：</translation>
        </message>
        <message>
            <source>&amp;Sat:</source>
            <translation>饱和度(&amp;S)：</translation>
        </message>
        <message>
            <source>&amp;Val:</source>
            <translation>明度(&amp;V)：</translation>
        </message>
    </context>
</TS>
