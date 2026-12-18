import { useEffect, useRef, useState } from 'react'
import { fabNote, meta, released } from '@/data'
import { Box, Camera, Download, Image } from 'lucide-react'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Main } from '@/components/layout/main'
import { SiteHeader } from '@/components/layout/site-header'

/**
 * KiCad 3D renders of the Rev A board, transparent background. Each WebP is
 * a 1200 px copy of the 3000 px PNG that "Full size" opens.
 */
const renders = [
  { id: 'top', label: 'Top', side: 'top side' },
  { id: 'top-angle', label: 'Top, angled', side: 'top side at an angle' },
  { id: 'bottom', label: 'Bottom', side: 'bottom side' },
  {
    id: 'bottom-angle',
    label: 'Bottom, angled',
    side: 'bottom side at an angle',
  },
] as const
const renderFile = (id: string) => `images/Render_AO-Horizon_RevA_${id}`
const renderSize = 1200

/**
 * Photo of the assembled Rev A board, top side (engineer, 2026-12-18). The
 * WebP is a 1200 px copy of the 2160 px JPG that "Full size" opens.
 */
const photoFile = 'images/Photo_AO-Horizon_RevA_top'
const photoSize = { width: 1200, height: 1216 }

const model = meta.boardModel

/**
 * Studio lighting for the 3D board: key, fill and rim lights above, and two
 * lights below for the bottom side. Made by `npm run env`
 * (scripts/make-env.ts).
 */
const lighting = 'env/studio.hdr'

/** The part of the model-viewer scene-graph API that fixMaterials uses. */
type ViewerMaterial = {
  setAlphaMode: (mode: 'OPAQUE' | 'MASK' | 'BLEND') => void
  pbrMetallicRoughness: {
    baseColorFactor: [number, number, number, number]
    setMetallicFactor: (v: number) => void
    setRoughnessFactor: (v: number) => void
  }
}

/**
 * The KiCad GLB sets only a base colour per material, so glTF reads every
 * material as rough metal (metallic 1, roughness 1), and the board, chips and
 * plastics all look grey and flat. Sort the materials by colour and give
 * each kind a plausible finish. The GLB file itself is not changed.
 *
 * KiCad also exports the silkscreen as translucent, like the solder mask.
 * Two blended layers are drawn in an order that changes with the view, so
 * from some angles the mask covered the silk and the text vanished. Silk ink
 * is opaque, so draw it opaque; the mask stays translucent over the copper.
 */
function fixMaterials(materials: ViewerMaterial[]) {
  // [metallic, roughness] per kind
  const finish = {
    mask: [0, 0.3], // green solder mask, translucent and glossy
    silk: [0, 0.8], // white silkscreen, translucent
    gold: [1, 0.3], // gold pins and pads
    tin: [1, 0.35], // tinned leads
    plastic: [0, 0.55], // board body, chip packages, housings
  } as const
  for (const m of materials) {
    const pbr = m.pbrMetallicRoughness
    const [r, g, b, a] = pbr.baseColorFactor
    const max = Math.max(r, g, b)
    const min = Math.min(r, g, b)
    const sat = max ? (max - min) / max : 0
    let kind: keyof typeof finish = 'plastic'
    if (a < 1 && g > r && g > b && max < 0.4) kind = 'mask'
    else if (a < 1 && min > 0.8) kind = 'silk'
    else if (sat > 0.45 && r > 0.6 && g > 0.35 && b < 0.45) kind = 'gold'
    else if (sat < 0.15 && max > 0.55 && max < 0.72) kind = 'tin'
    if (kind === 'silk') m.setAlphaMode('OPAQUE')
    pbr.setMetallicFactor(finish[kind][0])
    pbr.setRoughnessFactor(finish[kind][1])
  }
}

export function Showcase() {
  return (
    <>
      <SiteHeader title='Showcase' />
      <Main className='space-y-6'>
        <div>
          <h1 className='text-2xl font-bold tracking-tight'>Showcase</h1>
          <p className='text-muted-foreground'>
            The board in KiCad, and the assembled Rev A board.
          </p>
        </div>
        {model ? <BoardViewer /> : <NoModel />}
        <div className='grid gap-4 md:grid-cols-2'>
          <Renders />
          <Photo />
        </div>
      </Main>
    </>
  )
}

