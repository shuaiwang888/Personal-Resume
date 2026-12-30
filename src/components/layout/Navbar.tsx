import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, Menu, Moon, Sun, X } from 'lucide-react'
import { navLinks } from '@/data/nav'
import { profile } from '@/data/profile'

function ThemeButton() {
  const [dark, setDark] = useState(document.documentElement.dataset.theme === 'dark')
  useEffect(() => {
    const theme = dark ? 'dark' : 'light'
    document.documentElement.dataset.theme = theme
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute('content', dark ? '#0b1425' : '#ffffff')
    try {
      localStorage.setItem('resume-theme', theme)
    } catch {
      /* 仍在当前页面生效 */
    }
  }, [dark])
  const Icon = dark ? Sun : Moon
  const label = dark ? '切换到浅色模式' : '切换到深色模式'
  return (
    <button className="icon-btn" title={label} aria-label={label} onClick={() => setDark(!dark)}>
      <Icon size={19} />
    </button>
  )
}

export function Navbar() {
  const [active, setActive] = useState('hero')
  const [open, setOpen] = useState(false)
  const menu = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!open) return
    const desktop = matchMedia('(min-width: 741px)')
    const reset = () => setOpen(false)
    desktop.addEventListener('change', reset)
    document.querySelector<HTMLElement>('#site-nav a')?.focus({ preventScroll: true })
    return () => desktop.removeEventListener('change', reset)
  }, [open])

  useEffect(() => {
    const sections = navLinks.map(({ id }) => document.getElementById(id)!)
    let frame = 0
    const update = () => {
      frame = 0
      const end = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2
      const current = sections.filter((s) => s.getBoundingClientRect().top <= window.innerHeight * 0.32)
      setActive(end ? 'contact' : current.at(-1)?.id || 'hero')
    }
    const queue = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }
    const observer = new ResizeObserver(queue)
    observer.observe(document.body)
    window.addEventListener('scroll', queue, { passive: true })
    window.addEventListener('resize', queue)
    update()
    return () => {
      observer.disconnect()
      window.removeEventListener('scroll', queue)
      window.removeEventListener('resize', queue)
      cancelAnimationFrame(frame)
    }
  }, [])

  function close() {
    setOpen(false)
  }
  return (
    <header
      className="topbar"
      onKeyDown={(e) => {
        if (open && e.key === 'Escape') {
          close()
          menu.current?.focus()
        }
      }}
      onBlur={(e) => {
        if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) close()
      }}
    >
      <div className="wrap nav-inner">
        <a className="brand" href="#hero" aria-label="返回首页" onClick={close}>
          <img src={import.meta.env.BASE_URL + 'favicon.svg'} alt="" width="39" height="32" />
          {profile.englishName}
        </a>
        <nav id="site-nav" className={open ? 'open' : ''} aria-label="主导航">
          {navLinks.slice(0, -1).map(({ id, label }) => (
            <a
              key={id}
              href={'#' + id}
              onClick={close}
              aria-current={active === id ? 'location' : undefined}
            >
              {label}
            </a>
          ))}
        </nav>
        <div className="nav-actions">
          <ThemeButton />
          <a className="btn main-btn" href="#contact" onClick={close}>
            {navLinks.at(-1)?.label} <ArrowUpRight size={16} />
          </a>
          <button
            className="icon-btn menu"
            ref={menu}
            aria-label={open ? '关闭导航' : '展开导航'}
            aria-expanded={open}
            aria-controls="site-nav"
            onClick={() => setOpen(!open)}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>
      {open && <div className="nav-shade" onClick={close} />}
    </header>
  )
}
