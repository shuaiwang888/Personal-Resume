import { useEffect, useRef } from 'react'
import { Navbar } from '@/components/layout/Navbar'
import { Hero } from '@/components/hero/Hero'
import { Projects } from '@/components/projects/Projects'
import { WorkGallery } from '@/components/works/WorkGallery'
import { About } from '@/components/about/About'
import { Contact } from '@/components/contact/Contact'
import { useSectionImpression } from '@/hooks/useSectionImpression'
import { trackEvent } from '@/lib/api'

export default function App() {
  const loaded = useRef(false)
  useEffect(() => {
    if (loaded.current) return
    loaded.current = true
    trackEvent({ type: 'app_loaded' })
    // 首次从 PDF 或项目链接进入时，React 挂载后才有对应锚点。
    document.getElementById(location.hash.slice(1))?.scrollIntoView({ behavior: 'instant' })
  }, [])

  useSectionImpression('hero')
  useSectionImpression('projects')
  useSectionImpression('works')
  useSectionImpression('about')
  useSectionImpression('advantages')
  useSectionImpression('contact')

  return (
    <>
      <a className="skip" href="#main">
        跳到正文
      </a>
      <Navbar />
      <main id="main">
        <Hero />
        <Projects />
        <WorkGallery />
        <About />
      </main>
      <Contact />
    </>
  )
}
