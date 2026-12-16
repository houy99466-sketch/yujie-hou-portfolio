import { cleanup, fireEvent, render, screen, waitFor, within } from '@testing-library/react'
import { afterEach, describe, expect, test, vi } from 'vitest'

import App from '../src/App.jsx'

afterEach(() => {
  cleanup()
  window.history.replaceState({}, '', '/')
})

function renderAt(path, defaultEnglish = false) {
  if (!defaultEnglish && !localStorage.getItem('portfolio-language'))
    localStorage.setItem('portfolio-language', 'zh')
  window.history.pushState({}, '', path)
  return render(<App />)
}

describe('multi-page portfolio', () => {
  test('defaults to English, switches languages and persists the selection', () => {
    const { unmount } = renderAt('/', true)
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(
      'Hi, I’m Yujie Hou.',
    )
    expect(document.documentElement.lang).toBe('en')
    expect(screen.getByRole('link', { name: 'Download CV' })).toHaveAttribute(
      'href',
      '/downloads/Yujie_Hou_CV_EN.pdf',
    )
    expect(screen.getAllByRole('article')).toHaveLength(3)
    fireEvent.click(screen.getByRole('button', { name: '中文' }))
    expect(document.documentElement.lang).toBe('zh-CN')
    expect(localStorage.getItem('portfolio-language')).toBe('zh')
    unmount()
    renderAt('/', true)
    expect(screen.getByRole('button', { name: '中文' })).toHaveAttribute('aria-pressed', 'true')
  })

  test.each([
    [
      '/systems/emotender',
      'EmoTender: Emotion-Aware Bartending Robot',
      'Project lead and technical architecture design',
    ],
    [
      '/systems/ifocus',
      'iFocus: Physical AI System for Attention State Management',
      'PC-side technical architecture and attention detection pipeline development',
    ],
    ['/ai-workflows/smart-schedule', 'Feishu Smart Calendar', 'Natural-language schedule input'],
    ['/skills', 'Technical Skills', 'Embedded Development'],
    ['/profile', 'About me', 'Team lead'],
    [
      '/contact',
      'Get in Touch',
      'Sun Yat-sen University Sino-French Institute of Nuclear Engineering and Technology & School of Business',
    ],
  ])('restores English content on %s', async (path, heading, proof) => {
    window.localStorage.setItem('portfolio-language', 'en')

    renderAt(path)

    expect(screen.getByRole('heading', { level: 1, name: heading })).toBeInTheDocument()
    if (path === '/skills') {
      expect(screen.getByRole('heading', { name: proof })).toBeInTheDocument()
      expect(screen.getByRole('link', { name: /Embedded Development/ })).toHaveAttribute(
        'href',
        '#embedded-development',
      )
    } else {
      expect(screen.getByText(new RegExp(proof))).toBeInTheDocument()
    }
    await waitFor(() => expect(document.documentElement.lang).toBe('en'))
  })

  test('sets the localized title on a trailing-slash project route', async () => {
    window.localStorage.setItem('portfolio-language', 'en')

    renderAt('/systems/emotender/')

    await waitFor(() =>
      expect(document.title).toBe('EmoTender: Emotion-Aware Bartending Robot | Yujie Hou'),
    )
  })

  test('pairs the Hong Kong team and award photos with an on-demand demo',()=>{
    const {unmount}=renderAt('/')
    expect(screen.getByRole('img',{name:/iFocus 队友/})).toHaveAttribute('src','/assets/physical-ai-hackathon-team.webp')
    expect(screen.getByRole('img',{name:/K3 智算先鋒獎/})).toHaveAttribute('src','/assets/ifocus-cover.webp')
    unmount()
    renderAt('/systems/ifocus')
    const demo=screen.getByLabelText('iFocus 香港黑客松现场演示')
    expect(demo).toHaveAttribute('src','/assets/ifocus-demo.mp4')
    expect(demo).toHaveAttribute('controls')
    expect(demo).toHaveAttribute('preload','none')
    fireEvent.click(screen.getByText('EN'))
    expect(screen.getByLabelText(/iFocus demo/)).toBe(demo)
  })

  test('connects the three hardware projects and both Xiaomi photos',()=>{
    renderAt('/')
    for(const slug of ['pre-weld-assembly','yunchi','jingtuzhihang']){
      expect(document.querySelector('article a[href="/systems/'+slug+'"]')).toBeInTheDocument()
    }
    expect(screen.getByRole('img',{name:/号外/})).toHaveAttribute('src','/assets/extra.webp')
    expect(screen.getByRole('img',{name:/开幕式/})).toHaveAttribute('src','/assets/opening.webp')
    fireEvent.click(screen.getByText('更早动态'))
    expect(screen.getByText(/EmoTender/)).toBeInTheDocument()
  })

  test.each(['pre-weld-assembly','jingtuzhihang','yunchi','physics-residual-learning','quest-teleoperation','thermal-control'])('includes architecture and translated PDFs for %s',slug=>{
    renderAt('/systems/'+slug)
    expect(document.querySelector('img[src$="/system.svg"]')).toBeInTheDocument()
    expect(screen.getByText(/项目 PDF/).href).toContain(slug+'_CN.pdf')
    fireEvent.click(screen.getByText('EN'))
    expect(screen.getByText(/Project PDF/).href).toContain(slug+'_EN.pdf')
  })

  test('separates software timing from the reference pose and paper metrics',()=>{
    const {unmount}=renderAt('/systems/yunchi',true)
    expect(screen.getByText(/0.05°/)).toBeInTheDocument()
    expect(screen.getByText(/16 ms/)).toBeInTheDocument()
    unmount()
    renderAt('/systems/physics-residual-learning',true)
    expect(screen.getByText('3.37 eV')).toBeInTheDocument()
    expect(screen.getByText(/RMSE against IDA on a temporal holdout/)).toBeInTheDocument()
  })

  test('shows exact public contact details and copies the WeChat ID', async () => {
    const writeText = vi.fn().mockResolvedValue(undefined)
    Object.defineProperty(navigator, 'clipboard', {
      configurable: true,
      value: { writeText },
    })

    renderAt('/contact')

    const main = within(screen.getByRole('main'))
    expect(screen.getByRole('heading', { level: 1, name: '欢迎联系' })).toBeInTheDocument()
    await waitFor(() => expect(document.title).toBe('欢迎联系 | 侯宇杰'))
    expect(main.getByText('中山大学中法核工程与技术学院 & 管理学院')).toBeInTheDocument()
    expect(main.getByText('核工程与核技术本科 · 创业管理辅修')).toBeInTheDocument()
    expect(main.getByText('机器人、控制、数字孪生与 AI 系统')).toBeInTheDocument()
    expect(main.getByText('Hyj032979')).toBeInTheDocument()
    expect(main.getByText('houy99466@gmail.com')).toBeInTheDocument()
    expect(document.querySelector('a[href^="mailto:"]')).toHaveAttribute('href','mailto:houy99466@gmail.com')

    fireEvent.click(screen.getByRole('button', { name: '复制微信' }))

    await waitFor(() => expect(writeText).toHaveBeenCalledWith('Hyj032979'))
    expect(await screen.findByText('微信已复制')).toBeInTheDocument()
  })

  test('lists six research projects and two prototypes',()=>{
    renderAt('/systems')
    expect(document.querySelectorAll('.projects-y a')).toHaveLength(8)
    expect(screen.getByRole('navigation',{name:'主导航'}).querySelector('[aria-current="page"]')).toHaveTextContent('项目')
  })

  test('presents EmoTender as a full project with verified role, boundary, and links', () => {
    renderAt('/systems/emotender')

    expect(
      screen.getByRole('heading', { level: 1, name: 'EmoTender 情绪调酒机器人' }),
    ).toBeInTheDocument()
    expect(screen.getByText(/项目统筹与技术架构设计/)).toBeInTheDocument()
    expect(screen.getByText(/硬件版完成接待/)).toBeInTheDocument()
    expect(screen.getByText(/稳定连续倒液仍未完成/)).toBeInTheDocument()
    expect(screen.getByRole('link', { name: '观看软件交互 Demo' })).toHaveAttribute(
      'href',
      'https://www.bilibili.com/video/BV1HS3S6GEz1/',
    )
    expect(screen.getByRole('link', { name: '打开 GitHub 仓库' })).toHaveAttribute(
      'href',
      'https://github.com/houy99466-sketch/emotender_release',
    )
  })

  test('places verified engineering links before evidence and omits empty link sections', () => {
    const { unmount } = renderAt('/systems/uav-usv')

    const uavLinks = screen.getByRole('region', { name: '公开链接' })
    const uavBoundary = screen.getByRole('heading', { level: 2, name: '证据与边界' })
    expect(screen.getByRole('link', { name: '观看 UAV-USV 公开演示' })).toHaveAttribute(
      'href',
      'https://www.bilibili.com/video/BV1NZJn6XEBW/',
    )
    expect(uavLinks.compareDocumentPosition(uavBoundary) & Node.DOCUMENT_POSITION_FOLLOWING).toBe(
      Node.DOCUMENT_POSITION_FOLLOWING,
    )

    unmount()
    renderAt('/systems/thermal-control')
    expect(screen.queryByRole('region', { name: '公开链接' })).not.toBeInTheDocument()
  })

  test('places EmoTender repository and article links before evidence and boundary', () => {
    renderAt('/systems/emotender')

    const publicLinks = screen.getByRole('region', { name: '公开链接' })
    const boundary = screen.getByRole('heading', { level: 2, name: '证据与边界' })
    expect(screen.getByRole('link', { name: '打开 GitHub 仓库' })).toHaveAttribute(
      'href',
      'https://github.com/houy99466-sketch/emotender_release',
    )
    expect(screen.getByRole('link', { name: '阅读项目复盘' })).toHaveAttribute(
      'href',
      'https://mp.weixin.qq.com/s/eDVuXLq-3auV4C-GI5fKLg',
    )
    expect(publicLinks.compareDocumentPosition(boundary) & Node.DOCUMENT_POSITION_FOLLOWING).toBe(
      Node.DOCUMENT_POSITION_FOLLOWING,
    )
  })

  test('places workflow repository and article links before project value', () => {
    renderAt('/ai-workflows/smart-schedule')

    const publicLinks = screen.getByRole('region', { name: '公开链接' })
    const value = screen.getByRole('heading', { level: 2, name: '项目价值' })
    expect(screen.getByRole('link', { name: '打开飞书智能日历表 GitHub 仓库' })).toHaveAttribute(
      'href',
      'https://github.com/houy99466-sketch/smart-schedule',
    )
    expect(screen.getByRole('link', { name: '阅读智能日程文章' })).toHaveAttribute(
      'href',
      'https://mp.weixin.qq.com/s/Bp7Eo87HWZw29NhT_oQwyQ',
    )
    expect(publicLinks.compareDocumentPosition(value) & Node.DOCUMENT_POSITION_FOLLOWING).toBe(
      Node.DOCUMENT_POSITION_FOLLOWING,
    )
  })

  test('lists the three AI workflow case studies', () => {
    renderAt('/ai-workflows')

    expect(screen.getByRole('heading', { level: 1, name: 'AI 工具流' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /consulter/ })).toHaveAttribute(
      'href',
      '/ai-workflows/consulter',
    )
    expect(screen.getByRole('link', { name: /visual-article/ })).toHaveAttribute(
      'href',
      '/ai-workflows/visual-article',
    )
    expect(screen.getByRole('link', { name: /飞书智能日历表/ })).toHaveAttribute(
      'href',
      '/ai-workflows/smart-schedule',
    )
  })

  test.each([
    ['/ai-workflows/consulter', 'consulter', '本地私人上下文'],
    ['/ai-workflows/visual-article', 'visual-article', '可见对话上下文'],
    ['/ai-workflows/smart-schedule', '飞书智能日历表', '自然语言日程'],
  ])('renders workflow detail %s', (path, title, proof) => {
    renderAt(path)

    expect(screen.getByRole('heading', { level: 1, name: title })).toBeInTheDocument()
    expect(screen.getByText(new RegExp(proof))).toBeInTheDocument()
    expect(screen.getByRole('heading', { level: 2, name: '核心工作流' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { level: 2, name: '项目价值' })).toBeInTheDocument()
  })

  test('separates methods, tools, and protocols without listing device models as skills', () => {
    renderAt('/skills')

    expect(screen.getByRole('heading', { level: 1, name: '技术能力' })).toBeInTheDocument()
    for (const name of [
      '嵌入式开发',
      '规划与运动控制',
      '机器人系统集成',
      '视觉感知与深度学习',
      '交互与应用开发',
    ]) {
      expect(screen.getByRole('heading', { level: 2, name })).toBeInTheDocument()
    }
    expect(screen.getByRole('heading', { level: 3, name: '开发语言' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { level: 3, name: '通信协议' })).toBeInTheDocument()
    expect(screen.getByText('SAC 强化学习应用')).toBeInTheDocument()
    expect(screen.getByText('PyTorch')).toBeInTheDocument()
    expect(screen.getByText('MAVROS')).toBeInTheDocument()
    expect(screen.queryByText('STM32H743')).not.toBeInTheDocument()
    expect(screen.queryByText('Meta Quest 3')).not.toBeInTheDocument()
    expect(screen.queryByText('ArduPilot')).not.toBeInTheDocument()
    expect(screen.queryByText('MPC')).not.toBeInTheDocument()
  })

  test('links the featured research to the complete paper record', () => {
    renderAt('/')
    fireEvent.click(screen.getByRole('link', { name: '查看论文详情' }))
    expect(screen.getByText('FEAI-20')).toBeInTheDocument()
    expect(screen.getByText('2026.11.04 录用')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: '方法与结果' })).toHaveAttribute(
      'href',
      '/systems/physics-residual-learning',
    )
  })

  test('filters projects and restores the archive',()=>{
    renderAt('/systems')
    fireEvent.click(screen.getByText('交互原型'))
    expect(document.querySelectorAll('.projects-y a')).toHaveLength(2)
    fireEvent.click(screen.getByText('全部'))
    expect(document.querySelectorAll('.projects-y a')).toHaveLength(8)
  })

  test('links the bilingual award and presentation',()=>{
    renderAt('/publications')
    expect(screen.getByText(/优秀论文奖/)).toHaveAttribute('href','/assets/feai-2026-award-certificate.jpg')
    fireEvent.click(screen.getByText('EN'))
    expect(screen.getByText(/Outstanding Paper Award/)).toBeInTheDocument()
    expect(screen.getByText(/First author · December 12, 2026/)).toBeInTheDocument()
    expect(screen.getByRole('img',{name:'FEAI 2026'})).toHaveAttribute('src','/assets/feai-2026-presentation.jpg')
  })

  test('keeps education, honors, public contact, and portfolio download on the profile page', () => {
    renderAt('/profile')

    expect(screen.getByRole('heading', { level: 1, name: '关于我' })).toBeInTheDocument()
    expect(screen.getByText('中山大学')).toBeInTheDocument()
    expect(screen.getByText('创业管理辅修')).toBeInTheDocument()
    expect(screen.getByText(/Meritorious Winner/)).toBeInTheDocument()
    expect(
      screen.getByText('2026 年第六届全国大学生高电压与等离子体科技创新竞赛华南赛区二等奖'),
    ).toBeInTheDocument()
    expect(screen.getByText('团队负责人')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: '联系我' })).toHaveAttribute('href', '/contact')
    expect(document.querySelector('a[href^="mailto:"]')).toHaveAttribute('href','mailto:houy99466@gmail.com')
    expect(screen.getByRole('link', { name: '作品集' })).toHaveAttribute(
      'href',
      '/downloads/Yujie_Hou_Selected_Projects_Portfolio_ZH.pdf',
    )
    expect(document.body).not.toHaveTextContent('18318032979')
  })
})
