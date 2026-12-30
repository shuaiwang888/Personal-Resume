import { Download } from 'lucide-react'
import { documents } from '@/data/profile'
import { trackClick } from '@/lib/api'

export function ResumeLink({ section, archived = false }: { section: string; archived?: boolean }) {
  const pdf = documents[archived ? 1 : 0]
  const version = archived ? '' : '?v=' + import.meta.env.RESUME_VERSION
  return (
    <a
      className={archived ? 'archived' : 'btn secondary-btn'}
      href={import.meta.env.BASE_URL + 'documents/' + pdf.file + version}
      download={pdf.name}
      onClick={() =>
        trackClick({ type: 'cta_click', section, label: archived ? 'resume_archive' : 'resume_pdf' })
      }
    >
      <Download size={archived ? 14 : 17} />
      {pdf.label}
    </a>
  )
}
