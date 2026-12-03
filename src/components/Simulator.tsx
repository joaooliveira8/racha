import { useMemo, useState } from 'react'
import { amount, comanda, defaultAssign, money, people, splitTable } from '../data'
import { Receipt, Rule, container, eyebrow, reveal, sectionTitle } from './ui'

const copyAssign = (a: Record<string, string[]>) => Object.fromEntries(Object.entries(a).map(([k, v]) => [k, [...v]]))

export default function Simulator() {
  const [assign, setAssign] = useState(() => copyAssign(defaultAssign))
  const [service, setService] = useState(true)
  const split = useMemo(() => splitTable(comanda, assign, service), [assign, service])
  const changed = !service || JSON.stringify(assign) !== JSON.stringify(defaultAssign)

  function toggle(itemId: string, personId: string) {
    setAssign((prev) => {
      const on = prev[itemId].includes(personId)
      const next = on ? prev[itemId].filter((p) => p !== personId) : [...prev[itemId], personId]
      // Mantém a ordem da mesa, para a divisão dos centavos ser sempre a mesma.
      return { ...prev, [itemId]: people.map((p) => p.id).filter((id) => next.includes(id)) }
    })
  }

  return (
    <section id="simulador" aria-labelledby="titulo-simulador" className="border-t border-line bg-raised/50">
      <div className={`${container} py-20 sm:py-28`}>
        <div className="grid gap-4 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p {...reveal(0)} className={eyebrow}>Teste a conta</p>
            <h2 {...reveal(1)} id="titulo-simulador" className={`mt-3 max-w-[16ch] ${sectionTitle}`}>
              A mesa 12 é sua. Divida do seu jeito
            </h2>
            <p {...reveal(2)} className="mt-5 max-w-[52ch] text-xl text-sub">
              Toque nas iniciais para tirar ou pôr alguém em cada item. O rateio muda na hora, com os 10% na
              proporção do que cada um consumiu.
            </p>
          </div>
        </div>

        <div className="mt-12 grid items-start gap-6 lg:grid-cols-12 lg:gap-8">
          <div {...reveal(0)} className="rounded-2xl border border-line bg-card lg:col-span-7">
            <div className="flex items-center justify-between gap-4 border-b border-line px-5 py-5 sm:px-7">
              <p className="text-lg font-medium">
                Comanda <span className="font-normal text-muted">· Bar do Zé, mesa 12</span>
              </p>
              <button
                type="button"
                onClick={() => {
                  setAssign(copyAssign(defaultAssign))
                  setService(true)
                }}
                disabled={!changed}
                className="rounded-md px-2 py-1 text-sm text-sub transition-colors hover:bg-raised hover:text-ink disabled:pointer-events-none disabled:opacity-40"
              >
                Desfazer
              </button>
            </div>

            <ul className="divide-y divide-line">
              {comanda.map((item) => {
                const quem = assign[item.id]
                return (
                  <li
                    key={item.id}
                    className="grid gap-3 px-5 py-4 sm:grid-cols-[1fr_auto] sm:items-center sm:gap-6 sm:px-6"
                  >
                    <div className="min-w-0">
                      <p className="text-lg font-medium">{item.name}</p>
                      <p className="text-[15px] text-muted tabular-nums">
                        {item.qty} un. · {money(item.cents)}
                        {quem.length > 1 && ` · ${quem.length} pessoas`}
                        {quem.length === 0 && <span className="text-warn"> · ninguém marcado</span>}
                      </p>
                    </div>
                    <div className="flex gap-2" role="group" aria-label={`Quem consumiu ${item.name}`}>
                      {people.map((p) => {
                        const on = quem.includes(p.id)
                        return (
                          <button
                            key={p.id}
                            type="button"
                            aria-pressed={on}
                            aria-label={p.name}
                            title={p.name}
                            onClick={() => toggle(item.id, p.id)}
                            className={`grid size-11 place-items-center rounded-full text-[15px] font-medium transition-[background-color,color,box-shadow,transform] duration-150 ease-soft active:scale-95 ${
                              on
                                ? 'bg-ink text-bg'
                                : 'bg-transparent text-muted ring-1 ring-line ring-inset hover:text-ink hover:ring-ink/30'
                            }`}
                          >
                            {p.name.slice(0, 1)}
                          </button>
                        )
                      })}
                    </div>
                  </li>
                )
              })}
            </ul>

            <div className="flex items-center justify-between gap-4 border-t border-line px-5 py-5 sm:px-7">
              <span id="rotulo-servico">
                <span className="block text-lg font-medium">Taxa de serviço</span>
                <span className="block text-[15px] text-muted">10% sobre o que foi marcado</span>
              </span>
              <button
                type="button"
                role="switch"
                aria-checked={service}
                aria-labelledby="rotulo-servico"
                onClick={() => setService((s) => !s)}
                className={`relative h-7 w-12 shrink-0 rounded-full transition-colors duration-150 ${service ? 'bg-acc' : 'bg-ink/20'}`}
              >
                <span
                  aria-hidden="true"
                  className={`absolute top-1 left-1 size-5 rounded-full bg-white shadow-sm transition-transform duration-200 ease-soft ${
                    service ? 'translate-x-5' : ''
                  }`}
                />
              </button>
            </div>
          </div>

          {/* O rateio sai como um comprovante: é o que cada um vê no celular depois. */}
          <div className="lg:sticky lg:top-24 lg:col-span-5">
            <div {...reveal(3, 'print')}>
            <Receipt className="mx-auto w-full max-w-[440px]">
              <div aria-live="polite">
                <p className="text-center font-medium">RATEIO · MESA 12</p>
                <p className="text-center text-ink/60">Sexta no Zé · 4 pessoas</p>
                <Rule />
                <ul className="grid gap-2.5">
                  {split.rows.map((r) => (
                    <li key={r.person.id}>
                      <p className="flex justify-between text-[16px] font-medium">
                        <span>{r.person.name}</span>
                        <span key={r.total} className="mudou tabular-nums">{money(r.total)}</span>
                      </p>
                      <p className="flex justify-between text-ink/60">
                        <span>{r.total === 0 ? 'não consumiu nada' : service ? 'consumo + 10%' : 'consumo'}</span>
                        <span className="tabular-nums">
                          {r.total > 0 && (service ? `${amount(r.consumo)} + ${amount(r.servico)}` : amount(r.consumo))}
                        </span>
                      </p>
                    </li>
                  ))}
                </ul>
                <Rule />
                <p className="flex justify-between">
                  <span>Itens marcados</span>
                  <span className="tabular-nums">{amount(split.subtotal)}</span>
                </p>
                {service && (
                  <p className="flex justify-between">
                    <span>Serviço 10%</span>
                    <span className="tabular-nums">{amount(split.servico)}</span>
                  </p>
                )}
                <p className="mt-1 flex justify-between text-[18px] font-medium">
                  <span>Total</span>
                  <span key={split.total} className="mudou tabular-nums">{money(split.total)}</span>
                </p>
                <Rule />
                {split.sobras.length === 0 ? (
                  <p className="text-center text-acc">Soma das partes = total da mesa</p>
                ) : (
                  <p className="text-center text-warn">
                    Sem ninguém marcado: {split.sobras.map((s) => s.name).join(', ')} (
                    {money(split.sobras.reduce((a, s) => a + s.cents, 0))})
                  </p>
                )}
              </div>
            </Receipt>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
