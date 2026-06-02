import { profile, stats } from '../constants'
import Reveal from '../components/Reveal'
import Monogram from '../components/Monogram'

const Hero = () => {
  return (
    <section
      id="topo"
      className="relative overflow-hidden bg-canvas bg-mesh pt-32 sm:pt-40"
    >
      {/* Grade fina de fundo */}
      <div className="pointer-events-none absolute inset-0 bg-grid [background-size:46px_46px] [mask-image:radial-gradient(80%_70%_at_50%_0%,#000_30%,transparent_75%)]" />

      <div className="max-container relative grid items-center gap-14 pb-24 lg:grid-cols-[1.05fr_0.95fr] lg:pb-32">
        {/* Coluna de texto */}
        <div>
          <Reveal>
            <span className="eyebrow">
              <span className="h-1.5 w-1.5 rounded-full bg-azure-500" />
              {profile.credential} · Certificação ANBIMA
            </span>
          </Reveal>

          <Reveal delay={80}>
            <h1 className="mt-6 font-display text-[44px] font-semibold leading-[1.02] tracking-tightest text-ink text-balance sm:text-[64px] lg:text-[72px]">
              {profile.tagline}
            </h1>
          </Reveal>

          <Reveal delay={160}>
            <p className="mt-7 max-w-xl text-[17px] leading-relaxed text-slatey">
              Olá, sou{' '}
              <span className="font-semibold text-ink">{profile.name}</span>.{' '}
              {profile.intro}
            </p>
          </Reveal>

          <Reveal delay={240}>
            <div className="mt-9 flex flex-wrap items-center gap-3">
              <a href="#contato" className="btn-primary">
                Vamos conversar
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M5 12h14m0 0-6-6m6 6-6 6"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </a>
              <a href="#certificacoes" className="btn-ghost">
                Ver certificações
              </a>
            </div>
          </Reveal>

          {/* Mini-estatísticas */}
          <Reveal delay={320}>
            <dl className="mt-12 grid max-w-lg grid-cols-3 gap-6 border-t border-sky-line pt-7">
              {stats.map((s) => (
                <div key={s.label}>
                  <dt className="font-display text-3xl font-semibold tracking-tightest text-azure-600">
                    {s.value}
                  </dt>
                  <dd className="mt-1 text-[12.5px] leading-snug text-slatey">
                    {s.label}
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>

        {/* Coluna visual */}
        <Reveal delay={200} className="relative">
          <div className="relative mx-auto max-w-md">
            {/* Card principal */}
            <div className="relative overflow-hidden rounded-[28px] border border-white/60 bg-white/70 p-7 shadow-card backdrop-blur-xl">
              <div className="flex items-center justify-between">
                <Monogram size={56} />
                <span className="rounded-full border border-sky-line bg-sky-soft px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-azure-700">
                  Currículo
                </span>
              </div>

              <div className="mt-6">
                <p className="font-display text-2xl font-semibold tracking-tightest text-ink">
                  {profile.name}
                </p>
                <p className="text-sm text-slatey">{profile.role}</p>
              </div>

              {/* Gráfico de tendência */}
              <div className="relative mt-6 h-40 w-full">
                <svg
                  viewBox="0 0 320 160"
                  className="h-full w-full"
                  preserveAspectRatio="none"
                >
                  <defs>
                    <linearGradient id="area" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0" stopColor="#3B82F6" stopOpacity="0.28" />
                      <stop offset="1" stopColor="#3B82F6" stopOpacity="0" />
                    </linearGradient>
                  </defs>
                  {/* linhas de grade */}
                  {[40, 80, 120].map((y) => (
                    <line
                      key={y}
                      x1="0"
                      y1={y}
                      x2="320"
                      y2={y}
                      stroke="#CBD9F2"
                      strokeWidth="1"
                      strokeDasharray="3 5"
                    />
                  ))}
                  {/* área */}
                  <path
                    d="M0,130 L45,118 L90,124 L135,92 L180,98 L225,60 L270,52 L320,22 L320,160 L0,160 Z"
                    fill="url(#area)"
                  />
                  {/* linha */}
                  <path
                    d="M0,130 L45,118 L90,124 L135,92 L180,98 L225,60 L270,52 L320,22"
                    fill="none"
                    stroke="#1D4ED8"
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    style={{
                      strokeDasharray: 560,
                      strokeDashoffset: 560,
                    }}
                    className="animate-drawline"
                  />
                  {/* ponto final */}
                  <circle cx="320" cy="22" r="5" fill="#1D4ED8" />
                  <circle cx="320" cy="22" r="9" fill="#1D4ED8" opacity="0.18" />
                </svg>
              </div>

              <div className="mt-5 flex items-center justify-between rounded-2xl bg-ink px-5 py-4 text-white">
                <div>
                  <p className="text-[11px] uppercase tracking-[0.18em] text-sky-mid/80">
                    Coeficiente de rendimento
                  </p>
                  <p className="font-display text-2xl font-semibold tracking-tightest">
                    9,4 / 10
                  </p>
                </div>
                <span className="rounded-full bg-azure-500 px-3 py-1 text-[11px] font-semibold">
                  Education Stars
                </span>
              </div>
            </div>

            {/* Selos flutuantes — fora das bordas do card, sem sobrepor conteúdo */}
            <div className="absolute -left-8 -top-8 hidden animate-floaty rounded-2xl border border-sky-line bg-white px-4 py-3 shadow-soft sm:block">
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-azure-600">
                ANBIMA
              </p>
              <p className="font-display text-lg font-semibold tracking-tightest text-ink">
                CEA
              </p>
            </div>
            <div
              className="absolute -right-7 top-2/3 hidden animate-floaty rounded-2xl border border-sky-line bg-white px-4 py-3 shadow-soft sm:block"
              style={{ animationDelay: '1.2s' }}
            >
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-azure-600">
                ANBIMA
              </p>
              <p className="font-display text-lg font-semibold tracking-tightest text-ink">
                CPA-10
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

export default Hero
