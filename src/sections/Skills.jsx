import { skills } from '../constants'
import Reveal from '../components/Reveal'

const Skills = () => {
  return (
    <section id="competencias" className="section-pad bg-canvas">
      <div className="max-container">
        <Reveal>
          <div className="max-w-2xl">
            <span className="eyebrow">
              <span className="h-1.5 w-1.5 rounded-full bg-azure-500" />
              Competências
            </span>
            <h2 className="mt-5 font-display text-[34px] font-semibold leading-tight tracking-tightest text-ink sm:text-[44px]">
              Técnica analítica com habilidade de comunicação.
            </h2>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {skills.map((cat, i) => (
            <Reveal key={cat.group} delay={i * 120}>
              <div className="h-full rounded-3xl border border-sky-line bg-white p-8 shadow-soft">
                <div className="flex items-center gap-3">
                  <span className="grid h-9 w-9 place-items-center rounded-xl bg-sky-soft text-azure-600">
                    {i === 0 ? (
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                        <path
                          d="M4 20V10m5 10V4m5 16v-7m5 7V8"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                        />
                      </svg>
                    ) : (
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                        <path
                          d="M16 18a4 4 0 0 0-8 0M12 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6Zm8 7a3.5 3.5 0 0 0-5-3.2M4 18a3.5 3.5 0 0 1 5-3.2"
                          stroke="currentColor"
                          strokeWidth="1.8"
                          strokeLinecap="round"
                        />
                      </svg>
                    )}
                  </span>
                  <h3 className="font-display text-xl font-semibold tracking-tightest text-ink">
                    {cat.group}
                  </h3>
                </div>

                <ul className="mt-6 flex flex-wrap gap-2.5">
                  {cat.items.map((item) => (
                    <li key={item} className="chip">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Skills
