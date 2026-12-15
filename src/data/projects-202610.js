import { publicLinks } from './site.js'

function featured(en) {
  const t = (a, b) => (en ? a : b)
  return [
    {
      slug: 'yunchi',
      title: t('YunChi · Dual-arm scanning', '云尺 · 双臂自适应扫描'),
      shortTitle: t('Two arms, one scan', '云尺 · 双臂协同扫描'),
      category: t('Manipulation', '双臂操作'),
      image: '/assets/yunchi.webp',
      imageAlt: t('Two PiPER robots scanning a metal workpiece', '两台 PiPER 机械臂扫描工件'),
      tagline: t(
        'A laser scanner captures surface geometry. A second arm photographs the part. I coordinated both arms with a rotating table to revisit missing views.',
        '激光扫描臂采集曲面几何，另一台机械臂拍摄外观。我协调双臂和转台运动，让平台能够按需返回漏扫区域。',
      ),
      role: t(
        'Robot motion control and XDay presentation, three-person team',
        '三人团队 · 机械臂控制与 XDay 路演汇报',
      ),
      facts: t(
        ['AgileX Track Champion · Geek Camp 2026', '36 table positions', '3 acquisition trials'],
        ['2026 深科创极客营 · 松灵赛道冠军', '36 个转台测位', '3 次重复采集'],
      ),
      stack: ['Inverse kinematics', 'ChArUco', 'Bundle adjustment', 'CAN', 'Python'],
      platforms: ['AgileX PiPER'],
      challenge: t(
        'Starting two arms together did not synchronize their observations. Camera setup delayed the first frame, and independent waits shifted later views.',
        '双臂同时启动时，相机初始化仍会推迟首帧采集。各自等待拍摄又会让后续视角错位。',
      ),
      outcome: t(
        'Three repetitions of a two-round schedule each saved 20 images.',
        '同一套双轮采集方案连续运行三次，每次均保存 20 张图像。',
      ),
      flow: t(
        ['Identify gaps', 'Select viewpoints', 'Solve arm poses', 'Schedule arcs', 'Capture', 'Rescan'],
        ['识别缺口', '选择视角', '反解位姿', '编排轨迹', '采集', '补扫'],
      ),
      contributions: t(
        [
          'Built CAN interfaces, a motion console and position control for two PiPER arms and a turntable.',
          'Calibrated the wrist camera and converted teammate-selected views into executable trajectories within workspace limits.',
          'Opened the camera before motion and distributed exposures across a shared arc duration.',
        ],
        [
          '开发双臂 CAN 通信、位置控制、旋转台控制和调试台。',
          '完成手眼标定，将队友选取的观测视角转化为满足工作空间约束的机械臂轨迹。',
          '提前开启相机，按两臂共用的弧段时长安排拍摄时刻。',
        ],
      ),
      evidence: t(
        [
          'Across three 12-round motion tests the largest absolute table readback error was 0.376°.',
          'The team implemented automatic rescan planning for missing regions in the point cloud.',
        ],
        [
          '三次十二轮运动测试覆盖 36 个测位，转台角度回读最大绝对偏差为 0.376°。',
          '团队实现了根据点云缺失区域自动规划补扫轨迹。',
        ],
      ),
      limitations: t(
        [
          'The angle measurement describes the turntable. Point-cloud accuracy requires a separate geometric reference.',
        ],
        ['角度偏差来自转台回读。点云几何精度需要单独的参照测量。'],
      ),
      links: [
        {
          label: t('Watch the XDay demonstration', '观看 XDay 实机演示'),
          href: '/assets/yunchi.mp4',
          kind: 'video',
        },
      ],
    },
    {
      slug: 'jingtuzhihang',
      title: t('Jingtu · Autonomous surface vessels', '鲸途智航 · 无人船自主控制'),
      shortTitle: t('Holding station in a current', '水流扰动下的定点保持'),
      category: t('Reinforcement learning', '强化学习'),
      image: '/assets/uav-usv-cover.webp',
      imageAlt: t('Surface vessel in a lake trial', '无人船湖面测试'),
      tagline: t(
        'I trained a boat to hold a waypoint in changing currents, then deployed the policy on its onboard computer.',
        '我在持续变化的随机水流中训练定点保持策略，并将它部署到真实无人船上。',
      ),
      role: t('USV autonomy, controls and ground station integration', '无人船自主控制与地面站联调'),
      facts: t(
        ['Station keeping within about 0.5 m', 'Twin thrusters', 'Onboard inference'],
        ['实船定点保持约 0.5 m 以内', '双推进器', '船端推理'],
      ),
      stack: ['Soft Actor-Critic', 'Stable-Baselines3', 'Gazebo', 'ROS 2', 'C++', 'A*', 'PID'],
      platforms: ['Jetson Orin Nano', 'Pixhawk'],
      challenge: t(
        'Reaching a waypoint is only half the task. Current and inertia can carry the hull beyond it even after throttle is reduced.',
        '航行到目标航点后，惯性和水流仍会让船体偏离目标。如何持续抵消扰动？',
      ),
      outcome: t(
        'A policy trained in simulation ran on a Jetson Orin Nano and issued twin-thruster commands to the flight controller.',
        '策略在 Jetson Orin Nano 上推理，经飞控下发左右推进器指令。',
      ),
      flow: t(
        ['GPS + gyroscope', 'Waypoint error', 'SAC policy', 'Thruster commands', 'Vessel response'],
        ['GPS 与陀螺仪', '航点偏差', 'SAC 策略', '双推进器', '船体响应'],
      ),
      contributions: t(
        [
          'Randomized current direction and speed within each Gazebo episode. Penalized distance from the waypoint, overshoot and excessive control effort.',
          'For navigation, implemented A* and DWA in C++. Chose A* after DWA stalled near obstacles. Updated a grid map with LiDAR and pose feedback.',
          'Tuned ArduPilot heading, yaw-rate and speed loops. Integrated the boat and a partner UAV into a shared ground station.',
        ],
        [
          '在每轮仿真内随机改变水流方向与速度，通过奖励约束位置偏差、超调和控制输出。',
          '用 C++ 实现 A* 与 DWA。DWA 遇到局部最优后，改用 A*，结合激光雷达和定位反馈更新栅格地图。',
          '调节 ArduPilot 航向角、航向角速度与航速控制环，开发地面站并接入合作方无人机。',
        ],
      ),
      evidence: t(
        [
          'Observed station keeping within roughly 0.5 m of a single waypoint in water trials.',
          'Navigation and station keeping were separate modes. The video shows a coordination trial.',
        ],
        [
          '实船测试中，单航点定点保持范围约为 0.5 m 以内。',
          '导航与定点保持分模式运行，视频展示空海协同测试。',
        ],
      ),
      limitations: t(
        [
          'The field figure is an observation under test conditions. I did not measure waypoint tracking RMSE across routes.',
        ],
        ['实船数据为当时工况下的观察值，未统计多航线跟踪 RMSE。'],
      ),
      links: [
        {
          label: t('Air–sea coordination demo', '空海协同演示'),
          href: publicLinks.uavDemo,
          kind: 'video',
        },
      ],
      gallery: [
        {
          src: '/assets/jingtuzhihang-navigation.webp',
          alt: t('Navigation test', '导航测试'),
          caption: t('Navigation trial from the team presentation.', '来自团队演示材料的航行测试。'),
        },
      ],
    },
    {
      slug: 'quest-teleoperation',
      title: t('Quest 3 · Wireless teleoperation', 'Quest 3 小车遥操作与单目三维感知'),
      shortTitle: t('Driving through a headset', '戴上头显，驾驶真实小车'),
      category: t('Teleoperation', '遥操作'),
      image: '/assets/quest-monocular-depth.webp',
      imageAlt: t('Camera image and estimated depth', '摄像头画面与深度估计'),
      tagline: t(
        'I wanted to look around from the driver’s seat of a small robot. A head-tracked camera made that possible. I also reconstructed a room from six views.',
        '我用头部姿态驱动车载云台，实现第一视角驾驶。探索沉浸感的过程中，我还用六个视角重建了室内场景。',
      ),
      facts: t(
        ['Independent project · Quest 3', 'Wireless video', 'Four-wheel drive'],
        ['独立开发 · Quest 3', '无线图传', '四驱差速'],
      ),
      role: t('Independent design and development', '独立设计与开发'),
      stack: ['WebXR', 'WebSocket', 'C/C++', 'MoGe-2', 'Depth Anything 3'],
      platforms: ['STM32F103', 'ESP32', 'Quest 3'],
      challenge: t(
        'How much scene geometry does the driver need to feel present in a small vehicle?',
        '想让操作者感觉坐在小车上，驾驶时需要重建多少场景几何？',
      ),
      outcome: t(
        'The final rig streamed one camera feed to two horizontally offset virtual planes and followed the driver’s head with a two-axis gimbal.',
        '最终用两块水平错开的虚拟平面显示同一路视频，双轴云台跟随头部转动。',
      ),
      flow: t(
        ['Controller + head pose', 'Map commands', 'Drive + gimbal', 'Wireless video', 'Headset'],
        ['手柄与头姿', '指令映射', '底盘与云台', '无线图传', '头显'],
      ),
      contributions: t(
        [
          'Mapped joystick input to differential drive, with neutral recovery and a stop on loss of communication.',
          'Mapped relative head orientation to limited pan and tilt. Used ESP32 for both video and commands.',
          'Compared monocular reconstruction methods separately from the driving loop.',
        ],
        [
          '手柄控制底盘差速转向，加入中立恢复与失联停止。',
          '相对头姿映射为有限位的云台水平与俯仰动作，ESP32 同时传输视频和指令。',
          '独立测试两种单目重建模型，驾驶时无需运行重建。',
        ],
      ),
      evidence: t(
        [
          'Median inference time on an RTX 4060 Laptop GPU was 47.36 ms for MoGe-2 and 35.71 ms for DA3 under different settings.',
          'Six-view DA3 reconstruction retained 237,082 points after filtering. The viewer uses a geometry-only subset.',
        ],
        [
          '不同配置下 MoGe-2 和 DA3 单帧推理耗时中位数分别为 47.36 和 35.71 ms。',
          'DA3 六视角联合重建过滤后保留 237,082 个点。交互视图使用去除纹理的部分点云。',
        ],
      ),
      limitations: t(
        [
          'The room reconstruction has no independent metric calibration. Inference timing excludes video transport and rendering.',
        ],
        ['室内几何没有独立米制标定。推理耗时不含传输与渲染。'],
      ),
      links: [],
    },
    {
      slug: 'physics-residual-learning',
      title: t('HL-2A · Electron temperature inversion', 'HL-2A 电子温度剖面残差学习'),
      shortTitle: 'HL-2A',
      category: t('Scientific machine learning', '科学机器学习'),
      image: '/assets/physics-residual-framework.webp',
      imageFit: 'contain',
      imageAlt: t('Residual network and ECE baseline', '残差网络与 ECE 基准'),
      role: t(
        'First author · Research design, modeling and evaluation',
        '第一作者 · 研究设计、建模与实验验证',
      ),
      tagline: t(
        'What should a network learn when a physical model already explains part of the signal?',
        '物理模型已能解释部分信号时，网络应该学习什么？',
      ),
      facts: ['FEAI 2026', '13,477 samples', '3.37 eV RMSE'],
      stack: ['PyTorch', 'Residual learning', 'Uncertainty quantification'],
      platforms: [],
      challenge: t(
        'I studied whether a correction to an existing physical estimate could reproduce integrated data analysis (IDA) profiles from one HL-2A discharge.',
        '基于 HL-2A 单次真实放电数据，我研究如何修正物理估计以逼近综合数据分析（IDA）给出的电子温度剖面。',
      ),
      outcome: t(
        'The residual model achieved 3.37 eV test RMSE against IDA, versus 26.98 eV for the baseline and 67.38 eV for a direct network.',
        '相对 IDA 的测试 RMSE 为 3.37 eV，固定基准为 26.98 eV，同容量直接预测网络为 67.38 eV。',
      ),
      flow: t(
        ['16 ECE + 4 TS channels', 'Fixed ECE estimate', 'Learned correction', '16 temperature points'],
        ['16 路 ECE 与 4 路 TS', '固定 ECE 基准', '残差修正', '16 点温度剖面'],
      ),
      contributions: t(
        [
          'Designed a channel-wise baseline and trained a network with a zero-initialized output layer to predict the residual.',
          'Compared direct, linear and nonlinear corrections on a chronological split with a 200-sample buffer.',
          'Tested changes in amplitude, profile shape and noise, and evaluated prediction intervals.',
        ],
        [
          '设计逐通道基准和输出层零初始化的残差网络。',
          '按时间划分数据并设置 200 个样本的缓冲段，比较直接预测、线性与非线性修正。',
          '评估幅值、形状变化和观测噪声下的结果，分析预测区间覆盖率。',
        ],
      ),
      evidence: t(
        [
          '3,844 measurements in the held-out test segment.',
          'FEAI 2026 · Outstanding Paper Award (Third Prize).',
        ],
        ['留出测试段共 3,844 个样本。', 'FEAI 2026 优秀论文奖（三等奖）。'],
      ),
      limitations: t(
        [
          'Agreement with IDA does not establish absolute temperature accuracy. The fixed baseline performed best under the tested synthetic shape shifts.',
        ],
        ['与 IDA 一致程度不能证明绝对测温精度。在所测合成剖面形状变化下，固定基准表现最好。'],
      ),
      links: [
        {
          label: t('Award certificate', '获奖证书'),
          href: '/assets/feai-2026-award-certificate.jpg',
          kind: 'paper',
        },
      ],
    },
  ].map((item) => ({ ...item, summary: item.tagline }))
}

export const octoberSystems = featured(false)
export const octoberSystemTranslationsEn = Object.fromEntries(featured(true).map((s) => [s.slug, s]))
