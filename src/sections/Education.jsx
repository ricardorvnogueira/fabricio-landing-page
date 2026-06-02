import { education } from '../constants'
import Reveal from '../components/Reveal'

const Education = () => {
  return (
    <section id="formacao" className="section-pad bg-white">
      <div className="max-container grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
        <Reveal>
          <div>
            <span className="eyebrow">
              <span className="h-1.5 w-1.5 rounded-full bg-azure-500" />
              Formação
            </span>
            <h2 className="mt-5 font-display text-[34px] font-semibold leading-tight tracking-tightest text-ink sm:text-[44px]">
              Base acadêmica sólida.
            </h2>
          </div>
        </Reveal>

        <Reveal delay={120}>
          <div className="relative overflow-hidden rounded-3xl border border-sky-line bg-canvas p-8 sm:p-10">
            <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-sky-soft blur-2xl" />
            <div className="relative flex flex-col gap-6 sm:flex-row sm:items-start">
              <span className="grid h-16 w-16 shrink-0 place-items-center rounded-2xl bg-ink text-white">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M12 3 2 8l10 5 10-5-10-5Z"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M6 10.5V16c0 1.5 2.7 3 6 3s6-1.5 6-3v-5.5M22 8v5"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                  />
                </svg>
              </span>

              <div>
                <div className="flex flex-wrap items-center gap-3">
                  <h3 className="font-display text-2xl font-semibold tracking-tightest text-ink">
                    {education.institution}
                  </h3>
                  <span className="rounded-full bg-sky-soft px-3 py-1 text-[12px] font-semibold text-azure-700">
                    Premiado · Education Stars
                  </span>
                </div>
                <p className="mt-1 text-[17px] font-medium text-azure-600">
                  {education.course}
                </p>
                <p className="mt-4 text-[16px] leading-relaxed text-slatey">
                  {education.detail}
                </p>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

export default Education
