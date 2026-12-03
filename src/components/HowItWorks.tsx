import { amount, comanda, distribute, money, people } from '../data'
import { Avatar, Icon, container, eyebrow, reveal, sectionTitle } from './ui'

const card = 'rounded-2xl border border-line bg-card p-6 sm:p-8 text-[17px]'
const stepNumber = 'font-mono text-[14px] text-muted'

// Passo 2 usa a porção de fritas da mesa 12, dividida entre quatro: os centavos não fecham sozinhos.
const fritas = comanda.find((i) => i.id === 'fritas')!
const partesFritas = distribute(fritas.cents, people.map(() => 1))

/** A comanda vista pela câmera: o app reconhece cada linha e marca o que leu. */
function Scan() {
  return (
    <div className="relative mx-auto w-full max-w-[540px] rounded-xl bg-night p-6 sm:p-12">
      <div className="papel relative bg-paper px-5 py-5 font-mono text-[14px] leading-7">
        {comanda.map((item, i) => (
          <p key={item.id} className="relative flex justify-between gap-3">
            {i < 4 && (
              <span
                {...reveal(4 + i * 4, 'fade')}
                aria-hidden="true"
                className="absolute -inset-x-1.5 inset-y-0.5 rounded-sm bg-acc/12 ring-1 ring-acc/40"
              />
            )}
            <span className="relative truncate">
              {item.qty} {item.name}
            </span>
            <span className="relative tabular-nums">{amount(item.cents)}</span>
          </p>
        ))}
        {/* Linha da câmera, indo e voltando pela comanda. */}
        <span aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden motion-reduce:hidden">
          <span className="escaneando absolute inset-0 block">
            <span className="block h-8 bg-linear-to-b from-transparent to-acc/15" />
            <span className="block h-0.5 bg-acc/70" />
          </span>
        </span>
        {/* Cantos do enquadramento da câmera. */}
        <span aria-hidden="true" className="absolute -top-3 -left-3 size-5 rounded-tl-md border-t-2 border-l-2 border-night-ink" />
        <span aria-hidden="true" className="absolute -top-3 -right-3 size-5 rounded-tr-md border-t-2 border-r-2 border-night-ink" />
        <span aria-hidden="true" className="absolute -bottom-3 -left-3 size-5 rounded-bl-md border-b-2 border-l-2 border-night-ink" />
        <span aria-hidden="true" className="absolute -right-3 -bottom-3 size-5 rounded-br-md border-r-2 border-b-2 border-night-ink" />
      </div>
      <p className="mt-6 flex items-center justify-center gap-2 text-[15px] text-night-sub">
        <Icon name="camera" className="size-5" />
        Lendo a comanda · 4 de 6 itens
      </p>
    </div>
  )
}

export default function HowItWorks() {
  return (
    <section id="como-funciona" aria-labelledby="titulo-como" className="border-t border-line">
      <div className={`${container} py-20 sm:py-28`}>
        <p {...reveal(0)} className={eyebrow}>Como funciona</p>
        <h2 {...reveal(1)} id="titulo-como" className={`mt-3 max-w-[18ch] ${sectionTitle}`}>
          Três passos, nenhuma conta de cabeça
        </h2>

        <ol className="mt-12 grid gap-3 lg:grid-cols-12">
          <li {...reveal(0)} className={`${card} flex flex-col gap-8 lg:col-span-7 lg:row-span-2`}>
            <div>
              <p className={stepNumber}>01</p>
              <h3 className="mt-2 text-[28px] leading-tight font-medium tracking-[-0.015em]">Fotografe a comanda</h3>
              <p className="mt-2 max-w-[44ch] text-sub">
                O Racha lê item, quantidade e preço direto do papel. Se a letra do garçom não colaborar, você corrige a
                linha com um toque.
              </p>
            </div>
            <div className="flex flex-1 items-center">
              <Scan />
            </div>
          </li>

          <li {...reveal(2)} className={`${card} lg:col-span-5`}>
            <p className={stepNumber}>02</p>
            <h3 className="mt-2 text-[28px] leading-tight font-medium tracking-[-0.015em]">Marque quem pediu o quê</h3>
            <p className="mt-2 text-sub">Cada item vai para quem consumiu. Quem só bebeu água não paga o chope de ninguém.</p>
            <div className="mt-6 rounded-xl border border-line bg-bg p-4">
              <p className="flex justify-between gap-3 text-[17px]">
                <span className="font-medium">{fritas.name}</span>
                <span className="tabular-nums">{money(fritas.cents)}</span>
              </p>
              <ul className="mt-3 grid grid-cols-4 gap-2">
                {people.map((p, i) => (
                  <li key={p.id} {...reveal(4 + i, 'scale')} className="grid justify-items-center gap-1.5">
                    <Avatar name={p.name} size="size-12" />
                    <span className="font-mono text-[14px] text-sub tabular-nums">{amount(partesFritas[i])}</span>
                  </li>
                ))}
              </ul>
            </div>
            <p className="mt-3 text-[15px] text-muted">O centavo que sobra vai para alguém, e a soma bate com a comanda</p>
          </li>

          <li {...reveal(4)} className={`${card} lg:col-span-5`}>
            <p className={stepNumber}>03</p>
            <h3 className="mt-2 text-[28px] leading-tight font-medium tracking-[-0.015em]">Cada um paga no Pix</h3>
            <p className="mt-2 text-sub">Todo mundo recebe a sua parte com o Pix pronto. Quem pagou some da lista de quem falta.</p>
            <ul className="mt-6 grid gap-2">
              {[
                { nome: 'Caio', texto: 'pagou a parte dele', quando: 'agora' },
                { nome: 'Bia', texto: 'pagou a parte dela', quando: '4 min' },
              ].map((n, i) => (
                <li key={n.nome} {...reveal(6 + i * 2, 'right')} className="flex items-center gap-3 rounded-xl border border-line bg-bg px-4 py-3">
                  <span className="grid size-10 place-items-center rounded-full bg-acc-soft text-acc">
                    <Icon name="check" className="size-5" />
                  </span>
                  <span className="min-w-0 flex-1 text-[17px]">
                    <span className="font-medium">{n.nome}</span> <span className="text-sub">{n.texto}</span>
                  </span>
                  <span className="text-[13px] text-muted">{n.quando}</span>
                </li>
              ))}
            </ul>
          </li>
        </ol>
      </div>
    </section>
  )
}
