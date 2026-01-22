import { Users, Zap, CreditCard, ShieldCheck, Activity, BrainCircuit } from 'lucide-react';

// ==========================================
// 核心内容配置区 - 修改此处即可更新网站内容
// ==========================================

export const COMPANY_INFO = {
  name: "捷途安特",
  abbr: "JTAT",
  full_name: "Jietu Ante Technology",
  slogan: "杭州捷途安特科技有限公司",
  hero_subtitle: "数字化解决方案服务商 · 智能系统建设专家 · 全链路运营赋能平台",
  description: "我们是一家以科技驱动，为客户提供用户管理、智能运营、支付结算AI数字化服务等可信赖的敏捷方案，致力于成为您最可靠的数字化合作伙伴。",
  values: [
    { letter: "J", word: "Journey", meaning: "旅程 - 陪伴用户全生命周期" },
    { letter: "T", word: "Technology", meaning: "科技 - 技术驱动创新" },
    { letter: "A", word: "Agile", meaning: "敏捷 - 快速响应变化" },
    { letter: "T", word: "Trusted", meaning: "安全 - 值得信赖的伙伴" }
  ]
};

export const NAV_ITEMS = [
  { label: "公司简介", href: "#intro" },
  { label: "核心业务", href: "#core-business" },
  { label: "用户管理", href: "#service-user" },
  { label: "智能运营", href: "#service-ops" },
  { label: "支付结算AI", href: "#service-pay" },
  { label: "联系我们", href: "#contact" },
];

// 模块二：核心业务概览
export const CORE_BUSINESS_OVERVIEW = [
  {
    title: "用户管理服务",
    description: "构建全方位的用户身份体系，实现从注册到留存的精细化管理。",
    icon: Users,
    link: "#service-user"
  },
  {
    title: "智能运营方案",
    description: "利用大数据与AI算法，自动化营销流程，提升用户活跃度与转化率。",
    icon: BrainCircuit,
    link: "#service-ops"
  },
  {
    title: "支付结算AI数字化",
    description: "安全高效的资金处理系统，融合AI风控，保障每一笔交易的安全。",
    icon: CreditCard,
    link: "#service-pay"
  }
];

// 模块三：业务详情 - 用户管理
export const SERVICE_USER_MGMT = {
  id: "service-user",
  title: "为客户提供用户管理",
  subtitle: "User Management",
  description: "我们提供企业级的用户身份管理(CIAM)解决方案，帮助企业统一管理用户身份，保障数据安全，并提供无缝的用户体验。",
  imageUrl: "https://picsum.photos/id/1/800/600",
  points: [
    "统一身份认证：支持多种社交账号一键登录，SSO单点登录。",
    "全生命周期档案：记录用户从潜客到忠诚用户的每一个触点。",
    "权限分级管理：灵活的角色与权限配置（RBAC），确保数据安全。",
    "隐私合规：完全符合GDPR及国内数据安全法案要求。"
  ]
};

// 模块四：业务详情 - 智能运营
export const SERVICE_OPS = {
  id: "service-ops",
  title: "智能运营",
  subtitle: "Intelligent Operations",
  description: "基于AI驱动的自动化运营引擎，通过数据洞察用户需求，在正确的时间、通过正确的渠道、推送正确的内容。",
  imageUrl: "https://picsum.photos/id/20/800/600",
  points: [
    "用户画像建模：基于行为数据的实时标签体系。",
    "自动化营销画布：拖拽式配置营销流程，自动触发触达动作。",
    "多渠道触达：集成短信、邮件、App Push、微信等多渠道。",
    "效果实时分析：可视化的数据大屏，实时监控运营转化效果。"
  ]
};

// 模块五：业务详情 - 支付结算AI
export const SERVICE_PAY = {
  id: "service-pay",
  title: "支付结算AI数字化服务",
  subtitle: "Payment & Settlement AI",
  description: "重构企业支付结算流程，引入人工智能技术进行风险控制与对账自动化，降低财务成本，提升资金流转效率。",
  imageUrl: "https://picsum.photos/id/48/800/600",
  points: [
    "智能聚合支付：一站式接入主流支付通道，智能路由最优费率。",
    "AI智能对账：自动识别差异账目，减少人工核对工作量90%。",
    "实时风控引擎：基于机器学习的交易欺诈检测与拦截。",
    "灵活用工结算：合规的佣金发放与税务申报解决方案。"
  ]
};

export const CONTACT_INFO = {
  address: "杭州市上城区彭埠街道建福街51号德汀大厦写字楼508室",
  email: "contact@jtat-tech.com",
  phone: "400-123-4567"
};