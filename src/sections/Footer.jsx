import { navLinks, profile } from '../constants'
import Monogram from '../components/Monogram'

const Footer = () => {
  return (
    <footer className="bg-ink text-white">
      <div className="max-container py-14">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
          {/* Marca */}
          <div>
            <div className="flex items-center gap-3">
              <Monogram size={46} />
              <div className="leading-tight">
                <p className="font-display text-lg font-semibold tracking-tightest">
                  {profile.name}
                </p>
                <p className="text-[12px] font-semibold uppercase tracking-[0.2em] text-sky-mid">
                  {profile.credential} · Investimentos
                </p>
              </div>
            </div>
            <p className="mt-5 max-w-xs text-[15px] leading-relaxed text-sky-mid/75">
              {profile.tagline}
            </p>
          </div>

          {/* Navegação */}
          <div>
            <p className="text-[12px] font-semibold uppercase tracking-[0.2em] text-sky-mid/70">
              Navegação
            </p>
            <ul className="mt-4 grid grid-cols-2 gap-2 text-[15px]">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sky-mid/85 transition-colors hover:text-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contato */}
          <div>
            <p className="text-[12px] font-semibold uppercase tracking-[0.2em] text-sky-mid/70">
              Contato
            </p>
            <ul className="mt-4 space-y-2 text-[15px]">
              <li>
                <a
                  href={`mailto:${profile.email}`}
                  className="text-sky-mid/85 transition-colors hover:text-white"
                >
                  {profile.email}
                </a>
              </li>
              <li>
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sky-mid/85 transition-colors hover:text-white"
                >
                  LinkedIn
                </a>
              </li>
              <li className="text-sky-mid/60">{profile.location}</li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-[13px] text-sky-mid/60 sm:flex-row">
          <p>
            © {profile.name}. Todos os direitos reservados.
          </p>
          <p>Landing page desenvolvida como trabalho acadêmico.</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
