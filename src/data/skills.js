export const skillGroups = [
  {
    "id": "embedded-development",
    "index": "01",
    "title": "嵌入式开发",
    "description": "编写控制程序，完成传感器采集、执行器驱动、串口协议设计与软硬件联调。",
    "layers": [
      {
        "label": "开发语言",
        "items": [
          "C/C++"
        ]
      },
      {
        "label": "开发方法",
        "items": [
          "传感器数据采集",
          "PWM 驱动",
          "串口协议设计",
          "指令校验与超时保护",
          "软硬件联调"
        ]
      }
    ],
    "evidence": [
      {
        "label": "多通道热控仪",
        "href": "/systems/thermal-control"
      },
      {
        "label": "Quest 3 遥操作",
        "href": "/systems/quest-teleoperation"
      }
    ]
  },
  {
    "id": "planning-control",
    "index": "02",
    "title": "规划与运动控制",
    "description": "应用路径规划、局部避障与强化学习方法，结合反馈控制和状态估计完成系统调参。",
    "layers": [
      {
        "label": "规划与学习",
        "items": [
          "A* 路径规划",
          "DWA 避障",
          "逆运动学", "轨迹插值", "双臂时序协调", "SAC 强化学习应用"
        ]
      },
      {
        "label": "控制与估计",
        "items": [
          "PID / 自整定 PID",
          "Lambda 整定",
          "积分抗饱和",
          "卡尔曼滤波"
        ]
      }
    ],
    "evidence": [
      {
        "label": "云尺", "href": "/systems/yunchi" }, { "label": "无人机—无人船协同系统",
        "href": "/systems/uav-usv"
      },
      {
        "label": "多通道热控仪",
        "href": "/systems/thermal-control"
      }
    ]
  },
  {
    "id": "robot-integration",
    "index": "03",
    "title": "机器人系统集成",
    "description": "在 Linux 与 ROS2 环境下对接传感器、机载计算、飞控和上位机，组织控制指令与状态回传。",
    "layers": [
      {
        "label": "环境与中间件",
        "items": [
          "Linux",
          "ROS2",
          "MAVROS"
        ]
      },
      {
        "label": "通信协议",
        "items": [
          "MAVLink"
        ]
      }
    ],
    "evidence": [
      {
        "label": "无人机—无人船协同系统",
        "href": "/systems/uav-usv"
      },
      {
        "label": "鲸途智航",
        "href": "/systems/jingtuzhihang"
      }
    ]
  },
  {
    "id": "perception-learning",
    "index": "04",
    "title": "视觉感知与深度学习",
    "description": "接入目标检测、单目几何推理与视觉追踪，完成神经网络训练、消融实验和误差评估。",
    "layers": [
      {
        "label": "语言与框架",
        "items": [
          "Python",
          "PyTorch",
          "OpenCV",
          "MediaPipe"
        ]
      },
      {
        "label": "模型与方法",
        "items": [
          "YOLOv8 目标检测",
          "单目深度与几何推理",
          "神经网络残差建模",
          "消融实验与误差评估"
        ]
      }
    ],
    "evidence": [
      {
        "label": "HL-2A 残差学习",
        "href": "/systems/physics-residual-learning"
      },
      {
        "label": "Quest 3 三维感知",
        "href": "/systems/quest-teleoperation"
      },
      {
        "label": "iFocus 视觉追踪",
        "href": "/systems/ifocus"
      }
    ]
  },
  {
    "id": "interaction-applications",
    "index": "05",
    "title": "交互与应用开发",
    "description": "构建三维展示、遥操作和多端应用，将视觉与语言模型输出组织为结构化状态和机器人动作流程。",
    "layers": [
      {
        "label": "三维与交互",
        "items": [
          "Unity",
          "WebXR"
        ]
      },
      {
        "label": "后端框架",
        "items": [
          "FastAPI",
          "Flask"
        ]
      },
      {
        "label": "接口与通信",
        "items": [
          "HTTP API",
          "WebSocket",
          "视觉 / 语言模型 API 集成"
        ]
      }
    ],
    "evidence": [
      {
        "label": "聚变 VR 数字孪生",
        "href": "/systems/vr-digital-twin"
      },
      {
        "label": "EmoTender",
        "href": "/systems/emotender"
      },
      {
        "label": "iFocus",
        "href": "/systems/ifocus"
      }
    ]
  }
]

