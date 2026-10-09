import { CameraIcon } from '@phosphor-icons/react'
import { useState } from 'react'
import { ago } from '../../lib/format'
import { snapshotUrl } from '../../lib/snapshots'

/** The latest camera photo of a printing printer, taken by the relay about once a minute. */
export function CameraSnapshot({ printerId, takenAt, now }: { printerId: string; takenAt: string; now: Date }) {
  const url = snapshotUrl(printerId, takenAt)
  const [failed, setFailed] = useState<string | null>(null)
  if (failed === url) return null
  return (
    <figure className="flex flex-col gap-2">
      <div className="overflow-hidden rounded-[16px] bg-tint-1 ring-1 ring-inset ring-hair">
        <img
          src={url}
          alt="Camera view of the print in progress"
          width={1280}
          height={720}
          decoding="async"
          onError={() => setFailed(url)}
          className="aspect-video w-full object-cover"
        />
      </div>
      <figcaption className="flex items-center gap-1.5 text-xs text-ink-3">
        <CameraIcon size={14} />
        Camera photo from {ago(new Date(takenAt), now)}
      </figcaption>
    </figure>
  )
}
