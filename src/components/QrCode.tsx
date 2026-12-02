import qrcode from 'qrcode-generator'
import { useMemo } from 'react'
import './qr.css'

/** A QR code drawn as inline SVG on a white card (scanners need dark on light with a clear border). Nothing is fetched. */
export function QrCode({ text, label }: { text: string; label: string }) {
  const svg = useMemo(() => {
    const qr = qrcode(0, 'M')
    qr.addData(text)
    qr.make()
    return qr.createSvgTag({ cellSize: 4, margin: 4, scalable: true })
  }, [text])
  return <div className="qr-code" role="img" aria-label={label} dangerouslySetInnerHTML={{ __html: svg }} />
}