export const skillGroupsEn = [
  {
    "id": "embedded-development",
    "index": "01",
    "title": "Embedded Development",
    "description": "Develop control programs, acquire sensor data, drive actuators, design serial protocols, and integrate software with hardware.",
    "layers": [
      {
        "label": "Language",
        "items": [
          "C/C++"
        ]
      },
      {
        "label": "Methods",
        "items": [
          "Sensor data acquisition",
          "PWM actuation",
          "Serial protocol design",
          "Command validation & timeout protection",
          "Hardware / software integration"
        ]
      }
    ],
    "evidence": [
      {
        "label": "Thermal Controller",
        "href": "/systems/thermal-control"
      },
      {
        "label": "Quest 3 Teleoperation",
        "href": "/systems/quest-teleoperation"
      }
    ]
  },
  {
    "id": "planning-control",
    "index": "02",
    "title": "Planning & Motion Control",
    "description": "Apply path planning, local obstacle avoidance, and reinforcement learning alongside feedback control and state estimation.",
    "layers": [
      {
        "label": "Planning & learning",
        "items": [
          "A* path planning",
          "DWA obstacle avoidance",
          "Inverse kinematics", "Trajectory interpolation", "Dual-arm coordination", "SAC reinforcement learning applications"
        ]
      },
      {
        "label": "Control & estimation",
        "items": [
          "PID / auto-tuning PID",
          "Lambda tuning",
          "Integral anti-windup",
          "Kalman filtering"
        ]
      }
    ],
    "evidence": [
      {
        "label": "YunChi", "href": "/systems/yunchi" }, { "label": "UAV-USV Cooperative System",
        "href": "/systems/uav-usv"
      },
      {
        "label": "Thermal Controller",
        "href": "/systems/thermal-control"
      }
    ]
  },
  {
    "id": "robot-integration",
    "index": "03",
    "title": "Robotics System Integration",
    "description": "Connect sensors, onboard computing, flight controllers, and host applications in Linux and ROS2 environments.",
    "layers": [
      {
        "label": "Environment & middleware",
        "items": [
          "Linux",
          "ROS2",
          "MAVROS"
        ]
      },
      {
        "label": "Protocol",
        "items": [
          "MAVLink"
        ]
      }
    ],
    "evidence": [
      {
        "label": "UAV-USV Cooperative System",
        "href": "/systems/uav-usv"
      },
      {
        "label": "Jingtu Zhihang",
        "href": "/systems/jingtuzhihang"
      }
    ]
  },
  {
    "id": "perception-learning",
    "index": "04",
    "title": "Visual Perception & Deep Learning",
    "description": "Integrate object detection, monocular geometry inference, and visual tracking; train neural networks and evaluate ablations and errors.",
    "layers": [
      {
        "label": "Language & libraries",
        "items": [
          "Python",
          "PyTorch",
          "OpenCV",
          "MediaPipe"
        ]
      },
      {
        "label": "Models & methods",
        "items": [
          "YOLOv8 object detection",
          "Monocular depth & geometry inference",
          "Residual neural-network modeling",
          "Ablation & error evaluation"
        ]
      }
    ],
    "evidence": [
      {
        "label": "HL-2A Residual Learning",
        "href": "/systems/physics-residual-learning"
      },
      {
        "label": "Quest 3 Perception",
        "href": "/systems/quest-teleoperation"
      },
      {
        "label": "iFocus Visual Tracking",
        "href": "/systems/ifocus"
      }
    ]
  },
  {
    "id": "interaction-applications",
    "index": "05",
    "title": "Interaction & Application Development",
    "description": "Build 3D interfaces, teleoperation, and multi-device applications, mapping visual and language-model outputs to structured states and robot action workflows.",
    "layers": [
      {
        "label": "3D & interaction",
        "items": [
          "Unity",
          "WebXR"
        ]
      },
      {
        "label": "Backend frameworks",
        "items": [
          "FastAPI",
          "Flask"
        ]
      },
      {
        "label": "APIs & communication",
        "items": [
          "HTTP API",
          "WebSocket",
          "Vision / language-model API integration"
        ]
      }
    ],
    "evidence": [
      {
        "label": "Fusion VR Digital Twin",
        "href": "/systems/vr-digital-twin"
      },
      {
        "label": "EmoTender",
        "href": "/systems/emotender"
      },
      {
        "label": "iFocus",
        "href": "/systems/ifocus"
      }
    ]
  }
]

export function getSkillGroups(language = 'zh') {
  return language === 'en' ? skillGroupsEn : skillGroups
}
