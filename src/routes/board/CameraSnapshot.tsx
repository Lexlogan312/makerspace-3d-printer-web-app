import { CameraIcon, PlayIcon } from '@phosphor-icons/react'
import { useEffect, useState } from 'react'
import { useNow } from '../../data/fleet'
import { isDemo } from '../../lib/env'
import { ago } from '../../lib/format'
import { snapshotUrl } from '../../lib/snapshots'

/** Photos this recent come from the fast refresh while someone watches. */
const LIVE_WITHIN_MS = 20_000

/**
 * The printer's latest camera photo. While the details are open the relay refreshes it every few
 * seconds; each new photo is loaded in the background and swapped in, so the view never flickers.
 * After a few minutes the live refresh pauses (see useWatchPrinter) until the viewer resumes it.
 */
export function CameraSnapshot({
  printerId,
  takenAt,
  paused = false,
  onResume,
}: {
  printerId: string
  takenAt: string
  paused?: boolean
  onResume?: () => void
}) {
  const now = useNow(1000)
  const url = snapshotUrl(printerId, takenAt)
  const [shown, setShown] = useState<string | null>(null)
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    let cancelled = false
    const img = new Image()
    img.onload = () => {
      if (!cancelled) {
        setShown(url)
        setFailed(false)
      }
    }
    img.onerror = () => !cancelled && setFailed(true)
    img.src = url
    return () => {
      cancelled = true
    }
  }, [url])

  if (failed && !shown) return null
  const age = now.getTime() - new Date(takenAt).getTime()
  const live = !isDemo() && !paused && age < LIVE_WITHIN_MS // the demo photo is a still illustration

  return (
    <figure className="flex flex-col gap-2">
      <div className="relative overflow-hidden rounded-[16px] bg-tint-1 ring-1 ring-inset ring-hair">
        {shown ? (
          <img src={shown} alt="Camera view of the printer's bed" width={1280} height={720} className="aspect-video w-full object-cover" />
        ) : (
          <div className="aspect-video w-full animate-pulse" aria-hidden="true" />
        )}
        {live && (
          <span className="glass glass-strong glass-blur absolute left-2.5 top-2.5 flex items-center gap-2 rounded-full px-2.5 py-1 text-xs font-semibold text-ink-2">
            <span className="live-pulse size-2 rounded-full bg-open" aria-hidden="true" />
            Live
          </span>
        )}
      </div>
      <figcaption className="flex min-h-8 flex-wrap items-center justify-between gap-x-3 gap-y-1 text-xs text-ink-3" aria-live="off">
        <span className="flex items-center gap-1.5">
          <CameraIcon size={14} />
          {isDemo()
            ? 'Demo picture, not a real camera photo'
            : paused
              ? `Live view paused. Photo from ${ago(new Date(takenAt), now)}`
              : live
                ? 'Updating every few seconds while you watch'
                : `Camera photo from ${ago(new Date(takenAt), now)}`}
        </span>
        {paused && onResume && (
          <button
            type="button"
            onClick={onResume}
            className="glass flex h-8 items-center gap-1.5 rounded-full px-3 text-xs font-semibold text-ink hover:bg-raise"
          >
            <PlayIcon size={12} weight="fill" />
            Resume live view
          </button>
        )}
      </figcaption>
    </figure>
  )
}
