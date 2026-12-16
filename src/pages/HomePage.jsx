import { useEffect, useRef } from 'react'
import { ArrowUpRight, ArrowDown, ArrowRight, Download } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useLanguage } from '../i18n/LanguageContext.jsx'
import { Motion, Cloud } from '../components/Motion.jsx'
import { Flux } from '../components/Flux.jsx'
import { publicLinks } from '../data/site.js'
import { getSystems } from '../data/systems.js'

function Story({ en, project, index }) {
  const ref = useRef(null)
  useEffect(() => {
    if (!window.IntersectionObserver) return
    const ob = new IntersectionObserver(
      ([entry]) => {
        ref.current?.classList.toggle('arrived', entry.isIntersecting)
      },
      { threshold: 0.12 },
    )
    ob.observe(ref.current)
    return () => ob.disconnect()
  }, [])
  const t = (e, z) => (en ? e : z)
  const clip = ['yunchi', 'lake'][index]
  return (
    <article className="story" ref={ref}>
      <div className="footage">
        {clip ? (
          <video
            onPlay={(e) => {
              e.currentTarget.style.objectFit = 'contain'
            }}
            aria-label={index === 1 ? t('Air–sea coordination trial', '空海协同测试') : project.imageAlt}
            controls
            playsInline
            muted
            loop
            preload="none"
            poster={project.image}
            src={'/assets/' + clip + '.mp4'}
          />
        ) : (
          <Cloud en={en} />
        )}
      </div>
      <div>
        <div className="eyeline">
          0{index + 1} / {project.category}
        </div>
        <h3>{project.shortTitle}</h3>
        <p>{project.tagline}</p>
        <strong>{project.facts[0]}</strong>
        {index === 1 && (
          <small className="trial">
            {t('Video: air–sea coordination trial', '视频展示空海协同测试')}
          </small>
        )}
        <Link className="inklink" to={'/systems/' + project.slug}>
          {en ? 'Explore project' : '查看项目'} <ArrowUpRight />
        </Link>
      </div>
    </article>
  )
}

