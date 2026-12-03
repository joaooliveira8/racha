import { useEffect, useState } from 'react'
import { Icon } from './ui'

type Theme = 'light' | 'dark'

const media = () => window.matchMedia('(prefers-color-scheme: dark)')

// O tema em uso: a escolha salva no botão ou, sem escolha, o que o sistema pede.
function current(): Theme {
  const saved = document.documentElement.dataset.theme
  if (saved === 'light' || saved === 'dark') return saved
  return media().matches ? 'dark' : 'light'
}

function paintBrowserBar(theme: Theme) {
  document.querySelectorAll('meta[name="theme-color"]').forEach((m) =>
    m.setAttribute('content', theme === 'dark' ? '#161513' : '#F7F4EE'),
  )
}

export default function ThemeToggle() {
  const [theme, setTheme] = useState<Theme>(current)

  // Sem escolha salva, acompanha a troca de tema do sistema enquanto a página está aberta.
  useEffect(() => {
    const mq = media()
    const onChange = () => {
      if (!document.documentElement.dataset.theme) setTheme(current())
    }
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  function toggle() {
    const next: Theme = theme === 'dark' ? 'light' : 'dark'
    document.documentElement.dataset.theme = next
    try {
      localStorage.setItem('racha-tema', next)
    } catch {
      // Navegação privada sem storage: a troca vale só para esta visita.
    }
    paintBrowserBar(next)
    setTheme(next)
  }

  const label = theme === 'dark' ? 'Usar tema claro' : 'Usar tema escuro'

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={label}
      title={label}
      className="grid size-9 shrink-0 place-items-center rounded-lg text-sub transition-colors duration-150 hover:bg-raised hover:text-ink"
    >
      <Icon name={theme === 'dark' ? 'sun' : 'moon'} />
    </button>
  )
}
