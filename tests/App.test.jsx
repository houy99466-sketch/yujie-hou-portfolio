import { cleanup, fireEvent, render, screen, waitFor, within } from '@testing-library/react'
import { afterEach, describe, expect, test, vi } from 'vitest'

import App from '../src/App.jsx'

afterEach(() => {
  cleanup()
  window.history.replaceState({}, '', '/')
})

function renderAt(path) {
  window.history.pushState({}, '', path)
  return render(<App />)
}

describe('multi-page portfolio', () => {
  test('switches the homepage to English and persists the language choice', async () => {
    const { unmount } = renderAt('/')

    expect(screen.getByRole('heading', { level: 1, name: '侯宇杰' })).toBeInTheDocument()
    expect(window.localStorage.getItem('portfolio-language')).toBeNull()

    fireEvent.click(screen.getByRole('button', { name: 'English' }))

    expect(screen.getByRole('heading', { level: 1, name: 'Yujie Hou' })).toBeInTheDocument()
    expect(screen.getByRole('navigation', { name: 'Primary navigation' })).toHaveTextContent('Home')
    expect(screen.getByText('8 projects · 3 tools')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Explore engineering systems' })).toHaveAttribute(
      'href',
      '/systems',
    )
    expect(document.documentElement.lang).toBe('en')
    expect(window.localStorage.getItem('portfolio-language')).toBe('en')

    unmount()
    renderAt('/')

    expect(screen.getByRole('heading', { level: 1, name: 'Yujie Hou' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'English' })).toHaveAttribute('aria-pressed', 'true')
  })

  test.each([
    ['/systems/emotender', 'EmoTender: Emotion-Aware Bartending Robot', 'Project lead and technical architecture design'],
    ['/systems/ifocus', 'iFocus: Physical AI System for Attention State Management', 'PC-side technical architecture and attention detection pipeline development'],
    ['/ai-workflows/smart-schedule', 'Feishu Smart Calendar', 'Natural-language schedule input'],
    ['/skills', 'Technical Skills', 'Embedded Development'],
    ['/profile', 'Experience & Achievements', 'Team lead'],
    ['/contact', 'Get in Touch', 'Sun Yat-sen University Sino-French Institute of Nuclear Engineering and Technology & School of Business'],
  ])('restores English content on %s', async (path, heading, proof) => {
    window.localStorage.setItem('portfolio-language', 'en')

    renderAt(path)

    expect(screen.getByRole('heading', { level: 1, name: heading })).toBeInTheDocument()
    if (path === '/skills') {
      expect(screen.getByRole('heading', { name: proof })).toBeInTheDocument()
      expect(screen.getByRole('link', { name: /Embedded Development/ })).toHaveAttribute('href', '#embedded-development')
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

  test('renders a compact homepage with the six-page navigation and contact entry points', () => {
    renderAt('/')

    expect(screen.getByRole('heading', { level: 1, name: '侯宇杰' })).toBeInTheDocument()
    const navigation = screen.getByRole('navigation', { name: '主导航' })
    expect(within(navigation).getByRole('link', { name: '首页' })).toHaveAttribute(
      'aria-current',
      'page',
    )
    expect(within(navigation).getByRole('link', { name: '工程系统' })).toBeInTheDocument()
    expect(within(navigation).getByRole('link', { name: 'AI 工具流' })).toBeInTheDocument()
    expect(within(navigation).getByRole('link', { name: '技术能力' })).toBeInTheDocument()
    expect(within(navigation).getByRole('link', { name: '经历与成果' })).toBeInTheDocument()
    expect(within(navigation).getByRole('link', { name: '欢迎联系' })).toHaveAttribute(
      'href',
      '/contact',
    )
    expect(screen.getByRole('link', { name: '欢迎交流' })).toHaveAttribute('href', '/contact')
    expect(screen.getByRole('link', { name: '发送邮件' })).toHaveAttribute('href', '/contact')
    expect(screen.getByRole('link', { name: '邮件' })).toHaveAttribute('href', '/contact')
    expect(screen.getByRole('link', { name: '跳到正文' })).toBeInTheDocument()
    expect(document.querySelector('a[href^="mailto:"]')).not.toBeInTheDocument()
    expect(document.body).not.toHaveTextContent('18318032979')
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
    expect(main.getByText('核工程与核技术 & 创业管理双学位')).toBeInTheDocument()
    expect(main.getByText('机器人、控制、数字孪生与 AI 系统')).toBeInTheDocument()
    expect(main.getByText('Hyj032979')).toBeInTheDocument()
    expect(main.getByText('2110474083@qq.com')).toBeInTheDocument()
    expect(document.querySelector('a[href^="mailto:"]')).not.toBeInTheDocument()

    fireEvent.click(screen.getByRole('button', { name: '复制微信' }))

    await waitFor(() => expect(writeText).toHaveBeenCalledWith('Hyj032979'))
    expect(await screen.findByText('微信已复制')).toBeInTheDocument()
  })

  test('lists all eight engineering systems on the systems page', () => {
    renderAt('/systems')

    expect(screen.getByRole('heading', { level: 1, name: '工程系统' })).toBeInTheDocument()
    expect(screen.getByText('8 个项目 · 真实硬件 / 深度学习 / 系统集成')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /无人机-无人船协同自主系统/ })).toHaveAttribute(
      'href',
      '/systems/uav-usv',
    )
    expect(screen.getByRole('link', { name: /多通道热测量与控温仪/ })).toHaveAttribute(
      'href',
      '/systems/thermal-control',
    )
    expect(screen.getByRole('link', { name: /聚变托卡马克 VR 数字孪生/ })).toHaveAttribute(
      'href',
      '/systems/vr-digital-twin',
    )
    expect(
      screen.getByRole('link', { name: /EmoTender 情绪调酒机器人/ }),
    ).toHaveAttribute(
      'href',
      '/systems/emotender',
    )
    expect(
      screen.getByRole('link', { name: /iFocus：面向专注状态管理的 Physical AI 系统/ }),
    ).toHaveAttribute('href', '/systems/ifocus')
    expect(
      screen.getByRole('navigation', { name: '主导航' }).querySelector('[aria-current="page"]'),
    ).toHaveTextContent('工程系统')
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
    expect(
      publicLinks.compareDocumentPosition(boundary) & Node.DOCUMENT_POSITION_FOLLOWING,
    ).toBe(Node.DOCUMENT_POSITION_FOLLOWING)
  })

  test('places workflow repository and article links before project value', () => {
    renderAt('/ai-workflows/smart-schedule')

    const publicLinks = screen.getByRole('region', { name: '公开链接' })
    const value = screen.getByRole('heading', { level: 2, name: '项目价值' })
    expect(
      screen.getByRole('link', { name: '打开飞书智能日历表 GitHub 仓库' }),
    ).toHaveAttribute('href', 'https://github.com/houy99466-sketch/smart-schedule')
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
    for (const name of ['嵌入式开发', '规划与运动控制', '机器人系统集成', '视觉感知与深度学习', '交互与应用开发']) {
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
    fireEvent.click(screen.getByRole('link', { name: '论文信息与获奖证书' }))
    expect(screen.getByText('FEAI-20')).toBeInTheDocument()
    expect(screen.getByText('2026.11.04 录用')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: '查看研究方法' })).toHaveAttribute('href', '/systems/physics-residual-learning')
  })

  test('filters projects and restores the archive', () => {
    renderAt('/systems')
    fireEvent.click(screen.getByRole('button', { name: '机器人交互' }))
    expect(screen.getAllByRole('article')).toHaveLength(3)
    fireEvent.click(screen.getByRole('button', { name: '全部' }))
    expect(screen.getAllByRole('article')).toHaveLength(8)
  })

  test('shows the bilingual FEAI award and links to its evidence', () => {
    renderAt('/profile')
    expect(screen.getByText('FEAI 2026 优秀论文奖（三等奖）')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: '优秀论文奖证书' })).toHaveAttribute(
      'href',
      '/assets/feai-2026-award-certificate.jpg',
    )
    fireEvent.click(screen.getByRole('button', { name: 'English' }))
    expect(screen.getByText('FEAI 2026 Outstanding Paper Award (Third Prize)')).toBeInTheDocument()
    expect(screen.getByText('First author · December 12, 2026')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Presenting at FEAI 2026' })).toHaveAttribute(
      'href',
      '/assets/feai-2026-presentation.jpg',
    )
  })

  test('keeps education, honors, public contact, and portfolio download on the profile page', () => {
    renderAt('/profile')

    expect(screen.getByRole('heading', { level: 1, name: '经历与成果' })).toBeInTheDocument()
    expect(screen.getByText('中山大学')).toBeInTheDocument()
    expect(screen.getByText('创业管理辅修')).toBeInTheDocument()
    expect(screen.getByText(/Meritorious Winner/)).toBeInTheDocument()
    expect(
      screen.getByText('2026 年第六届全国大学生高电压与等离子体科技创新竞赛二等奖'),
    ).toBeInTheDocument()
    expect(screen.getByText('团队负责人')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: '发送邮件' })).toHaveAttribute('href', '/contact')
    expect(document.querySelector('a[href^="mailto:"]')).not.toBeInTheDocument()
    expect(screen.getByRole('link', { name: '下载中文作品集 PDF' })).toHaveAttribute(
      'href',
      '/downloads/Yujie_Hou_Selected_Projects_Portfolio_ZH.pdf',
    )
    expect(document.body).not.toHaveTextContent('18318032979')
  })
})
