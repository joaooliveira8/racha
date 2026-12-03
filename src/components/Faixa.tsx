import { useState } from 'react'
import { casa, comanda, defaultAssign, money, settle, splitTable } from '../data'
import { Icon, Mark } from './ui'

const mesa = splitTable(comanda, defaultAssign, true)
const acerto = settle(casa.moradores, casa.contas)

// Contas de exemplo. Os totais dividem certinho pelo número de pessoas, para a conta da faixa fechar.
const exemplos = [
  { nome: 'Bar do Zé, mesa 12', detalhe: `${money(mesa.total)} em 4 partes` },
  { nome: 'Churrasco de sábado', total: 41580, n: 9 },
  { nome: `${casa.nome}, ${casa.mes}`, detalhe: `${acerto.transfers.length} Pix no acerto` },
  { nome: 'Viagem para Paraty', total: 234000, n: 5 },
  { nome: 'Pizza de quinta', total: 18750, n: 3 },
  { nome: 'Aniversário da Bia', total: 86400, n: 12 },
  { nome: 'Ingressos do show', total: 108000, n: 4 },
  { nome: 'Uber da volta', total: 3870, n: 3 },
].map((e) => ({
  nome: e.nome,
  detalhe: 'detalhe' in e ? e.detalhe : `${money(e.total!)} ÷ ${e.n} = ${money(e.total! / e.n!)}`,
}))

function Lista({ oculta = false }: { oculta?: boolean }) {
  return (
    <ul aria-hidden={oculta || undefined} className="flex shrink-0 items-center">
      {exemplos.map((e) => (
        <li key={e.nome} className="flex items-center gap-3 px-8 text-lg whitespace-nowrap">
          <Mark className="size-5 shrink-0 text-acc" />
          <span className="font-medium text-ink">{e.nome}</span>
          <span className="font-mono text-[15px] text-muted tabular-nums">{e.detalhe}</span>
        </li>
      ))}
    </ul>
  )
}

export default function Faixa() {
  const [pausada, setPausada] = useState(false)

  return (
    <section aria-label="Exemplos de contas divididas" className="border-t border-line bg-card">
      <div className="relative flex items-center">
        <div className="flex-1 overflow-hidden py-5 [mask-image:linear-gradient(90deg,transparent,#000_6%,#000_94%,transparent)]">
          <div className="faixa flex w-max" data-pausada={pausada || undefined}>
            <Lista />
            <Lista oculta />
          </div>
        </div>
        <div className="shrink-0 border-l border-line px-3 py-2 motion-reduce:hidden sm:px-5">
          <button
            type="button"
            onClick={() => setPausada((p) => !p)}
            aria-label={pausada ? 'Continuar a faixa' : 'Pausar a faixa'}
            className="grid size-8 place-items-center rounded-lg text-sub transition-colors duration-150 hover:bg-raised hover:text-ink"
          >
            <Icon name={pausada ? 'play' : 'pause'} className="size-4" />
          </button>
        </div>
      </div>
    </section>
  )
}
