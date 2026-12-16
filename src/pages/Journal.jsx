import {useState,useRef,useEffect} from 'react'
import {Link,useParams} from 'react-router-dom'
import {ArrowUpRight, ArrowRight, ArrowLeft, Mail, X, Plus, Minus, FileText} from 'lucide-react'
import {useLanguage} from '../i18n/LanguageContext'
import {publicLinks as urls} from '../data/site'
import {getProfileData} from '../data/profile'
import data from '../data/studies.json'
import {SystemDetailPage} from './SystemDetailPage'

const dates=['2026 年 10 月至今','2026 年 4–10 月','2026 年 12 月','2026 年 1–12 月','2026 年 9–10 月','2025 年 1–12 月']
const order=[0,2,1,3,4,5]
const path=i=>'/systems/'+data[i].slug
const tags=['MuJoCo · reBot B601-RS · SO-ARM101 · B601-DM','ArduPilot · Jetson Orin Nano · Gazebo · SAC','AgileX PiPER × 2 · CAN · 3D scanning','HL-2A · ECE · Thomson scattering · PyTorch','Quest 3 · ESP32 · STM32F103','PT100 · PID · Python']
const photos={
 'physical-ai-hackathon-team':['香港 Physical AI 黑客松 · 和 iFocus 队友在工位旁','At our workbench · Hong Kong Physical AI Hackathon'],
 'ifocus-cover':['iFocus 团队 · K3 智算先鋒獎','iFocus team · K3 Intelligent Computing Prize'],
 innox:['云尺团队 · 深科创极客营松灵机器人赛道冠军','YunChi team · AgileX Track Champion, Geek Camp'],
 talk:['深科创 XDay · 在台上讲双臂扫描实验','Presenting our scanning experiments at XDay'],
 trophy:['松灵机器人赛道奖牌','AgileX track award'],
 team:['BoHack · 和队友们在装配项目海报前','BoHack · Our team and the assembly poster'],
 spacemit:['进迭时空开发者大会 · 展示 iFocus','Showing iFocus at SpacemiT DevCon'],
 opening:['小米集团黑客马拉松 · 开幕式','Opening day at the Xiaomi Hackathon'],
 extra:['号外！这回我们仨上了头版。','Breaking news! The three of us made the front page.']
}
function useIndex(){return Number(useLanguage().language==='en')}
function Gallery({items=['innox','team','spacemit','physical-ai-hackathon-team','ifocus-cover','opening','extra']}){
 const l=useIndex()
 return <div className="album">{items.map(n=><figure key={n} className={'shot-'+n}><Zoom src={'/assets/'+n+'.webp'} alt={photos[n][l]}/><figcaption>{photos[n][l]}</figcaption></figure>)}</div>
}
function Zoom({src,alt}){
 const ref=useRef(),l=useIndex()
 return <><button className="zoom" onClick={()=>ref.current.showModal()}><img src={src} loading="lazy" alt={alt}/></button>
 <dialog ref={ref} onClick={()=>ref.current.close()} aria-label={alt}><button aria-label={l?'Close':'关闭'}><X/></button><img loading="lazy" src={src} alt=""/><p>{alt}</p><a href={src} target="_blank" rel="noreferrer">{l?"Open full size":"查看大图"} ↗</a></dialog></>
}
function Film({i,full=false}){
 const ref=useRef(),l=useIndex()
 useEffect(()=>{
  if(full||!window.IntersectionObserver||window.matchMedia('(prefers-reduced-motion: reduce)').matches)return
  const v=ref.current
  const io=new IntersectionObserver(([e])=>{if(e.isIntersecting)v.play().catch(()=>{});else v.pause()},{threshold:.45})
  io.observe(v)
  return ()=>io.disconnect()
 },[full])
 const name=i===0?'bohack':'yunchi'
 return <figure><video muted playsInline controls loop={!full} preload="none" ref={ref} poster={'/assets/'+name+'.webp'} src={'/assets/'+name+(i===0&&!full?'-short':'')+'.mp4'}/>
 <figcaption>{i===0?(l?'BoHack 2026 · B601-DM assembly prototype':'BoHack 2026 · B601-DM 装配原型') : data[i].caption[l]}</figcaption></figure>
}
function Links(){
 const l=useIndex()
 return <div className="links"><a className="solid" href={urls.cv}><FileText size={17}/>{l?'View CV':'英文简历'} <ArrowUpRight size={16}/></a><a href={l?urls.portfolioEn:urls.portfolio}>{l?'Portfolio':'作品集'} <ArrowUpRight size={16}/></a><a href={urls.github}>GitHub <ArrowUpRight size={16}/></a><a href="mailto:houy99466@gmail.com"><Mail size={17}/>{l?'Email':'邮箱'}</a></div>
}
function Paper({full=false}){
 const l=useIndex()
 return <section className="paper-entry" id="paper-title">
 <Zoom src={full?'/assets/feai-2026-presentation.jpg':'/assets/physics-residual-framework.webp'} alt={full?'FEAI 2026':data[3].title[l]}/>
 <div><small>FEAI 2026 · {l?'Oral presentation':'口头报告'}</small>
 <h3>Electron Temperature Profile Inversion in the HL-2A Tokamak Using the Optically Thick Approximation for Electron Cyclotron Emission and a Residual Neural Network</h3>
 {full&&<p><b>FEAI-20</b> · <span>{l?"Accepted November 4, 2026":"2026.11.04 录用"}</span><br/>{l?"First author · December 12, 2026":"第一作者 · 2026 年 12 月 12 日"}</p>}<p><b>Yujie Hou</b>, Jian Chen, Zhibin Wang</p>
 <a className="blue" href="/assets/feai-2026-award-certificate.jpg">{l?'Outstanding Paper Award, Third Prize':'优秀论文奖（三等奖）'} ↗</a>
 {full&&<p>{l?'I trained a neural network to correct errors in a physical temperature estimate. On 3,844 held-out samples from one discharge, RMSE against IDA fell from 26.98 to 3.37 eV.':'我训练残差网络修正物理模型的温度估计。在同一次放电按时间留出的 3,844 个样本上，相对 IDA 的均方根误差从 26.98 eV 降至 3.37 eV。'}</p>}
 <Link className="readmore" to={full?path(3):'/publications'}>{full?(l?'Methods and results':'方法与结果'):(l?'Publication details':'查看论文详情')} <ArrowRight size={17}/></Link></div>
 </section>
}
export function Publications(){
 const l=useIndex()
 return <div className="wrap yj-page"><h1>{l?'Publications':'论文'}</h1><Paper full/></div>
}
const updates=[
 ['2026.12.12','在 FEAI 作第一作者口头报告，获优秀论文三等奖。','I presented my first-author paper at FEAI and received an Outstanding Paper Award (Third Prize).','/publications'],
 ['2026.12.06','云尺双臂扫描平台获得深科创极客营松灵机器人赛道冠军。','Our dual-arm scanner, YunChi, won the AgileX track at Shenzhen InnoX Geek Camp.',path(2)],
 ['2026.11','在 BoHack 将装配实验从仿真搬到真实机械臂上。','At BoHack, I moved from simulation to my first assembly trials on a real arm.',path(0)],
 ['2026.10','在进迭时空开发者大会展示 iFocus。','I showed iFocus at SpacemiT DevCon.','/systems/ifocus'],
 ['2026.08','EmoTender 获小米集团黑客马拉松高校赛区优秀奖。','EmoTender received a Merit Award in the university division of the Xiaomi Hackathon.','/systems/emotender']]
