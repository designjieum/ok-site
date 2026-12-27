import { CASES } from '@/lib/content'
import { RevealImage } from '@/components/ui/RevealImage'

type Item = (typeof CASES.items)[number]

function Slot({ label, file }: { label: string; file: string }) {
  return (
    <div className="relative flex aspect-[4/3] items-center justify-center border border-dashed border-surface/25 bp-grid text-surface">
      <span className="absolute top-3 left-3 font-mono text-[11px] leading-none tracking-[0.12em] text-mint">{label}</span>
      <span className="px-4 text-center font-mono text-[11px] leading-[1.5] break-all text-surface/45">{file.split('/').pop()}</span>
    </div>
  )
}

function CaseRow({ c, flip }: { c: Item; flip: boolean }) {
  const s = CASES.steps
  return (
    <article className="grid gap-8 border-t border-surface/15 pt-10 lg:grid-cols-12 lg:gap-12 lg:pt-14">
      <div className={`grid grid-cols-2 gap-3 lg:col-span-7 ${flip ? 'lg:order-2' : ''}`}>
        {c.ready ? (
          <>
            {[c.before, c.after].map((src, i) => (
              <div key={src} className="relative">
                <RevealImage src={src} alt={`${c.place} ${CASES.photoLabels[i]}`} className="aspect-[4/3]" delay={i * 0.12} />
                <span
                  aria-hidden="true"
                  className={`absolute top-0 left-0 px-3 py-2 text-[13px] leading-none font-semibold ${i === 1 ? 'bg-mint text-ink' : 'bg-ink text-surface'}`}
                >
                  {CASES.photoLabels[i]}
                </span>
              </div>
            ))}
          </>
        ) : (
          <>
            <Slot label="BEFORE" file={c.before} />
            <Slot label="AFTER" file={c.after} />
          </>
        )}
      </div>

      <div className={`lg:col-span-5 ${flip ? 'lg:order-1' : ''}`}>
        <p className="font-mono text-[13px] leading-none tracking-[0.1em] text-mint">{c.no}</p>
        <h3 className="mt-4 text-[22px] leading-[1.35] font-bold tracking-[-0.02em] break-keep text-balance md:text-[26px]">{c.place}</h3>
        {/* 증상 → 원인 → 해결을 배관 한 줄로 잇는다 */}
        <ol className="relative mt-6 space-y-6 pl-8 before:absolute before:top-2 before:bottom-2 before:left-[7px] before:w-[3px] before:bg-blue">
          {[c.symptom, c.cause, c.fix].map((text, i) => (
            <li key={i} className="relative">
              <span
                aria-hidden="true"
                className={`absolute top-[3px] -left-8 h-[17px] w-[17px] border-2 ${i === 2 ? 'border-mint bg-mint' : 'border-blue bg-ink'}`}
              />
              <span className="block text-[13px] leading-none font-semibold tracking-[0.04em] text-surface/55">{s[i]}</span>
              <span className="mt-2 block text-[17px] leading-[1.55] break-keep text-pretty">{text}</span>
            </li>
          ))}
        </ol>
      </div>
    </article>
  )
}

export function Cases() {
  const c = CASES
  const g = c.gallery
  return (
    <section id="cases" aria-labelledby="cases-title" className="overflow-hidden bg-ink text-surface">
      <div className="mx-auto max-w-[1280px] px-5 pt-24 md:px-10 md:pt-32">
        <h2 id="cases-title" className="text-[clamp(30px,4vw,52px)] leading-[1.22] font-extrabold tracking-[-0.03em] break-keep">
          {c.title}
        </h2>
        <p className="mt-4 max-w-[30em] text-[17px] leading-[1.65] text-surface/70 break-keep text-pretty">{c.sub}</p>

        <div className="mt-12 space-y-12 md:mt-16 lg:space-y-16">
          {c.items.map((item, i) => (
            <CaseRow key={item.no} c={item} flip={i % 2 === 1} />
          ))}
        </div>
      </div>

      {/* 현장 기록: 흐르는 사진 띠 */}
      <div className="mt-24 border-t border-surface/15 pt-10 pb-24 md:mt-32 md:pb-32">
        <div className="mx-auto flex max-w-[1280px] flex-wrap items-baseline justify-between gap-2 px-5 md:px-10">
          <h3 className="text-[20px] leading-none font-bold">{c.galleryTitle}</h3>
          <p className="text-[15px] leading-none text-surface/60">
            {c.galleryNote}
          </p>
        </div>
        <div className="marquee mt-8" role="region" aria-label={c.galleryTitle} tabIndex={0}>
          <div className="marquee-track">
            {[0, 1].map((dup) => (
              <ul key={dup} className="flex shrink-0 gap-3 pr-3" aria-hidden={dup === 1 || undefined}>
                {g.map((p) => (
                  <li key={p.src} className="w-[220px] shrink-0 md:w-[280px]">
                    <figure className="group">
                      <div className="aspect-[4/3] overflow-hidden bg-surface/5">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={p.src}
                          alt={dup === 1 ? '' : p.alt}
                          width={800}
                          height={600}
                          loading="lazy"
                          decoding="async"
                          className="h-full w-full object-cover saturate-[0.7] transition-[filter,transform] duration-400 ease-snap group-hover:scale-[1.03] group-hover:saturate-100"
                        />
                      </div>
                      <figcaption className="mt-3 text-[14px] leading-none text-surface/70">{p.tag}</figcaption>
                    </figure>
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
