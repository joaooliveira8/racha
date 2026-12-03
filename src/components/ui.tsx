import { useEffect, type CSSProperties, type ReactNode } from 'react'

export const container = 'w-full px-5 sm:px-8 lg:px-12 xl:px-16'

type RevealKind = 'up' | 'fade' | 'left' | 'right' | 'scale' | 'print'

/**
 * Marca um elemento para entrar ao rolar. `step` escalona vizinhos (90 ms cada).
 * Não usar em elemento que já tem translate/rotate próprio: envolva num div.
 */
export function reveal(step = 0, kind: RevealKind = 'up') {
  return {
    'data-reveal': kind === 'up' ? '' : kind,
    style: { '--d': `${step * 90}ms` } as CSSProperties,
  }
}

/**
 * Um observador só para a página toda: marca data-shown quando o elemento entra na tela e para de olhar.
 * data-shown não é prop do React, então nenhum re-render apaga a marca.
 */
export function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll<HTMLElement>('[data-reveal]')
    if (!('IntersectionObserver' in window)) {
      els.forEach((el) => el.setAttribute('data-shown', ''))
      return
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue
          e.target.setAttribute('data-shown', '')
          io.unobserve(e.target)
        }
      },
      { rootMargin: '0px 0px -8% 0px' },
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])
}

const button =
  'inline-flex items-center justify-center gap-2 rounded-[10px] font-medium transition-[background-color,color,border-color,transform] duration-150 ease-soft active:scale-[0.98]'
export const buttonPrimary = `${button} h-[52px] px-6 text-[17px] bg-acc text-acc-ink hover:bg-acc-hover`
export const buttonSecondary = `${button} h-[52px] px-6 text-[17px] border border-line bg-card text-ink hover:border-ink/25`

export const sectionTitle =
  'font-medium tracking-[-0.025em] [font-stretch:86%] text-[38px] leading-[1.04] sm:text-[52px] xl:text-[60px]'
export const eyebrow = 'text-base font-medium text-sub'

/**
 * A marca do Racha: uma comanda rachada ao meio. A metade da direita desce um pouco,
 * e as linhas dos itens ficam desencontradas na rachadura. Mesma serrilha dos comprovantes da página.
 * O favicon (public/favicon.svg) usa este mesmo desenho, em papel sobre o verde do Pix.
 */
export function Mark({ className = 'size-6' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" fillRule="evenodd" aria-hidden="true">
      <path d="M3.5 3.5H11.9L10.3 8.5L12.3 12.5L10.7 20.5L9.8 21.8L8.8 20.5L7.8 21.8L6.8 20.5L5.8 21.8L4.8 20.5L3.5 21.6ZM5.6 6.6V7.8H9.4V6.6ZM5.6 9.8V11H9.9V9.8ZM5.6 13V14.2H10.9V13Z" />
      <path
        transform="translate(0.9 1.2)"
        d="M13.3 3.5H19.6V21.6L19.2 20.5L18.2 21.8L17.2 20.5L16.2 21.8L15.2 20.5L14.2 21.8L13.2 20.5H12.1L13.7 12.5L11.7 8.5ZM13.4 6.6V7.8H17.4V6.6ZM13.8 9.8V11H17.4V9.8ZM14.6 13V14.2H17.4V13Z"
      />
    </svg>
  )
}

export function Avatar({ name, on = true, size = 'size-8' }: { name: string; on?: boolean; size?: string }) {
  return (
    <span
      aria-hidden="true"
      className={`grid shrink-0 place-items-center rounded-full text-[13px] font-medium ${size} ${
        on ? 'bg-ink text-bg' : 'bg-raised text-muted'
      }`}
    >
      {name.slice(0, 1)}
    </span>
  )
}

/** Papel de impressora térmica, com a borda serrilhada embaixo. */
export function Receipt({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <div className={`drop-shadow-[0_10px_18px_rgb(31_27_22/0.14)] ${className}`}>
      <div className="papel serrilha bg-paper px-6 pt-6 font-mono text-[13px] leading-[22px]">{children}</div>
    </div>
  )
}

/** Linha pontilhada de comprovante. */
export function Rule() {
  return <div aria-hidden="true" className="my-3 border-t border-dashed border-ink/25" />
}

/** Moldura de celular. Raio de dentro = raio de fora menos a borda (44 − 10 = 34). */
export function Phone({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <div className={`rounded-[44px] bg-device p-2.5 shadow-[0_24px_48px_rgb(31_27_22/0.18)] ring-1 ring-white/10 ${className}`}>
      <div className="relative overflow-hidden rounded-[34px] bg-bg">
        <div aria-hidden="true" className="absolute top-2.5 left-1/2 h-6 w-20 -translate-x-1/2 rounded-full bg-device" />
        {children}
      </div>
    </div>
  )
}

const stroke = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.5,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
} as const

export function Icon({ name, className = 'size-[18px]' }: { name: IconName; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" {...stroke}>
      {icons[name]}
    </svg>
  )
}

type IconName =
  | 'sun'
  | 'moon'
  | 'menu'
  | 'x'
  | 'check'
  | 'arrow'
  | 'plus'
  | 'copy'
  | 'camera'
  | 'bell'
  | 'chevron'
  | 'pause'
  | 'play'

const icons: Record<IconName, ReactNode> = {
  sun: (
    <>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2.5v2M12 19.5v2M4.6 4.6l1.4 1.4M18 18l1.4 1.4M2.5 12h2M19.5 12h2M4.6 19.4L6 18M18 6l1.4-1.4" />
    </>
  ),
  moon: <path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z" />,
  menu: <path d="M4 7h16M4 12h16M4 17h16" />,
  x: <path d="M6 6l12 12M18 6L6 18" />,
  check: <path d="M5 12.5l4.5 4.5L19 7.5" />,
  arrow: <path d="M5 12h14M13 6l6 6-6 6" />,
  plus: <path d="M12 5v14M5 12h14" />,
  copy: (
    <>
      <rect x="8" y="8" width="12" height="12" rx="2" />
      <path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2" />
    </>
  ),
  camera: (
    <>
      <path d="M4 8a2 2 0 0 1 2-2h1.5l1.5-2h6l1.5 2H18a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z" />
      <circle cx="12" cy="12.5" r="3.5" />
    </>
  ),
  bell: <path d="M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15zM10 20.5a2.2 2.2 0 0 0 4 0" />,
  chevron: <path d="M6 9l6 6 6-6" />,
  pause: <path d="M9 6v12M15 6v12" />,
  play: <path d="M8 5.5v13l10.5-6.5z" />,
}
