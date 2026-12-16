import { Cloud } from '../components/Motion.jsx'
import { Navigate, useParams } from 'react-router-dom'

import { DetailLayout, DetailSection } from '../components/DetailLayout.jsx'
import { FlowDiagram } from '../components/FlowDiagram.jsx'
import { PublicLinksSection } from '../components/PublicLinksSection.jsx'
import { ProjectGallery } from '../components/ProjectGallery.jsx'
import { RelatedLinks } from '../components/RelatedLinks.jsx'
import { getSystem, getSystems } from '../data/systems.js'
import { useLanguage } from '../i18n/LanguageContext.jsx'

const diagrams = new Set(["jingtuzhihang", "yunchi", "physics-residual-learning", "quest-teleoperation", "thermal-control"])

export function SystemDetailPage() {
  const { slug } = useParams()
  const { language, copy } = useLanguage()
  const system = getSystem(slug, language)

  if (!system) return <Navigate to="/systems" replace />

  const diagram = diagrams.has(system.slug) ? '/assets/architecture/' + system.slug + '.svg' : null
  const systems = getSystems(language)
  const related = systems.filter((item) => item.slug !== system.slug).slice(0, 2)

  return (
    <DetailLayout parentHref="/systems" parentLabel={copy.systemDetail.back} item={system}>
      <nav className="detail-toc" aria-label={copy.systemDetail.toc}>
        <a href="#challenge">{copy.systemDetail.tocItems[0]}</a>
        <a href="#architecture">{copy.systemDetail.tocItems[1]}</a>
        <a href="#contribution">{copy.systemDetail.tocItems[2]}</a>
        <a href="#evidence">{copy.systemDetail.tocItems[3]}</a>
      </nav>

      <DetailSection id="challenge" number="01" title={copy.systemDetail.challenge}>
        <p className="detail-lead">{system.challenge}</p>
        {slug === 'ifocus' && (
          <figure id="demo" className="ifocus-demo">
            <video
              controls
              playsInline
              preload="none"
              src="/assets/ifocus-demo.mp4"
              poster="/assets/ifocus-demo.webp"
              aria-label={language === 'zh' ? 'iFocus 香港黑客松现场演示' : 'iFocus demo at the Hong Kong Physical AI Hackathon'}
            />
            <figcaption>
              {language === 'zh'
                ? '香港 Physical AI 黑客松 · 在手机上设定任务，电脑判断当前操作是否偏离目标，机械臂通过表情和动作提醒用户。'
                : 'Hong Kong Physical AI Hackathon · The user sets a task on the phone. The PC checks whether their activity matches it, and the arm responds with expressions and gestures.'}
            </figcaption>
          </figure>
        )}
        <div className="outcome-line">
          <span>{copy.systemDetail.outcome}</span>
          <strong>{system.outcome}</strong>
        </div>
      </DetailSection>

      <DetailSection id="architecture" number="02" title={copy.systemDetail.architecture} tone="soft">
        {diagram ? (
          <figure className="architecture-figure">
            <a href={diagram} target="_blank" rel="noreferrer">
              <img src={diagram} alt={system.title + ' · ' + copy.systemDetail.architecture} loading="lazy" />
              <figcaption>{language === 'zh' ? '在新标签页查看完整架构图 ↗' : 'Open full-size diagram ↗'}</figcaption>
            </a>
          </figure>
        ) : (
          <FlowDiagram steps={system.flow} label={`${system.title}${copy.systemDetail.flowSuffix}`} />
        )}
        {system.architectureImage ? (
          <figure className="architecture-figure">
            <img src={system.architectureImage} alt={system.architectureAlt} loading="lazy" />
            <figcaption>{system.architectureAlt}</figcaption>
          </figure>
        ) : null}
        <h3 className="project-technology-label">{copy.systemDetail.stack}</h3>
        <div className="stack-line" aria-label={copy.systemDetail.stack}>
          {system.stack.map((item) => (
            <span key={item}>{item}</span>
          ))}
        </div>
        {system.platforms?.length ? (
          <>
            <h3 className="project-technology-label">{copy.systemDetail.platforms}</h3>
            <div className="stack-line" aria-label={copy.systemDetail.platforms}>
              {system.platforms.map((item) => (
                <span key={item}>{item}</span>
              ))}
            </div>
          </>
        ) : null}
        {slug === 'quest-teleoperation' && <Cloud en={language === 'en'} />}
        {['yunchi', 'jingtuzhihang'].includes(slug) && (
          <video
            className="casevideo"
            controls
            playsInline
            preload="none"
            poster={system.image}
            src={slug === 'yunchi' ? '/assets/yunchi.mp4' : '/assets/lake.mp4'}
          />
        )}
        <ProjectGallery images={system.gallery} />
      </DetailSection>

      <DetailSection id="contribution" number="03" title={copy.systemDetail.contribution}>
        <ol className="numbered-evidence">
          {system.contributions.map((item, index) => (
            <li key={item}>
              <span>0{index + 1}</span>
              <p>{item}</p>
            </li>
          ))}
        </ol>
      </DetailSection>

      <PublicLinksSection links={system.links} />

      <DetailSection id="evidence" number="04" title={copy.systemDetail.boundary} tone="ink">
        <div className="evidence-columns">
          <div>
            <h3>{copy.systemDetail.verified}</h3>
            <ul>
              {system.evidence.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          <div>
            <h3>{copy.systemDetail.limitations}</h3>
            <ul>
              {system.limitations.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </DetailSection>

      <RelatedLinks title={copy.systemDetail.related} items={related} basePath="/systems" />
    </DetailLayout>
  )
}
