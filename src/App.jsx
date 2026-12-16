import {Home,About,Projects,Study,Publications} from './pages/Journal.jsx'
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'

import { ScrollManager } from './components/ScrollManager.jsx'
import { SiteLayout } from './components/SiteLayout.jsx'
import { LanguageProvider } from './i18n/LanguageContext.jsx'
import { ContactPage } from './pages/ContactPage.jsx'


import { SkillsPage } from './pages/SkillsPage.jsx'


import { WorkflowDetailPage } from './pages/WorkflowDetailPage.jsx'
import { WorkflowsPage } from './pages/WorkflowsPage.jsx'

export default function App() {
  return (
    <LanguageProvider>
      <BrowserRouter>
        <ScrollManager />
        <Routes>
          <Route element={<SiteLayout />}>
            <Route path="publications" element={<Publications />} /><Route index element={<Home />} />
            <Route path="systems" element={<Projects />} />
            <Route path="systems/:slug" element={<Study />} />
            <Route path="ai-workflows" element={<WorkflowsPage />} />
            <Route path="ai-workflows/:slug" element={<WorkflowDetailPage />} />
            <Route path="skills" element={<SkillsPage />} />
            <Route path="profile" element={<About />} />
            <Route path="contact" element={<ContactPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </LanguageProvider>
  )
}