function BoardViewer() {
  const ref = useRef<HTMLElement>(null)
  const [state, setState] = useState<'loading' | 'ready' | 'error'>('loading')
  const [progress, setProgress] = useState(0)
  const src = `${import.meta.env.BASE_URL}${model!.file}`
  const mb = (model!.bytes / 1e6).toFixed(1)

  // The viewer (three.js) is loaded only on this page.
  useEffect(() => {
    import('@google/model-viewer').catch(() => setState('error'))
  }, [])

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const onProgress = (e: Event) =>
      setProgress(
        (e as CustomEvent<{ totalProgress: number }>).detail.totalProgress
      )
    const onLoad = () => {
      const viewer = el as HTMLElement & {
        model?: { materials: ViewerMaterial[] }
      }
      if (viewer.model) fixMaterials(viewer.model.materials)
      setState('ready')
    }
    const onError = () => setState('error')
    el.addEventListener('progress', onProgress)
    el.addEventListener('load', onLoad)
    el.addEventListener('error', onError)
    return () => {
      el.removeEventListener('progress', onProgress)
      el.removeEventListener('load', onLoad)
      el.removeEventListener('error', onError)
    }
  }, [])

  return (
    <Card className='gap-3 overflow-hidden'>
      <CardHeader className='flex flex-row flex-wrap items-start justify-between gap-2'>
        <div className='space-y-1'>
          <CardTitle className='flex items-center gap-2 text-base'>
            <Box className='size-4 text-primary' /> 3D board
          </CardTitle>
          <CardDescription>
            Board {meta.boardRevision} · exported {model!.date} from KiCad{' '}
            {meta.kicad} · {mb} MB. Drag to turn, scroll or pinch to zoom.
          </CardDescription>
        </div>
        <div className='flex items-center gap-2'>
          <span
            className={
              released
                ? 'rounded-md border border-status-decided/50 px-2 py-0.5 text-xs font-medium text-status-decided'
                : 'rounded-md border border-status-open/50 px-2 py-0.5 text-xs font-medium text-status-open'
            }
          >
            {meta.phase} layout · {fabNote}
          </span>
          <a
            href={src}
            download
            className='inline-flex items-center gap-1 rounded-md border px-2 py-0.5 text-xs hover:border-primary/60 hover:text-primary'
          >
            <Download className='size-3.5' /> GLB
          </a>
        </div>
      </CardHeader>
      <CardContent className='px-0'>
        <div className='relative h-[60vh] min-h-80 bg-[radial-gradient(ellipse_at_center,color-mix(in_oklab,var(--brand)_14%,transparent),transparent_70%)]'>
          <model-viewer
            ref={ref}
            src={src}
            alt='AeroOptix-Horizon flight controller PCB, 3D model from KiCad'
            camera-controls
            camera-orbit='30deg 55deg auto'
            min-camera-orbit='auto 0deg auto'
            max-camera-orbit='auto 180deg auto'
            touch-action='pan-y'
            interaction-prompt='none'
            shadow-intensity='1'
            shadow-softness='0.5'
            exposure='1'
            environment-image={`${import.meta.env.BASE_URL}${lighting}`}
            tone-mapping='neutral'
            style={{ width: '100%', height: '100%', background: 'transparent' }}
          />
          {state !== 'ready' && (
            <div className='pointer-events-none absolute inset-0 flex items-center justify-center'>
              <span className='rounded-md bg-background/80 px-3 py-1.5 text-sm text-muted-foreground'>
                {state === 'error'
                  ? 'The board model could not load.'
                  : `Loading board model… ${Math.round(progress * 100)} %`}
              </span>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  )
}

function Renders() {
  const base = import.meta.env.BASE_URL
  const [view, setView] = useState<(typeof renders)[number]['id']>('top')
  const r = renders.find((x) => x.id === view) ?? renders[0]
  const file = `${base}${renderFile(r.id)}`
  return (
    <Card className='gap-3 overflow-hidden'>
      <CardHeader className='flex flex-row flex-wrap items-start justify-between gap-2'>
        <div className='space-y-1'>
          <CardTitle className='flex items-center gap-2 text-base'>
            <Image className='size-4 text-primary' /> Renders
          </CardTitle>
          <CardDescription>
            Board {meta.boardRevision}, rendered in KiCad.
          </CardDescription>
        </div>
        <a
          href={`${file}.png`}
          target='_blank'
          rel='noreferrer'
          className='inline-flex items-center gap-1 rounded-md border px-2 py-0.5 text-xs hover:border-primary/60 hover:text-primary'
        >
          <Download className='size-3.5' /> Full size
        </a>
      </CardHeader>
      <CardContent className='space-y-3 px-0'>
        <div
          role='group'
          aria-label='Render view'
          className='flex flex-wrap gap-1.5 px-6'
        >
          {renders.map((x) => (
            <button
              key={x.id}
              type='button'
              aria-pressed={x.id === view}
              onClick={() => setView(x.id)}
              className='rounded-md border px-2 py-0.5 text-xs hover:border-primary/60 hover:text-primary aria-pressed:border-primary aria-pressed:bg-primary/15 aria-pressed:text-primary'
            >
              {x.label}
            </button>
          ))}
        </div>
        <img
          key={r.id}
          src={`${file}.webp`}
          width={renderSize}
          height={renderSize}
          loading='lazy'
          alt={`AeroOptix-Horizon flight controller PCB, ${r.side}, KiCad 3D render`}
          className='h-auto w-full'
        />
      </CardContent>
    </Card>
  )
}

function Photo() {
  const file = `${import.meta.env.BASE_URL}${photoFile}`
  return (
    <Card className='gap-3 overflow-hidden'>
      <CardHeader className='flex flex-row flex-wrap items-start justify-between gap-2'>
        <div className='space-y-1'>
          <CardTitle className='flex items-center gap-2 text-base'>
            <Camera className='size-4 text-primary' /> Assembled board
          </CardTitle>
          <CardDescription>
            Board {meta.boardRevision}, top side, after assembly. Bring-up
            passed.
          </CardDescription>
        </div>
        <a
          href={`${file}.jpg`}
          target='_blank'
          rel='noreferrer'
          className='inline-flex items-center gap-1 rounded-md border px-2 py-0.5 text-xs hover:border-primary/60 hover:text-primary'
        >
          <Download className='size-3.5' /> Full size
        </a>
      </CardHeader>
      <CardContent className='px-6'>
        <img
          src={`${file}.webp`}
          width={photoSize.width}
          height={photoSize.height}
          loading='lazy'
          alt='AeroOptix-Horizon flight controller, assembled Rev A board, top side, photo'
          className='h-auto w-full rounded-md'
        />
      </CardContent>
    </Card>
  )
}

function NoModel() {
  return (
    <Card className='border-dashed'>
      <CardHeader>
        <CardTitle className='flex items-center gap-2 text-base'>
          <Box className='size-4 text-primary' /> 3D board
        </CardTitle>
        <CardDescription>
          No board model yet. It appears here once a GLB is exported from KiCad
          into <code>web/public/models/</code>.
        </CardDescription>
      </CardHeader>
    </Card>
  )
}