export function Home(){
 const l=useIndex(),[more,set]=useState(false)
 return <div className="wrap yj-page">
 <section className="intro-y"><div><small>{l?'Motion control & robot learning':'运动控制与机器人学习'}</small>
 <h1>{l?'Hi, I’m ':'你好，我是'}<span>{l?'Yujie Hou':'侯宇杰'}</span>{l?'.':'。'}</h1>
 <p>{l?'I’m an undergraduate at Sun Yat-sen University. I build controllers for robotic arms and autonomous boats.':'我在中山大学读本科，做过无人船的定点控制，也在实验室里让机械臂完成抓取与装配。'}</p>
 <p>{l?'I’m interested in how robots learn movements from demonstrations and use feedback to adjust them on the fly.':'我想研究机器人如何从示范中学习动作，又如何在执行时利用反馈，及时修正动作。'}</p><Links/></div>
 <figure><img src="/assets/portrait.webp" alt={l?'Yujie Hou at FEAI':'侯宇杰在 FEAI 会议现场'}/><figcaption>FEAI 2026 · {l?'Guangzhou':'广州'}</figcaption></figure></section>
 <section className="recent"><h2>{l?'Recent updates':'最近动态'}</h2><div>{updates.slice(0,more?5:3).map(a=><Link key={a[0]} to={a[3]}><time>{a[0]}</time><span>{a[l+1]}</span><ArrowUpRight size={16}/></Link>)}<button className="blue" aria-expanded={more} onClick={()=>set(!more)}>{more?<Minus size={16}/>:<Plus size={16}/>}{more?(l?'Show less':'收起'):(l?'Earlier updates':'更早动态')}</button></div></section>
 <section id="research"><div className="heading-y"><h2>{l?'Selected projects':'精选项目'}</h2><Link to="/systems">{l?'All projects':'全部项目'} →</Link></div>
 {order.slice(0,3).map(i=>{const d=data[i];return <article key={i}>
 {i===1?<figure><Zoom src={d.cover} alt={d.title[l]}/><figcaption>{d.caption[l]}</figcaption></figure>:<Film i={i}/>}
 <div><small>{l?d.date:dates[i]}</small><h3><Link to={path(i)}>{d.title[l]}</Link></h3><p>{d.question[l]}</p><p><strong>{d.metric}</strong> · {d.result[l]}</p><Link className="readmore" to={path(i)}>{l?'Explore project':'查看项目'} <ArrowRight size={17}/></Link></div></article>})}</section>
 <section><h2>{l?'Publication':'论文'}</h2><Paper/></section>
 <section id="beyond-the-lab"><h2>{l?'Beyond the lab':'实验室之外'}</h2><Gallery/></section></div>
}
export function Projects(){
 const l=useIndex(),[filter,set]=useState(0)
 return <div className="wrap yj-page"><h1>{l?'Projects':'项目'}</h1><div className="tabs-y">{[['全部','All'],['机器人','Robotics'],['科学计算与控制','Scientific computing & control'],['交互原型','Interaction']].map((p,j)=><button key={j} aria-pressed={filter===j} onClick={()=>set(j)}>{p[l]}</button>)}</div>
 <div className="projects-y">{order.filter(i=>!filter||filter===([3,5].includes(i)?2:1)).map(i=>{const d=data[i];return <Link key={i} to={path(i)}><img alt="" src={i===0?'/assets/bohack.webp':d.cover}/><h3>{d.title[l]} ↗</h3><p>{d.question[l]}</p></Link>})}
 {(!filter||filter===3)&&['emotender','ifocus'].map((n,i)=><Link key={n} to={'/systems/'+n}><img loading="lazy" alt="" src={'/assets/'+n+'-cover.webp'}/><h3>{i?'iFocus':'EmoTender'} ↗</h3><p>{i?(l?'A desk companion that notices distractions.':'通过多模态感知和动作反馈提醒用户回到任务。'):(l?'A robot that locates and serves a drink.':'从视觉定位饮品到根据用户位置调整递送动作。')}</p></Link>)}</div></div>
}
const notes=[
 ['已知坐标下的插装可以自动执行。工件移位时，我还得手动更新目标坐标。接下来我想研究，能否让机械臂从示范中学会根据当前观测修正动作。','Once I entered the coordinates, the arm could complete insertion. Moving the part meant updating those coordinates by hand. I want to learn corrections from demonstrations so the arm can respond to a shift during execution.'],
 ['把船开到一个航点和让它留在那里，是两个不同的控制问题。前者需要规划一条路，后者即使目标不变，也必须持续改变推力。','Getting to a waypoint and staying there turned out to be different problems. One needs a route. The other needs constantly changing thrust even though the goal stays fixed.'],
 ['第一次让两台机械臂同步启动时，我才发现，相机真正拍下画面的时刻同样值得测量。','Getting both arms to start together left another question open. When did the camera actually take the picture?'],
 ['在这个问题里，物理模型已经能解释一部分变化。我想知道在机器人控制中，能否同样让网络只学习剩下的偏差。','Here the physical model already explained some of the variation. I want to test whether a learned correction can play a similar role in robot control.'],
 ['我只是想戴上 VR 眼镜开一辆真的小车。试过重建整个房间后，我发现，转头时能立即看到车旁的东西，才是驾驶体验的关键。','I wanted to drive a real RC car from inside a VR headset. After reconstructing my room, I found that what mattered most was seeing around the car as soon as I turned my head.'],
 ['这是我第一次在实物上调反馈控制。风吹过石英棉时，曲线就会变化。只在一个温区里把参数调好，远远不够。','This was my first experience tuning feedback on hardware. A draft across the quartz wool could change the temperature trace, and gains that worked in one range could fail in another.']
]
export function Study(){
 const {slug}=useParams(), l=useIndex(), i=data.findIndex(x=>x.slug===slug), d=data[i]
 const [active,mark]=useState(0)
 useEffect(()=>{
  if(!d||!window.IntersectionObserver)return
  const io=new IntersectionObserver(entries=>{for(const e of entries)if(e.isIntersecting)mark(Number(e.target.dataset.index))},{rootMargin:'-12% 0px -58%'})
  document.querySelectorAll('[data-index]').forEach(n=>io.observe(n))
  return ()=>io.disconnect()
 },[d])
 if(!d)return <><SystemDetailPage/>{slug==='emotender'&&<div className="wrap yj-page"><Gallery items={['opening','extra']}/></div>}</>
 const next=order[(order.indexOf(i)+1)%order.length]
 return <div className="wrap yj-page study">
 <Link to="/systems" className="blue"><ArrowLeft size={17}/> {l?'Projects':'全部项目'}</Link>
 <h1>{d.title[l]}</h1><small>{l?d.date:dates[i]} / {d.role[l]}</small>
 <div className="opening-y"><div><h3>{d.question[l]}</h3><p>{d.intro[l]}</p><p className="stack-y">{tags[i]}</p>
 <div className="links"><a href={d.pdf[l]}>{l?'Project PDF':'项目 PDF'} ↗</a>{i===1&&<a href={urls.uavDemo}>{l?'Lake trial':'水面联调'} ↗</a>}{i===3&&<Link to="/publications">FEAI 2026 ↗</Link>}</div></div>
 {i===0||i===2?<Film i={i} full/>:<figure><Zoom src={d.cover} alt={d.title[l]}/><figcaption>{d.caption[l]}</figcaption></figure>}</div>
 <div className="result-y"><strong>{d.metric}</strong>{d.result[l]}</div>
 <div className="reader"><aside>{d.sections.map((s,j)=><a key={j} href={'#part-'+j} aria-current={active===j?'location':undefined}>{j===0?(l?'System architecture':'系统架构'):s.title[l]}</a>)}</aside>
 <div>{d.sections.map(({title,text,images},j)=><section key={j} id={'part-'+j} data-index={j}><small>0{j+1} / {j===0?(l?'System architecture':'系统架构'):(l?'Experiment':'实验')}</small><h2>{title[l]}</h2>
 <figure><div className={'grid-'+images.length}>{images.map((src,k)=><div key={src}><Zoom src={src} alt={title[l]+' · '+(k+1)}/>{images.length===12&&<small>{30*k}°</small>}{images.length===4&&<small>{(i===0?[14,34,58,65]:[6,23,40,59])[k]} s</small>}</div>)}</div><figcaption>{text[4][l]}</figcaption></figure>
 {[0,2].map(k=><div key={k}><h4>{text[k][l]}</h4><p>{text[k+1][l]}</p></div>)}</section>)}
 <section><h2>{l?'What stayed with me':'我的体会'}</h2><p>{notes[i][l]}</p>
 {i===0&&<Gallery items={['team']}/>}{i===2&&<><Gallery items={['innox','talk','trophy']}/><p className="stack-y">{l?'The slide counts 469 files archived on Dec 2–5, including calibration images. The 720 frames above come from six complete acquisition runs on Dec 6.':'路演页的 469 张为 12 月 2–5 日归档图像，含标定与调试图。上文 720 帧为 12 月 6 日六次完整采集的相机图像。'}</p></>}
 <Link className="readmore" to={path(next)}>{l?'Next':'下一个项目'} · {data[next].title[l]} →</Link></section></div></div></div>
}
export function About(){
 const l=useIndex(),{education,honors,profileSummary}=getProfileData(l?'en':'zh')
 return <div className="wrap yj-page about-y"><h1>{l?'About me':'关于我'}</h1><p>{profileSummary.description}</p><Links/>
 <section><h2>{l?'Education':'教育经历'}</h2>{education.map(e=><div key={e.institution}><h4>{e.institution}</h4><p>{e.program}<br/>{e.detail}</p></div>)}</section>
 <section><h2>{l?'How I got here':'我怎样走到机器人控制'}</h2>
 {[5,1,4,0].map(i=><div key={i}><h4><Link to={path(i)}>{data[i].title[l]} ↗</Link></h4><p>{notes[i][l]}</p></div>)}
 <div className="links"><Link to="/skills">{l?'Technical skills':'技术能力'} →</Link><Link to="/ai-workflows">{l?'AI workflows':'AI 工作流'} →</Link></div></section>
 <section><h2>{l?'Honors & awards':'荣誉与奖项'}</h2>{honors.map(h=><p key={h.title}>{h.title}{h.role&&<><br/><small>{h.role}</small></>}</p>)}</section><Paper full/></div>
}




