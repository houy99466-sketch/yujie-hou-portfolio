import { ArrowUpRight, Award } from 'lucide-react'
import { Link } from 'react-router-dom'
import { getProfileData } from '../data/profile.js'
import { useLanguage } from '../i18n/LanguageContext.jsx'

export function Research({ full = false }) {
  const { language } = useLanguage()
  const en = language === 'en'
  const paper = getProfileData(language).honors.find(item => item.paperId === 'FEAI-20')
  const [certificate, talk] = paper.media
  return (
    <section className="paper shell" aria-labelledby="paper-title">
      <div className="paper-info">
        <p className="kicker">01 &nbsp; / &nbsp; FEATURED RESEARCH</p>
        <h2 id="paper-title">{en ? 'Electron temperature inversion in HL-2A' : <>HL-2A 托卡马克<wbr/><span>电子温度剖面反演</span></>}</h2>
        <a className="prize" href={certificate.src} aria-label={certificate.label}>
          <Award size={20}/><strong>{paper.title}</strong><ArrowUpRight size={16}/>
        </a>
        <p>{en ? 'I used an optically thick approximation for electron cyclotron emission as a baseline and trained a residual network to correct it.' : '我用电子回旋辐射的光学厚近似估算温度，再训练残差神经网络修正偏差，重建等离子体电子温度剖面。'}</p>
        {full && <>
          <h3 lang="en">Electron temperature profile inversion in the HL-2A tokamak using the optically thick approximation for electron cyclotron emission and a residual neural network</h3>
          <p><strong>Yujie Hou</strong>, Jian Chen, Zhibin Wang</p>
          <p>2026 International Conference on Future Energy and Artificial Intelligence · <span>{paper.paperId}</span></p>
          <a className="paper-proof" href={certificate.src}><img loading="lazy" src={certificate.src} alt=""/>{en ? 'View award certificate' : '查看获奖证书'} <ArrowUpRight size={16}/></a>
        </>}
        <div className="dates">{en ? 'Accepted November 4, 2026' : '2026.11.04 录用'}<span>{paper.role}</span></div>
        <Link className="read" to={full ? '/systems/physics-residual-learning' : '/profile'}>
          {full ? (en ? 'Explore the method' : '查看研究方法') : (en ? 'Paper and certificate' : '论文信息与获奖证书')} <ArrowUpRight size={18}/>
        </Link>
      </div>
      <a className="talk" href={talk.src} aria-label={talk.label}>
        <img src={talk.src} alt={talk.label}/>
        <span>{talk.label} <ArrowUpRight size={17}/></span>
      </a>
    </section>
  )
}