export function HomePage() {
  const { language } = useLanguage(),
    en = language === 'en'
  const t = (e, z) => (en ? e : z)
  const projects = getSystems(language).slice(0, 3)
  const time = useRef(null)
  useEffect(() => {
    if (!window.matchMedia) return
    const el = time.current
    const scroll = () => {
      const r = el.getBoundingClientRect()
      el.style.setProperty('--filled', Math.min(1, Math.max(0, (innerHeight * 0.76 - r.top) / r.height)))
    }
    scroll()
    window.addEventListener('scroll', scroll, { passive: true })
    return () => window.removeEventListener('scroll', scroll)
  }, [])
  return (
    <div className="folio">
      <div className="mast-run">
        <section className="launch">
          <div className="wrap stage">
            <div className="leadtext">
              <div className="eyeline">
                <i />
                {t('Yujie Hou  /  Sun Yat-sen University', '侯宇杰  /  中山大学')}
              </div>
              <h1>
                {en ? (
                  <>
                    From Motion <br />
                    Control to <br />
                    <em>
                      Embodied <br />
                      Intelligence.
                    </em>
                  </>
                ) : (
                  <>
                    从运动控制
                    <br />
                    走向<em>具身智能。</em>
                  </>
                )}
              </h1>
              <p>
                {t(
                  'I study how robots learn, execute and adjust their movements in the physical world.',
                  '我关注机器人如何在真实环境中学习、执行和调整动作。',
                )}
              </p>
              <div className="pair">
                <a className="primary" href="#research">
                  {t('Explore research', '研究方向')} <ArrowDown />
                </a>
                <a className="outline" href={publicLinks.cv} download>
                  {t('Download CV', '英文简历')} <Download />
                </a>
              </div>
            </div>
            <Motion en={en} />
          </div>
          <div className="wrap legend">
            <span>
              <ArrowDown size={15} /> {t('Scroll to move the arm', '滚动控制机械臂')}
            </span>
            <span>{t('Fig. 01   /   Kinematic simulation', '图 01   /   运动学示意')}</span>
          </div>
        </section>
      </div>
      <section className="wrap block" id="research">
        <div className="eyeline">{t('Research interests', '研究兴趣')}</div>
        <h2>{t('How do robots adapt to change?', '当环境发生变化，机器人如何调整动作？')}</h2>
        <div className="questions">
          {[
            [
              'thermal-control',
              t('Motion control', '运动控制'),
              t(
                'I started with feedback control for a thermal chamber, then tuned heading and speed controllers on a boat moving through currents.',
                '从温控腔体到水流中的无人船，我用传感器反馈调节加热功率、航向和速度。',
              ),
            ],
            [
              'jingtuzhihang',
              t('Robot learning', '机器人学习'),
              t(
                'I trained a policy to keep a boat on station. Now I want to study how a robot can correct a demonstrated action when an object shifts.',
                '我训练了无人船定点保持策略。现在我想研究工件移位时，机器人如何根据观测修正示教动作。',
              ),
            ],
            [
              'yunchi',
              t('Manipulation', '机器人操作'),
              t(
                'I work on translating task goals into reachable poses and timed movements for two arms sharing a workspace.',
                '我将任务目标转化为机械臂可达的位姿，并协调两台机械臂在同一工作空间中的运动时序。',
              ),
            ],
          ].map(([slug, title, desc]) => (
            <Link key={slug} to={'/systems/' + slug}>
              <h3>
                {title}
                <ArrowUpRight />
              </h3>
              <p>{desc}</p>
            </Link>
          ))}
        </div>
      </section>
      <section className="work" id="work">
        <div className="wrap block">
          <div className="eyeline">{t('Field notes / 2026', '实验记录 / 2026')}</div>
          <div className="titleline">
            <h2>{t('Selected work', '代表项目')}</h2>
            <Link to="/systems" className="inklink">
              {t('All projects', '全部项目')}
              <ArrowRight />
            </Link>
          </div>
          {projects.map((project, i) => (
            <Story key={project.slug} project={project} en={en} index={i} />
          ))}
        </div>
      </section>
      <section id="publications" className="night">
        <div className="wrap block journal">
          <Flux />
          <div>
            <div className="eyeline">{t('Publication / FEAI 2026', '论文 / FEAI 2026')}</div>
            <h2>{t('Learning the residual', '让网络学习物理模型的偏差')}</h2>
            <p>
              {t(
                'For the HL-2A tokamak, I trained a neural network to correct an electron temperature estimate derived from a physical model.',
                '我以电子回旋辐射的光学厚近似为基准，训练神经网络修正 HL-2A 托卡马克电子温度剖面的估计偏差。',
              )}
            </p>
            <div className="result">
              26.98 <ArrowRight /> 3.37 eV
            </div>
            <small>
              {t(
                'Test RMSE against IDA profiles, one discharge · baseline → residual model',
                '单次放电测试段相对 IDA 剖面的 RMSE · 固定基准 → 残差模型',
              )}
            </small>
            <p>
              {t(
                'First author · Outstanding Paper Award, Third Prize',
                '第一作者 · 优秀论文奖（三等奖）',
              )}
            </p>
            <Link className="inklink" to="/profile#paper-title">
              {t('Paper and certificate', '论文信息与获奖证书')} <ArrowUpRight />
            </Link>
          </div>
        </div>
      </section>
      <section className="wrap block trajectory">
        <div>
          <div className="eyeline">{t('Research journey', '研究经历')}</div>
          <h2>{t('From feedback to learning', '从反馈控制到学习策略')}</h2>
        </div>
        <div className="rail" ref={time}>
          {[
            [
              'thermal-control',
              t('Regulating temperature', '精密温控'),
              t('Can feedback limit overshoot while heating quickly?', '快速升温时如何抑制超调？'),
            ],
            [
              'jingtuzhihang',
              t('Holding position', '水面自主控制'),
              t(
                'Can a boat hold a waypoint in changing currents?',
                '水流变化时，无人船怎样留在目标位置？',
              ),
            ],
            [
              'quest-teleoperation',
              t('Translating human intent', '沉浸式遥操作'),
              t(
                'How can a camera move with the operator’s head?',
                '如何让车载相机跟随操作者的头部运动？',
              ),
            ],
            [
              'yunchi',
              t('Coordinating two arms', '双臂协同'),
              t(
                'Can two arms repeat a scan from precise viewpoints?',
                '双臂如何从指定视角重复执行扫描？',
              ),
            ],
            [
              '',
              t('Next question', '下一步'),
              t(
                'How can a policy adjust an action during assembly?',
                '装配时，策略如何根据实时反馈调整动作？',
              ),
            ],
          ].map(([slug, title, desc]) => (
            <div key={title}>
              <h3>{slug ? <Link to={'/systems/' + slug}>{title} ↗</Link> : title}</h3>
              <p>{desc}</p>
            </div>
          ))}
        </div>
      </section>
      <section className="wrap block recognition">
        <div className="eyeline">{t('Selected honors', '荣誉与活动')}</div>
        {[
          [
            '/systems/yunchi',
            t('AgileX Track Champion · Geek Camp', '深科创秋季极客营 · 松灵机器人赛道冠军'),
          ],
          [
            '/profile#paper-title',
            t('FEAI Outstanding Paper Award · Third Prize', 'FEAI 优秀论文奖 · 三等奖'),
          ],
          [
            '/systems/ifocus',
            t(
              'Hong Kong Physical AI Hackathon · K3 Award',
              '香港 Physical AI Hackathon · K3 智算先鋒獎',
            ),
          ],
          [
            '/systems/ifocus',
            t('Developer showcase · SpacemiT DevCon', '进迭时空开发者大会 · 开发者优秀作品展示'),
          ],
        ].map(([url, name]) => (
          <Link key={name} to={url}>
            <small>2026</small>
            {name}
            <ArrowUpRight />
          </Link>
        ))}
      </section>
      <div className="night">
        <div className="wrap block reach">
          <div className="eyeline">{t('Research opportunities', '科研合作')}</div>
          <h2>{t('Let’s work together.', '欢迎交流。')}</h2>
          <p>
            {t(
              'I’m looking for research assistant opportunities in robot learning, manipulation and control.',
              '我正在寻找机器人学习、操作与控制方向的科研助理机会。',
            )}
          </p>
          <div className="pair">
            <a className="primary" href="mailto:houy99466@gmail.com">
              houy99466@gmail.com <ArrowUpRight />
            </a>
            <a className="outline" href={publicLinks.github}>
              GitHub <ArrowUpRight />
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}
