import { useState } from 'react'
import { comanda, defaultAssign, money, splitTable } from '../data'
import { Icon, container, reveal } from './ui'

// A parte da Duda na mesa 12: é ela quem ainda falta pagar no início da página.
const duda = splitTable(comanda, defaultAssign, true).rows.find((r) => r.person.id === 'duda')!

/** QR desenhado: padrão fixo (sem sorteio a cada render) com os três quadrados de canto. Não é um Pix de verdade. */
function Qr() {
  const n = 25
  const finder = (x: number, y: number) => {
    for (const [fx, fy] of [
      [0, 0],
      [n - 7, 0],
      [0, n - 7],
    ]) {
      const dx = x - fx
      const dy = y - fy
      if (dx >= -1 && dx <= 7 && dy >= -1 && dy <= 7) {
        if (dx < 0 || dy < 0 || dx > 6 || dy > 6) return 0
        const ring = Math.min(dx, dy, 6 - dx, 6 - dy)
        return ring === 1 ? 0 : 1
      }
    }
    return -1
  }
  const cells: [number, number][] = []
  let seed = 7
  for (let y = 0; y < n; y++) {
    for (let x = 0; x < n; x++) {
      seed = (seed * 1103515245 + 12345) % 2147483648
      const f = finder(x, y)
      if (f === 1 || (f === -1 && seed % 100 < 47)) cells.push([x, y])
    }
  }
  return (
    <svg viewBox={`0 0 ${n} ${n}`} className="size-full" shapeRendering="crispEdges" aria-hidden="true">
      {cells.map(([x, y]) => (
        <rect key={`${x}-${y}`} x={x} y={y} width="1" height="1" fill="#1f1b16" />
      ))}
    </svg>
  )
}

export default function PixSection() {
  const [copied, setCopied] = useState(false)

  async function copy() {
    try {
      await navigator.clipboard.writeText('Pix de demonstração do Racha: este código não faz pagamento.')
    } catch {
      // Sem permissão de área de transferência: o retorno visual continua.
    }
    setCopied(true)
    window.setTimeout(() => setCopied(false), 2000)
  }

  return (
    <section id="pix" aria-labelledby="titulo-pix" className="border-y border-line bg-night text-night-ink">
      <div className={`${container} grid items-center gap-12 py-20 sm:py-28 lg:grid-cols-12 lg:gap-16`}>
        <div className="lg:col-span-6">
          <p {...reveal(0)} className="text-base font-medium text-night-sub">Pix</p>
          <h2
            {...reveal(1)}
            id="titulo-pix"
            className="mt-3 max-w-[17ch] text-[38px] leading-[1.04] font-medium tracking-[-0.025em] [font-stretch:86%] sm:text-[52px] xl:text-[60px]"
          >
            A cobrança chega pronta, com valor e motivo
          </h2>
          <p {...reveal(2)} className="mt-5 max-w-[46ch] text-xl text-night-sub">
            Cada pessoa recebe um link com a parte dela e o Pix de quem pagou a conta. Ninguém precisa ter o app, nem
            pedir a chave no grupo, nem conferir conta de ninguém.
          </p>
          <ul className="mt-8 grid gap-4 text-lg text-night-sub">
            {[
              'O pagamento acontece no app do banco de cada um',
              'Quem recebeu confirma com um toque e o grupo fica sabendo',
              'O Racha não guarda dinheiro nem dado de conta bancária',
            ].map((t, i) => (
              <li key={t} {...reveal(3 + i)} className="flex gap-3">
                <Icon name="check" className="mt-1 size-5 shrink-0 text-night-ink" />
                {t}
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-6">
          <div {...reveal(2, 'scale')} className="mx-auto max-w-[520px] rounded-[20px] border border-night-line bg-night-2 p-6 sm:p-8">
            <p className="text-base text-night-sub">Cobrança para Duda · Sexta no Zé</p>
            <div className="mt-5 grid grid-cols-[128px_1fr] items-center gap-5 sm:grid-cols-[188px_1fr] sm:gap-6">
              <div className="aspect-square rounded-xl bg-paper p-2.5">
                <Qr />
              </div>
              <div>
                <p className="text-base text-night-sub">Parte da Duda</p>
                <p className="mt-1 text-[32px] leading-none font-medium tracking-[-0.02em] tabular-nums sm:text-[46px]">
                  {money(duda.total)}
                </p>
                <p className="mt-2 text-base text-night-sub">Pix para Ana · chave celular</p>
              </div>
            </div>
            <button
              type="button"
              onClick={copy}
              className="mt-7 flex h-14 w-full items-center justify-center gap-2 rounded-xl bg-acc text-[17px] font-medium text-acc-ink transition-colors duration-150 hover:bg-acc-hover"
            >
              <Icon name={copied ? 'check' : 'copy'} />
              <span aria-live="polite">{copied ? 'Código copiado' : 'Copiar Pix copia e cola'}</span>
            </button>
            <ul className="mt-6 grid gap-2 border-t border-night-line pt-6 text-[17px]">
              <li className="flex items-center justify-between gap-3">
                <span>
                  <span className="font-medium">Chope 300 ml</span> <span className="text-night-sub">2 de 6</span>
                </span>
                <span className="tabular-nums text-night-sub">{money(1980)}</span>
              </li>
              <li className="flex items-center justify-between gap-3">
                <span className="text-night-sub">Fritas, bolinho, pastel e 10%</span>
                <span className="tabular-nums text-night-sub">{money(duda.total - 1980)}</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
