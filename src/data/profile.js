const feaiMedia = {
  certificate: '/assets/feai-2026-award-certificate.jpg',
  presentation: '/assets/feai-2026-presentation.jpg',
}

export const education = [
  {
    institution: '中山大学',
    program: '中法核工程与技术学院，核工程与核技术专业本科',
    detail: '2024 至今 · 大三 · 专业 GPA 3.4/4.0 · 雅思 7.0 · 已通过英语四级、六级',
  },
  {
    institution: '创业管理辅修',
    program: '创业黄埔班第九期',
    detail: '在工程学习之外接受产品与创业训练',
  },
]

export const honors = [
  {title:'云尺 · 深科创秋季极客营松灵机器人赛道冠军',role:'机械臂控制与路演汇报'},
  { title: '国创赛 · 省赛银奖', role: '鲸途智航项目技术负责人' },
  { title: '小米黑客马拉松高校赛区优秀奖', role: 'EmoTender 项目统筹 / 技术架构设计' },
  { title: '华数杯数学建模比赛国家三等奖' },
  {
    title: 'FEAI 2026 优秀论文奖（三等奖）',
    role: '第一作者 · 2026 年 12 月 12 日',
    paperId: 'FEAI-20',
    media: [
      { src: feaiMedia.certificate, label: '优秀论文奖证书' },
      { src: feaiMedia.presentation, label: 'FEAI 2026 会议报告现场' },
    ],
  },
  {
    title: '2026 年第六届全国大学生高电压与等离子体科技创新竞赛华南赛区二等奖',
    role: '团队负责人',
  },
  { title: 'MCM/ICM 美国大学生数学建模竞赛 Meritorious Winner' },
  { title: '亚太地区数学建模中文赛二等奖' },
  { title: '2024 年中法核校友奖学金' },
  { title: 'Hong Kong Physical AI Hackathon — K3 智算先鋒獎', role: 'PC 端技术负责人' },
]

export const profileSummary = {
  eyebrow: '经历与成果',
  title: '仍在学习，也持续把想法做成可验证的系统。',
  description:
    '我在中山大学学习核工程与核技术。精密温控让我开始关注反馈控制，随后我在无人船和双臂平台上研究真实运动。我的研究兴趣是机器人如何根据观测修正动作。',
}

export const educationEn = [
  {
    institution: 'Sun Yat-sen University',
    program: 'Sino-French Institute of Nuclear Engineering and Technology, B.Eng. in Nuclear Engineering and Technology',
    detail: '2024 - Present · Third year · Major GPA 3.4/4.0 · IELTS 7.0 · CET-4 and CET-6 passed',
  },
  {
    institution: 'Minor in Entrepreneurship Management',
    program: 'Entrepreneurship Huangpu Program, Cohort 9',
    detail: 'Product and entrepreneurship training alongside engineering studies',
  },
]

export const honorsEn = [
  {title:'YunChi · AgileX Track Champion, Geek Camp 2026',role:'Motion control and presentation'},
  { title: 'China International College Students’ Innovation Competition · Provincial Silver', role: 'Jingtu Zhihang project technical lead' },
  { title: 'Xiaomi Hackathon University Division — Merit Award', role: 'EmoTender project lead / technical architecture' },
  { title: 'Third Prize, Huashu Cup National Mathematical Modeling Competition' },
  {
    title: 'FEAI 2026 Outstanding Paper Award (Third Prize)',
    role: 'First author · December 12, 2026',
    paperId: 'FEAI-20',
    media: [
      { src: feaiMedia.certificate, label: 'Outstanding Paper Award certificate' },
      { src: feaiMedia.presentation, label: 'Presenting at FEAI 2026' },
    ],
  },
  {
    title: 'Second Prize (South China), 6th National College Student High Voltage and Plasma Science & Technology Innovation Competition, 2026',
    role: 'Team lead',
  },
  { title: 'MCM/ICM Meritorious Winner' },
  { title: 'Second Prize, Asia-Pacific Chinese Mathematical Modeling Competition' },
  { title: 'Sino-French Nuclear Alumni Scholarship, 2024' },
  { title: 'Hong Kong Physical AI Hackathon — K3 Smart Computing Pioneer Award', role: 'PC-side technical lead' },
]

export const profileSummaryEn = {
  eyebrow: 'Experience & Achievements',
  title: 'Still learning, while continuing to turn ideas into testable systems.',
  description: 'I study nuclear engineering at Sun Yat-sen University. I started with temperature control and took my interest in feedback to boats and robotic arms. I want to study how robots correct learned movements as conditions change.',
}

export const publicExperience = {
  title: '公开展示与交流',
  name: '2026 进迭时空开发者大会',
  description: '参加大会并现场展示 iFocus，项目在“开发者优秀作品”展区呈现多模态专注状态检测与机械臂反馈。',
  linkLabel: '查看 iFocus 项目与现场照片',
}

export const publicExperienceEn = {
  title: 'Public Demonstrations',
  name: 'SpacemiT DevCon 2026',
  description: 'Attended the conference and exhibited iFocus in the developer showcase, presenting multi-modal attention detection and physical robot-arm feedback.',
  linkLabel: 'Explore iFocus and the event photos',
}

export function getProfileData(language = 'zh') {
  return language === 'en'
    ? { education: educationEn, honors: honorsEn, profileSummary: profileSummaryEn, publicExperience: publicExperienceEn }
    : { education, honors, profileSummary, publicExperience }
}

