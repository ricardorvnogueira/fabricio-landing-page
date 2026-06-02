import { profile } from '../constants'
import Reveal from '../components/Reveal'

const Contact = () => {
  return (
    <section id="contato" className="section-pad bg-canvas">
      <div className="max-container">
        <Reveal>
          <div className="relative overflow-hidden rounded-[32px] bg-gradient-to-br from-azure-600 to-ink px-8 py-16 text-center text-white shadow-card sm:px-16 sm:py-20">
            <div className="pointer-events-none absolute inset-0 bg-grid [background-size:40px_40px] opacity-[0.08]" />
            <div className="pointer-events-none absolute -left-16 top-0 h-64 w-64 rounded-full bg-white/10 blur-3xl" />

            <div className="relative mx-auto max-w-2xl">
              <span className="inline-flex items-center gap-2 text-[12.5px] font-semibold uppercase tracking-[0.22em] text-sky-mid">
                <span className="h-1.5 w-1.5 rounded-full bg-white" />
                Vamos conversar
              </span>
              <h2 className="mt-5 font-display text-[36px] font-semibold leading-tight tracking-tightest sm:text-[52px]">
                Pronto para construir seu futuro financeiro?
              </h2>
              <p className="mx-auto mt-5 max-w-xl text-[17px] leading-relaxed text-sky-mid/90">
                Vamos conversar sobre seus objetivos, perfil de investidor e as
                melhores estratégias para fazer seu patrimônio crescer com
                segurança.
              </p>

              <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
                <a
                  href={`mailto:${profile.email}`}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-7 py-3.5 text-[15px] font-semibold text-ink transition-all duration-300 hover:-translate-y-0.5 hover:bg-sky-soft"
                >
                  <svg width="17" height="17" viewBox="0 0 24 24" fill="none">
                    <path
                      d="M3 7l9 6 9-6M4 5h16a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1Z"
                      stroke="currentColor"
                      strokeWidth="1.7"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  {profile.email}
                </a>
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-white/40 px-7 py-3.5 text-[15px] font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-white/10"
                >
                  <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.12 20.45H3.55V9h3.57v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z" />
                  </svg>
                  LinkedIn
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

export default Contact
