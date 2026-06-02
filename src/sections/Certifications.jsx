import { certifications } from '../constants'
import Reveal from '../components/Reveal'

const Certifications = () => {
  return (
    <section id="certificacoes" className="section-pad bg-white">
      <div className="max-container">
        <Reveal>
          <div className="max-w-2xl">
            <span className="eyebrow">
              <span className="h-1.5 w-1.5 rounded-full bg-azure-500" />
              Certificações
            </span>
            <h2 className="mt-5 font-display text-[34px] font-semibold leading-tight tracking-tightest text-ink sm:text-[44px]">
              Credenciais reconhecidas pela ANBIMA.
            </h2>
            <p className="mt-4 text-[17px] leading-relaxed text-slatey">
              Certificações ativas que comprovam a capacidade técnica para atuar
              no mercado financeiro com responsabilidade e ética.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {certifications.map((cert, i) => (
            <Reveal key={cert.code} delay={i * 120}>
              <article className="group relative h-full overflow-hidden rounded-3xl border border-sky-line bg-canvas p-8 transition-all duration-300 hover:-translate-y-1 hover:border-azure-500 hover:shadow-card">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-4">
                    <span className="grid h-14 w-14 place-items-center rounded-2xl bg-ink font-display text-lg font-semibold tracking-tightest text-white">
                      {cert.code.includes('-')
                        ? cert.code.split('-')[0]
                        : cert.code}
                    </span>
                    <div>
                      <p className="font-display text-2xl font-semibold tracking-tightest text-ink">
                        {cert.code}
                      </p>
                      <p className="text-sm text-slatey">{cert.issuer}</p>
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-[12px] font-semibold text-emerald-600 ring-1 ring-emerald-200">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                    {cert.status}
                  </span>
                </div>

                <p className="mt-6 font-display text-lg font-medium tracking-tightest text-ink">
                  {cert.name}
                </p>
                <p className="mt-3 text-[15px] leading-relaxed text-slatey">
                  {cert.description}
                </p>

                <div className="mt-6 flex items-center gap-2 border-t border-sky-line pt-5 text-[13px] text-slatey">
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none">
                    <path
                      d="M8 2v3M16 2v3M3.5 9.5h17M5 5h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Z"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                    />
                  </svg>
                  Obtida em {cert.obtained}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Certifications
