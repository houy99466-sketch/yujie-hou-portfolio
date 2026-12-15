import { useState } from 'react'
import { PageIntro } from '../components/PageIntro.jsx'
import { ProjectPreview } from '../components/ProjectPreview.jsx'
import { getSystems } from '../data/systems.js'
import { useLanguage } from '../i18n/LanguageContext.jsx'

const topics = [
  { zh: '全部', en: 'All' },
  {zh:'双臂协同',en:'Dual arms',slugs:['yunchi']},
  { zh: '自主系统', en: 'Autonomy', slugs: ['jingtuzhihang', 'uav-usv'] },
  { zh: '机器人交互', en: 'Robot interaction', slugs: ['quest-teleoperation', 'ifocus', 'emotender'] },
  { zh: '聚变与测控', en: 'Fusion & instrumentation', slugs: ['physics-residual-learning', 'thermal-control', 'vr-digital-twin'] },
]

export function SystemsPage() {
  const { language, copy } = useLanguage()
  const [topic, setTopic] = useState(topics[0])
  const systems = getSystems(language).filter(item => !topic.slugs || topic.slugs.includes(item.slug))

  return (
    <>
      <PageIntro
        eyebrow="Systems"
        title={copy.systemsPage.title}
        description={copy.systemsPage.description}
        aside={copy.systemsPage.aside}
      />
      <section className="shell archive-section" aria-label={copy.systemsPage.listLabel}>
        <div className="topics">
          {topics.map(item => (
            <button type="button" key={item.en} aria-pressed={item === topic} onClick={() => setTopic(item)}>
              {item[language]}
            </button>
          ))}
        </div>
        <div className="project-preview-grid project-preview-grid-wide">
          {systems.map((system, index) => (
            <ProjectPreview system={system} priority={index < 2} key={system.slug} />
          ))}
        </div>
      </section>
    </>
  )
}
