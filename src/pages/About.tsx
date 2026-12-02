import { Link } from 'react-router-dom'
import { OfflineStatus } from '../components/OfflineStatus'
import { ReportProblem } from '../components/ReportProblem'
import { useT } from '../i18n'
import { usePageMeta } from '../lib/pageMeta'
import { SITE_NAME } from '../site'

/** About and privacy: states plainly what the arcade stores and what it sends. */
export function About() {
  const { t } = useT()
  usePageMeta(`About and privacy | ${SITE_NAME}`, 'What GoVibeArcade stores on your device, what it sends to a server, and what it never collects.', '/about')
  return (
    <main id="main" className="info-page">
      <p className="eyebrow">{t('ab.eyebrow')}</p>
      <h1>{t('ab.h1')}</h1>
      <p>{SITE_NAME} {t('ab.intro')}</p>

      <h2>{t('ab.dev.h')}</h2>
      <p>{t('ab.dev.p')}</p>

      <h2>{t('ab.srv.h')}</h2>
      <p>{t('ab.srv.p')}</p>

      <h2>{t('ab.off.h')}</h2>
      <OfflineStatus />
      <p>{t('ab.off.p')}</p>

      <h2>{t('ab.money.h')}</h2>
      <p>{t('ab.money.p')}</p>

      <ReportProblem />

      <p><Link to="/">{t('ab.back')}</Link></p>
    </main>
  )
}
