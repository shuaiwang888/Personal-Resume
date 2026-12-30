import { BriefcaseBusiness, GraduationCap, MapPin } from 'lucide-react'
import { profile } from '@/data/profile'

export function About() {
  return (
    <section className="section" id="about">
      <div className="wrap">
        <div className="section-head">
          <h2>
            个人履历<span lang="en">Background</span>
          </h2>
        </div>
        <div className="bio">
          <aside>
            <div className="portrait">
              <img
                src={import.meta.env.BASE_URL + 'avatar/avatar-256.webp'}
                alt={profile.name + '证件照'}
                loading="lazy"
                width="78"
                height="100"
              />
              <div>
                <h3>{profile.name}</h3>
                <p>{profile.role}</p>
                <small>
                  <MapPin size={14} />
                  {profile.location}
                </small>
              </div>
            </div>
            <div id="advantages">
              {profile.strengths.map(([title, text]) => (
                <div key={title}>
                  <b>{title}</b>
                  <p>{text}</p>
                </div>
              ))}
            </div>
          </aside>
          <div>
            <h3 className="bio-heading">
              <BriefcaseBusiness size={21} />
              工作经历
            </h3>
            <div className="timeline">
              {profile.experiences.map((job) => (
                <article key={job.company}>
                  <div className="time">
                    <span>{job.period}</span> · {job.location}
                  </div>
                  <h4>{job.company}</h4>
                  <b>{job.role}</b>
                  {job.bullets.map((text) => (
                    <p key={text}>{text}</p>
                  ))}
                </article>
              ))}
            </div>
            <h3 className="bio-heading">
              <GraduationCap size={22} />
              教育背景
            </h3>
            {profile.education.map((school) => (
              <div className="school" key={school.school}>
                <b>{school.school}</b>
                <span>
                  {school.major} · {school.degree}
                </span>
                <small>{school.period}</small>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
