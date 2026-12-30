import { ArrowDown, MapPin } from 'lucide-react'
import { profile } from '@/data/profile'
import { ResumeLink } from '@/components/ui/ResumeLink'

export function Hero() {
  return (
    <section id="hero" className="hero">
      <img
        className="landscape"
        src={import.meta.env.BASE_URL + 'landscape.webp'}
        alt=""
        width="2098"
        height="749"
        fetchPriority="high"
      />
      <div className="wrap">
        <div className="hero-copy">
          <div className="location">
            <MapPin size={15} />
            {profile.location} · {profile.country}
          </div>
          <h1>
            {profile.name}
            <span lang="en">{profile.englishName}</span>
          </h1>
          <p className="role">
            <strong>{profile.role}</strong>
            <span />
            {profile.field}
          </p>
          <p className="intro">{profile.intro}</p>
          <div className="hero-actions">
            <a className="btn main-btn" href="#projects">
              查看项目经历
              <ArrowDown size={17} />
            </a>
            <ResumeLink section="hero" />
          </div>
        </div>
      </div>
    </section>
  )
}
