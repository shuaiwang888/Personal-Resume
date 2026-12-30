import { useEffect, useState } from 'react'
import { ArrowUp, Check, Copy, Mail, Phone } from 'lucide-react'
import { contactChannels, profile } from '@/data/profile'
import { ResumeLink } from '@/components/ui/ResumeLink'
import { trackClick } from '@/lib/api'

export function Contact() {
  const [copied, setCopied] = useState('')
  useEffect(() => {
    if (!copied) return
    const timeout = setTimeout(() => setCopied(''), 2600)
    return () => clearTimeout(timeout)
  }, [copied])
  async function copy(id: string, value: string) {
    try {
      await navigator.clipboard.writeText(value)
      setCopied(id)
    } catch {
      setCopied('error')
    }
  }
  return (
    <footer id="contact">
      <div className="wrap">
        <div className="foot-inner">
          <div>
            <div className="section-head">
              <h2>
                联系我<span lang="en">Contact</span>
              </h2>
            </div>
            <div className="downloads">
              <ResumeLink section="contact" />
              <ResumeLink section="contact" archived />
            </div>
          </div>
          {contactChannels.length > 0 && (
            <div className="channels">
              {contactChannels.map((c) => (
                <div key={c.id}>
                  {c.id === 'email' ? <Mail size={18} /> : <Phone size={18} />}
                  <a
                    href={c.scheme + c.value}
                    onClick={() => trackClick({ type: 'cta_click', section: 'contact', label: c.id })}
                  >
                    {c.value}
                  </a>
                  <button
                    className="icon-btn"
                    aria-label={'复制' + c.label}
                    onClick={() => copy(c.id, c.value)}
                  >
                    {copied === c.id ? <Check size={17} /> : <Copy size={17} />}
                  </button>
                </div>
              ))}
              <span role="status">
                {copied === 'error' ? '请选中联系方式手动复制。' : copied ? '已复制' : ''}
              </span>
            </div>
          )}
        </div>
        <div className="foot-bottom">
          <span>
            © {new Date().getFullYear()} {profile.englishName}
          </span>
          <a href="#hero">
            返回顶部 <ArrowUp size={15} />
          </a>
        </div>
      </div>
    </footer>
  )
}
