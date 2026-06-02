import { highlight } from '../constants'
import Reveal from '../components/Reveal'

const Highlight = () => {
  return (
    <section id="destaque" className="section-pad bg-canvas">
      <div className="max-container">
        <Reveal>
          <div className="relative overflow-hidden rounded-[32px] bg-ink px-8 py-14 text-white shadow-card sm:px-14 sm:py-16">
            {/* brilho de fundo */}
            <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-azure-500/30 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-24 left-10 h-72 w-72 rounded-full bg-azure-400/20 blur-3xl" />
            <div className="pointer-events-none absolute inset-0 bg-grid [background-size:40px_40px] opacity-[0.06]" />

            <div className="relative grid items-center gap-12 lg:grid-cols-[1fr_1.1fr]">
              <div>
                <span className="inline-flex items-center gap-2 text-[12.5px] font-semibold uppercase tracking-[0.22em] text-sky-mid">
                  <span className="h-1.5 w-1.5 rounded-full bg-azure-400" />
                  Reconhecimento
                </span>
                <h2 className="mt-5 font-display text-[34px] font-semibold leading-tight tracking-tightest sm:text-[46px]">
                  Prêmio {highlight.award}
                </h2>
                <p className="mt-5 max-w-md text-[16px] leading-relaxed text-sky-mid/85">
                  {highlight.description}
                </p>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div className="rounded-3xl border border-white/10 bg-white/[0.06] p-7 backdrop-blur-sm">
                  <p className="font-display text-[64px] font-semibold leading-none tracking-tightest text-white sm:text-[76px]">
                    {highlight.cr}
                  </p>
                  <p className="mt-2 text-sm text-sky-mid/80">
                    Coeficiente de rendimento, em uma escala até 10.
                  </p>
                </div>
                <div className="flex flex-col justify-between gap-6 rounded-3xl border border-white/10 bg-gradient-to-br from-azure-500/30 to-transparent p-7">
                  <p className="font-display text-[40px] font-semibold leading-none tracking-tightest sm:text-[48px]">
                    Top &gt; 9
                  </p>
                  <p className="text-sm text-sky-mid/85">
                    Média semestral acima de 9 — disciplina, constância e
                    comprometimento com a excelência.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

export default Highlight
