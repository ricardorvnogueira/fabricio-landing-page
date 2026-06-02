import { profile } from '../constants'
import Reveal from '../components/Reveal'

const About = () => {
  return (
    <section id="sobre" className="section-pad bg-canvas">
      <div className="max-container grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
        <Reveal>
          <div className="lg:sticky lg:top-28">
            <span className="eyebrow">
              <span className="h-1.5 w-1.5 rounded-full bg-azure-500" />
              Sobre
            </span>
            <h2 className="mt-5 font-display text-[34px] font-semibold leading-tight tracking-tightest text-ink sm:text-[44px]">
              Disciplina e visão de longo prazo.
            </h2>
            <p className="mt-4 text-[15px] text-slatey">
              {profile.location}
            </p>
          </div>
        </Reveal>

        <Reveal delay={120}>
          <div className="space-y-6 text-[18px] leading-relaxed text-ink-700">
            <p>
              Sou{' '}
              <span className="font-semibold text-ink">
                estudante de Economia no Ibmec
              </span>{' '}
              e entusiasta de finanças, matemática financeira e planejamento
              financeiro. Acredito que boas decisões nascem da combinação entre
              análise rigorosa e clareza na comunicação.
            </p>

            <blockquote className="rounded-2xl border-l-4 border-azure-600 bg-white px-7 py-6 font-display text-[22px] font-medium leading-snug tracking-tightest text-ink shadow-soft sm:text-[26px]">
              “{profile.objective}”
            </blockquote>

            <p>
              Como{' '}
              <span className="font-semibold text-ink">
                Especialista em Investimentos certificado pela ANBIMA (CEA)
              </span>
              , estou habilitado para recomendar e estruturar produtos de
              investimento e prestar assessoria personalizada — sempre alinhando
              estratégia, perfil de risco e objetivos de cada cliente.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

export default About
