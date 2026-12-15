import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'

import { PageIntro } from '../components/PageIntro.jsx'
import { getSkillGroups } from '../data/skills.js'
import { useLanguage } from '../i18n/LanguageContext.jsx'

export function SkillsPage() {
  const { language, copy } = useLanguage()
  const skillGroups = getSkillGroups(language)

  return (
    <>
      <PageIntro
        eyebrow="Technical Skills"
        title={copy.skillsPage.title}
        description={copy.skillsPage.description}
        aside={copy.skillsPage.aside}
      />

      <section className="shell skills-tree" aria-label={copy.skillsPage.treeLabel}>
        <nav className="skills-trunk" aria-label={copy.skillsPage.treeLabel}>
          {skillGroups.map(group => (
            <a href={'#' + group.id} key={group.id}>
              <span>{group.index}</span>{group.title}
            </a>
          ))}
        </nav>
        {skillGroups.map((group) => (
          <section id={group.id} className="skill-branch" aria-labelledby={`${group.id}-title`} key={group.id}>
            <div className="skill-branch-heading">
              <span>{group.index}</span>
              <div>
                <h2 id={`${group.id}-title`}>{group.title}</h2>
                <p>{group.description}</p>
              </div>
            </div>
            <div className="skill-layers">
              {group.layers.map((layer) => (
                <div className="skill-layer" key={layer.label}>
                  <h3>{layer.label}</h3>
                  <ul className="skill-nodes">
                    {layer.items.map((item) => <li key={item}>{item}</li>)}
                  </ul>
                </div>
              ))}
            </div>
            <div className="skill-evidence">
              <span>{copy.skillsPage.evidence}</span>
              {group.evidence.map((item) => (
                <Link to={item.href} key={item.href}>
                  {item.label}
                  <ArrowRight aria-hidden="true" size={16} />
                </Link>
              ))}
            </div>
          </section>
        ))}
      </section>
    </>
  )
}
