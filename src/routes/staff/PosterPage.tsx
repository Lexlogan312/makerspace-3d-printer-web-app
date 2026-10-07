import { PrinterIcon } from '@phosphor-icons/react'
import QRCode from 'qrcode'
import { useEffect, useState } from 'react'
import { Button, PageTitle } from '../../components/ui'
import { env } from '../../lib/env'

/** A printable door poster: a QR code that opens the live printer board. */
export default function PosterPage() {
  const url = env.siteUrl
  const [svg, setSvg] = useState<string>('')

  useEffect(() => {
    // Error correction "M" survives scuffed or slightly shiny print.
    void QRCode.toString(url, { type: 'svg', errorCorrectionLevel: 'M', margin: 0, color: { dark: '#111417', light: '#ffffff' } }).then(setSvg)
  }, [url])

  return (
    <>
      <div className="print:hidden">
        <PageTitle title="Door poster">
          <Button variant="primary" icon={<PrinterIcon size={16} />} onClick={() => window.print()}>
            Print poster
          </Button>
        </PageTitle>
        <p className="mt-2 max-w-[70ch] text-sm text-ink-2">
          Print this on letter paper and post it at the makerspace door and by the printers. The code opens{' '}
          <span className="font-mono text-ink">{url}</span>. Set the address with <span className="font-mono">VITE_SITE_URL</span> before printing.
        </p>
      </div>

      {/* The poster itself: fixed light colours so it prints the same in dark mode. */}
      <article
        aria-label="Poster preview"
        className="mx-auto flex aspect-[8.5/11] w-full max-w-[560px] flex-col items-center justify-between rounded-[var(--radius-tile)] bg-white p-[7%] text-[#111417] shadow-tile ring-1 ring-black/10 print:max-w-none print:rounded-none print:shadow-none print:ring-0"
      >
        <div className="flex w-full items-center justify-between">
          <span className="text-[clamp(0.7rem,2vw,0.95rem)] font-semibold">ONU Makerspace</span>
          <img src="/icon.svg" alt="" className="size-[clamp(1.75rem,6vw,2.75rem)] rounded-[8px]" />
        </div>
        <div className="flex flex-col items-center gap-[4%] text-center">
          <h1 className="text-[clamp(1.6rem,6.5vw,3rem)] font-semibold leading-[1.05] tracking-[-0.03em]">Is a printer open?</h1>
          <p className="max-w-[26ch] text-[clamp(0.85rem,2.6vw,1.2rem)] leading-snug text-[#3b4249]">
            Scan to see every 3D printer live: which are free, when prints finish, and what filament is loaded.
          </p>
        </div>
        <div className="w-[58%] rounded-[12px] bg-white p-[3%] ring-1 ring-black/10" dangerouslySetInnerHTML={{ __html: svg }} />
        <p className="font-mono text-[clamp(0.7rem,2.2vw,1rem)] text-[#3b4249]">{url.replace(/^https?:\/\//, '')}</p>
      </article>
    </>
  )
}
