import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useT } from '../i18n'
import { usePageMeta } from '../lib/pageMeta'

/** Shown for any address the arcade does not have. Tells search engines not to index it. */
export function NotFound() {
  const { t } = useT()
  usePageMeta('Page not found | GoVibeArcade', 'This page does not exist.', '/')
  useEffect(() => {
    const meta = document.createElement('meta')
    meta.name = 'robots'
    meta.content = 'noindex'
    document.head.appendChild(meta)
    return () => meta.remove()
  }, [])
  return (
    <main id="main" className="info-page">
      <p className="eyebrow">{t('nf.eyebrow')}</p>
      <h1>{t('nf.h1')}</h1>
      <p>{t('nf.p')}</p>
      <p>
        <Link className="primary-btn" to="/">{t('ab.back')}</Link>
      </p>
    </main>
  )
}
