import { hobbies, musicFavorites } from '../../data'
import { SectionWrapper, SectionTitle } from '../ui/SectionWrapper'
import { Disc3, Music2 } from 'lucide-react'

export function HobbiesSection() {
  const equalizerHeights = [28, 56, 42, 68, 34, 78, 48, 60, 32, 72, 38, 54, 66, 44, 58, 76, 36, 62, 40, 50]

  return (
    <SectionWrapper id="hobbies" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <SectionTitle
          label="Hobbies"
          title="Di luar coding..."
          subtitle="Di luar pekerjaan."
        />

        <div className="grid md:grid-cols-2 gap-12">
          {/* Hobbies grid */}
          <div>
            <p className="font-mono text-xs text-accent tracking-[0.3em] uppercase mb-6">Aktivitas & Hobi</p>
            <div className="grid grid-cols-2 gap-3">
              {hobbies.map((hobby) => (
                <div
                  key={hobby.name}
                  className="glass rounded-xl p-4 border border-border/60 bg-surface/35 hover:border-accent/30 hover:-translate-y-0.5 transition-all duration-200 group"
                >
                  <div className="mb-3 h-px w-10 bg-gradient-to-r from-accent/70 to-transparent" aria-hidden="true" />
                  <h3 className="font-display font-semibold text-sm text-text group-hover:text-accent transition-colors">
                    {hobby.name}
                  </h3>
                  <p className="text-text-dim text-xs mt-0.5">{hobby.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Music */}
          <div>
            <div className="flex items-center gap-2 mb-6">
              <Disc3 size={15} className="text-accent" />
              <p className="font-mono text-xs text-accent tracking-widest uppercase">Musik Favorit</p>
              <span className="ml-auto rounded-full border border-accent/15 bg-accent/5 px-2.5 py-1 font-mono text-[9px] tracking-[0.12em] text-text-dim">
                {String(musicFavorites.length).padStart(2, '0')} TRACKS
              </span>
            </div>
            <div className="space-y-3">
              {musicFavorites.map((item, i) => (
                <div
                  key={`${item.title}-${item.artist}`}
                  className="music-track glass group relative flex items-center gap-4 rounded-2xl border border-border/60 bg-surface/35 p-4"
                >
                  <div
                    className="music-cover relative h-14 w-14 flex-shrink-0 overflow-hidden rounded-2xl border border-white/10 shadow-[0_16px_32px_rgba(0,0,0,0.28)]"
                    style={{
                      background: `linear-gradient(135deg, hsl(${205 + (i % 4) * 8}, 48%, 25%), hsl(${215 + (i % 4) * 6}, 42%, 12%))`,
                    }}
                  >
                    <div className="music-cover-glow absolute inset-0" aria-hidden="true" />
                    <div className="music-vinyl absolute inset-1.5 flex items-center justify-center rounded-full border border-white/20" aria-hidden="true">
                      <div className="music-vinyl-label flex h-7 w-7 items-center justify-center rounded-full border border-white/20 bg-[#101827]/80 shadow-[0_0_16px_rgba(138,190,255,0.2)]">
                        <Music2 size={15} className="text-white/90" />
                      </div>
                    </div>
                    <div className="pointer-events-none absolute inset-0 rounded-2xl bg-gradient-to-br from-white/15 via-transparent to-transparent" aria-hidden="true" />
                  </div>
                  <div className="relative z-10 min-w-0 flex-1">
                    <p className="truncate font-display text-sm font-semibold text-text transition-colors group-hover:text-accent">{item.title}</p>
                    <p className="mt-0.5 truncate text-xs text-text-dim">{item.artist}</p>
                    <div className="mt-2 flex min-w-0 items-center gap-2">
                      <span className="truncate rounded-full border border-white/10 bg-white/[0.035] px-2 py-0.5 text-[10px] text-text-dim">{item.genre}</span>
                      <span className="h-1 w-1 flex-shrink-0 rounded-full bg-accent/60" aria-hidden="true" />
                      <span className="truncate font-mono text-[10px] text-accent/80">{item.mood}</span>
                    </div>
                  </div>
                  <span className="relative z-10 self-start font-mono text-[10px] tracking-[0.12em] text-text-dim/60">{String(i + 1).padStart(2, '0')}</span>
                </div>
              ))}
            </div>

            {/* Equalizer bars decoration */}
            <div className="mt-6 flex items-end gap-1 h-8">
              {equalizerHeights.map((height, i) => (
                <div
                  key={i}
                  className="music-equalizer-bar flex-1 rounded-sm bg-gradient-to-t from-accent/30 to-accent/70"
                  style={{
                    height: `${height}%`,
                    animationDelay: `${i * 0.05}s`,
                    animationDuration: `${0.65 + (i % 5) * 0.12}s`,
                  }}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </SectionWrapper>
  )
}
