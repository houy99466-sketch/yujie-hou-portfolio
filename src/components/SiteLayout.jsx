import {useState} from 'react'
import {Menu,X,ArrowUpRight} from 'lucide-react'
import {Link,NavLink,Outlet,useLocation} from 'react-router-dom'
import {publicLinks as urls} from '../data/site'
import {useLanguage} from '../i18n/LanguageContext'

export function SiteLayout(){
 const {language,setLanguage,copy}=useLanguage(), en=language==='en'
 const [open,toggle]=useState(false)
 const {pathname}=useLocation()
 const name=en?'Yujie Hou':'侯宇杰'
 return <div className="notebook">
 <a className="skip-link" href="#main-content">{copy.shell.skip}</a>
 <header className="topbar"><div className="wrap line-up">
 <Link className="brand" to="/" onClick={()=>toggle(false)}><svg width="32" height="32" viewBox="0 0 32 32" fill="none" aria-hidden="true"><path d="M2 9L13 20L22 5M13 20L10 29M20 18L29 18L26 28M29 18L31 10" stroke="currentColor" strokeWidth="3"/><circle cx="13" cy="20" r="4" fill="white" stroke="currentColor" strokeWidth="3"/></svg>{name}</Link>
 <nav aria-label={en?"Main navigation":"主导航"} className={open?'opened':''}>{[['/','首页','Home'],['/systems','项目','Projects'],['/publications','论文','Publications'],['/profile','关于我','About']].map(([path,zh,eng])=><NavLink key={path} to={path} onClick={()=>toggle(false)}>{en?eng:zh}</NavLink>)}
 <a href={urls.cv} aria-label={en?'Download CV':'下载简历'}>{en?'CV':'简历'} <ArrowUpRight size={15}/></a></nav>
 <div className="langs">{['en','zh'].map(l=><button key={l} aria-pressed={l===language} onClick={()=>{setLanguage(l);toggle(false)}}>{l==='en'?'EN':'中文'}</button>)}</div>
 <button className="hamb" aria-label={en?'Menu':'菜单'} aria-expanded={open} onClick={()=>toggle(!open)}>{open?<X/>:<Menu/>}</button>
 </div></header>
 <main key={pathname} id="main-content" tabIndex="-1"><Outlet/></main>
 <footer className="wrap endbar"><b>© 2026 {name}</b><Link to="/contact">{en?'Contact':'联系我'}</Link><a href="mailto:houy99466@gmail.com">houy99466@gmail.com</a><a href={urls.github}>GitHub ↗</a></footer>
 </div>
}

