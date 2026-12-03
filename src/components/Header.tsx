import { useEffect, useState } from 'react'
import ThemeToggle from './ThemeToggle'
import { Icon, Mark, container } from './ui'

const links = [
  { label: 'Como funciona', href: '#como-funciona' },
  { label: 'Teste a conta', href: '#simulador' },
  { label: 'Repúblicas', href: '#republicas' },
  { label: 'Pix', href: '#pix' },
  { label: 'Perguntas', href: '#perguntas' },
]

/** Qual seção está no meio da tela agora. Seções fora do menu (início, baixar) apagam o destaque. */
function useSecaoAtual() {
  const [ativo, setAtivo] = useState('')
  useEffect(() => {
    const secoes = document.querySelectorAll('main section[id]')
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setAtivo(`#${e.target.id}`)
      },
      // Uma faixa fina no meio da tela: só a seção que cruza o meio conta.
      { rootMargin: '-45% 0px -50% 0px' },
    )
    secoes.forEach((s) => io.observe(s))
    return () => io.disconnect()
  }, [])
  return ativo
}

export default function Header() {
  const [open, setOpen] = useState(false)
  const ativo = useSecaoAtual()

  return (
    <header className="sticky top-0 z-30 border-b border-line bg-bg/90 backdrop-blur-md">
      <div aria-hidden="true" className="progresso absolute inset-x-0 -bottom-px h-0.5 bg-acc" />
      <div className={`${container} flex h-[72px] items-center gap-6`}>
        <a href="#inicio" className="flex items-center gap-2.5 rounded-md text-[22px] font-semibold tracking-[-0.01em]">
          <Mark className="size-8" />
          Racha
        </a>

        <nav aria-label="Principal" className="ml-auto hidden lg:block">
          <ul className="flex gap-1">
            {links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  aria-current={ativo === l.href ? 'location' : undefined}
                  className="group relative block rounded-md px-3 py-2 text-base text-sub transition-colors duration-150 hover:bg-raised hover:text-ink aria-[current=location]:text-ink"
                >
                  {l.label}
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-3 -bottom-px h-0.5 origin-center scale-x-0 rounded-full bg-acc transition-transform duration-300 ease-soft group-aria-[current=location]:scale-x-100"
                  />
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="ml-auto flex items-center gap-2 lg:ml-0">
          <ThemeToggle />
          <a
            href="#baixar"
            className="hidden h-10 items-center rounded-lg bg-ink px-5 text-[15px] font-medium text-bg transition-opacity duration-150 hover:opacity-90 sm:inline-flex"
          >
            Baixar o app
          </a>
          <button
            type="button"
            className="grid size-9 place-items-center rounded-lg text-ink transition-colors duration-150 hover:bg-raised lg:hidden"
            aria-expanded={open}
            aria-controls="menu-celular"
            aria-label={open ? 'Fechar menu' : 'Abrir menu'}
            onClick={() => setOpen((o) => !o)}
          >
            <Icon name={open ? 'x' : 'menu'} className="size-5" />
          </button>
        </div>
      </div>

      {open && (
        <nav id="menu-celular" aria-label="Principal" className="border-t border-line lg:hidden">
          <ul className={`${container} grid gap-0.5 py-3`}>
            {links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="flex h-12 items-center rounded-lg px-3 text-base text-ink hover:bg-raised"
                >
                  {l.label}
                </a>
              </li>
            ))}
            <li className="pt-2 sm:hidden">
              <a
                href="#baixar"
                onClick={() => setOpen(false)}
                className="flex h-11 items-center justify-center rounded-lg bg-ink text-[15px] font-medium text-bg"
              >
                Baixar o app
              </a>
            </li>
          </ul>
        </nav>
      )}
    </header>
  )
}
