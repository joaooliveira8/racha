import { casa, money, settle } from '../data'
import { Avatar, Icon, container, eyebrow, reveal, sectionTitle } from './ui'

const acerto = settle(casa.moradores, casa.contas)

export default function Housemates() {
  return (
    <section id="republicas" aria-labelledby="titulo-republicas" className="border-t border-line">
      <div className={`${container} grid items-center gap-12 py-20 sm:py-28 lg:grid-cols-12 lg:gap-16`}>
        <div className="lg:col-span-5">
          <p {...reveal(0)} className={eyebrow}>Repúblicas</p>
          <h2 {...reveal(1)} id="titulo-republicas" className={`mt-3 max-w-[16ch] ${sectionTitle}`}>
            As contas da casa se acertam no fim do mês
          </h2>
          <p {...reveal(2)} className="mt-5 max-w-[46ch] text-xl text-sub">
            Cada um lança o que pagou: aluguel, luz, mercado. No fim do mês o Racha cruza tudo e diz quem paga quanto
            para quem, com o menor número de Pix possível.
          </p>
          <dl {...reveal(3)} className="mt-8 grid grid-cols-2 gap-6 border-t border-line pt-6">
            <div>
              <dt className="text-base text-muted">Sem o Racha</dt>
              <dd className="mt-2 text-[44px] leading-none font-medium tabular-nums">{acerto.ingenuo} Pix</dd>
              <dd className="mt-2 text-base text-sub">cada um paga a quem adiantou</dd>
            </div>
            <div>
              <dt className="text-base text-muted">Com o Racha</dt>
              <dd className="mt-2 text-[44px] leading-none font-medium text-acc tabular-nums">
                {acerto.transfers.length} Pix
              </dd>
              <dd className="mt-2 text-base text-sub">e ninguém fica no prejuízo</dd>
            </div>
          </dl>
        </div>

        <div {...reveal(1, 'right')} className="rounded-2xl border border-line bg-card lg:col-span-7">
          <div className="flex items-center justify-between gap-4 border-b border-line px-5 py-4 sm:px-6">
            <p className="text-lg font-medium">
              {casa.nome} <span className="font-normal text-muted">· {casa.mes}</span>
            </p>
            <div className="flex gap-1">
              {casa.moradores.map((m) => (
                <span key={m}>
                  <Avatar name={m} size="size-9" />
                </span>
              ))}
            </div>
          </div>

          <table className="w-full text-left text-[17px]">
            <caption className="sr-only">Contas do mês e quem pagou</caption>
            <thead>
              <tr className="text-[15px] text-muted">
                <th scope="col" className="px-5 pt-4 pb-2 font-normal sm:px-6">
                  Conta
                </th>
                <th scope="col" className="px-2 pt-4 pb-2 font-normal">
                  Quem pagou
                </th>
                <th scope="col" className="px-5 pt-4 pb-2 text-right font-normal sm:px-6">
                  Valor
                </th>
              </tr>
            </thead>
            <tbody>
              {casa.contas.map((c) => (
                <tr key={c.nome} className="border-t border-line">
                  <td className="px-5 py-3 sm:px-6">{c.nome}</td>
                  <td className="px-2 py-3 text-sub">{c.pagou}</td>
                  <td className="px-5 py-3 text-right tabular-nums sm:px-6">{money(c.cents)}</td>
                </tr>
              ))}
              <tr className="border-t border-line">
                <td className="px-5 py-3 font-medium sm:px-6" colSpan={2}>
                  Total do mês · {money(Math.round(acerto.total / casa.moradores.length))} por pessoa
                </td>
                <td className="px-5 py-3 text-right font-medium tabular-nums sm:px-6">{money(acerto.total)}</td>
              </tr>
            </tbody>
          </table>

          <div className="border-t border-line bg-bg/60 px-5 py-5 sm:px-6">
            <p className="text-[15px] text-muted">Acerto do mês</p>
            <ul className="mt-3 grid gap-2">
              {acerto.transfers.map((t, i) => (
                <li
                  key={`${t.de}-${t.para}`}
                  {...reveal(5 + i * 2, 'left')}
                  className="flex items-center gap-3 rounded-xl border border-line bg-card px-4 py-3"
                >
                  <Avatar name={t.de} size="size-9" />
                  <span className="min-w-0 flex-1 text-[17px]">
                    <span className="font-medium">{t.de}</span>
                    <Icon name="arrow" className="mx-1.5 inline size-4 align-[-3px] text-muted" />
                    <span className="font-medium">{t.para}</span>
                  </span>
                  <span className="text-[17px] font-medium tabular-nums">{money(t.cents)}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
