import { Flux } from '../components/Flux.jsx'
import { Research } from '../components/Research.jsx'
import { ArrowRight, GitBranch, Mail } from 'lucide-react'
import { Link } from 'react-router-dom'

import { ProjectPreview } from '../components/ProjectPreview.jsx'
import { getSiteMeta, publicLinks } from '../data/site.js'
import { getSystems } from '../data/systems.js'
import { getWorkflows } from '../data/workflows.js'
import { useLanguage } from '../i18n/LanguageContext.jsx'

export function HomePage() {
  const { language, copy } = useLanguage()
  const en = language === 'en'
  const siteMeta = getSiteMeta(language)
  const systems = getSystems(language)
  const workflows = getWorkflows(language)

  return (
    <>
      <section className="mast" aria-labelledby="home-title">
        <div className="shell mast-grid">
          <div className="bio">
            <p className="kicker">SUN YAT-SEN UNIVERSITY</p>
            <div className="name"><h1 id="home-title">{siteMeta.name}</h1><span>{en ? '侯宇杰' : 'Yujie Hou'}</span></div>
            <h2>{en ? 'Robotics & fusion research' : '机器人控制与聚变研究'}</h2>
            <p>{en ? 'I study nuclear engineering at Sun Yat-sen University. I build control systems for autonomous vessels and robots, and use deep learning to reconstruct plasma temperature profiles.' : '我是中山大学核工程与核技术专业本科生。我为无人船和机器人开发感知与控制系统，也用深度学习研究聚变等离子体诊断。'}</p>
            <div className="home-actions">
              <Link className="action action-primary" to="/systems">{copy.home.exploreSystems}<ArrowRight size={18}/></Link>
              <Link className="action action-ghost-light" to="/contact"><Mail size={17}/>{copy.home.welcome}</Link>
            </div>
          </div>
          <Flux />
        </div>
      </section>
      <Research />

      <section className="home-section shell" aria-labelledby="selected-systems-title">
        <div className="collection">
          <div><p className="kicker">02 &nbsp; / &nbsp; SELECTED WORK</p>
            <h2 id="selected-systems-title">{en ? 'Selected projects' : '精选工程项目'}</h2>
          </div>
          <Link className="read" to="/systems">{copy.home.publicCount}<ArrowRight size={18}/></Link>
        </div>
        <div className="project-preview-grid">
          {systems.filter(item => ['jingtuzhihang', 'quest-teleoperation', 'emotender', 'ifocus'].includes(item.slug)).map((system, index) => (
            <ProjectPreview system={system} priority={index < 2} key={system.slug} />
          ))}
        </div>
        <Link className="section-more" to="/systems">
          {copy.home.allSystems}
          <ArrowRight aria-hidden="true" size={18} />
        </Link>
      </section>

      <section className="workflow-band" aria-labelledby="workflow-band-title">
        <div className="shell">
          <div className="section-lead section-lead-dark">
            <div>
              <p className="eyebrow eyebrow-light">03 &nbsp; / &nbsp; AI WORKFLOWS</p>
              <h2 id="workflow-band-title">{en ? 'AI workflows' : 'AI 工具流'}</h2>
            </div>
            <p>{copy.home.workflowsDescription}</p>
          </div>
          <div className="workflow-home-list">
            {workflows.map((workflow) => (
              <Link to={`/ai-workflows/${workflow.slug}`} key={workflow.slug}>
                <span>{workflow.index}</span>
                <div>
                  <h3>{workflow.title}</h3>
                  <p>{workflow.tagline}</p>
                </div>
                <ArrowRight aria-hidden="true" size={20} />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="home-contact" aria-labelledby="home-contact-title">
        <div className="shell home-contact-layout">
          <div>
            <p className="eyebrow">Contact</p>
            <h2 id="home-contact-title">{copy.home.contactTitle}</h2>
          </div>
          <div className="home-contact-actions">
            <Link className="action action-primary" to="/contact">
              <Mail aria-hidden="true" size={18} />
              {copy.home.sendEmail}
            </Link>
            <a className="action action-outline" href={publicLinks.github} target="_blank" rel="noreferrer">
              <GitBranch aria-hidden="true" size={18} />
              {copy.home.viewGithub}
            </a>
          </div>
        </div>
      </section>
    </>
  )
}
