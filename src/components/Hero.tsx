import { amount, comanda, defaultAssign, money, splitTable } from '../data'
import { Avatar, Icon, Phone, Receipt, Rule, buttonPrimary, buttonSecondary, container, reveal } from './ui'

// Os números do início são os mesmos do simulador mais abaixo: a mesa 12, com os 10%.
const mesa = splitTable(comanda, defaultAssign, true)
const pagos = new Set(['bia', 'caio'])
const caio = mesa.rows.find((r) => r.person.id === 'caio')!

function Comanda() {
  return (
    <Receipt className="w-[300px]">
      <p className="text-center font-medium">BAR DO ZÉ</p>
      <p className="text-center text-ink/60">Chope gelado desde 1987</p>
      <Rule />
      <p className="flex justify-between text-ink/60">
        <span>Mesa 12</span>
        <span>sex 22:47</span>
      </p>
      <Rule />
      <ul>
        {comanda.map((item) => (
          <li key={item.id} className="flex justify-between gap-3">
            <span className="truncate">
              {item.qty} {item.name}
            </span>
            <span className="tabular-nums">{amount(item.cents)}</span>
          </li>
        ))}
      </ul>
      <Rule />
      <p className="flex justify-between">
        <span>Subtotal</span>
        <span className="tabular-nums">{amount(mesa.subtotal)}</span>
      </p>
      <p className="flex justify-between">
        <span>Serviço 10%</span>
        <span className="tabular-nums">{amount(mesa.servico)}</span>
      </p>
      <p className="mt-1 flex justify-between text-[15px] font-medium">
        <span>Total</span>
        <span className="tabular-nums">{amount(mesa.total)}</span>
      </p>
    </Receipt>
  )
}

function AppScreen() {
  const faltam = mesa.rows.filter((r) => r.person.id !== 'ana' && !pagos.has(r.person.id))
  return (
    <div className="flex h-[620px] flex-col px-5 pt-12 pb-5 text-left">
      <p className="text-[13px] text-muted">Bar do Zé · Mesa 12</p>
      <p className="text-[23px] leading-tight font-medium tracking-[-0.01em]">Sexta no Zé</p>

      <div className="mt-4 rounded-2xl border border-line bg-card p-4">
        <p className="text-[13px] text-muted">Total da mesa, com 10%</p>
        <p className="mt-1 text-[34px] leading-none font-medium tracking-[-0.02em] tabular-nums">{money(mesa.total)}</p>
        <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-raised">
          <div className="barra-encher h-full w-3/4 rounded-full bg-acc" />
        </div>
        <p className="mt-2 text-[13px] text-sub">3 de 4 acertaram</p>
      </div>

      <ul className="mt-3 grid gap-1">
        {mesa.rows.map((r) => {
          const eu = r.person.id === 'ana'
          const pago = pagos.has(r.person.id)
          return (
            <li key={r.person.id} className="flex h-14 items-center gap-3 rounded-xl px-2">
              <Avatar name={r.person.name} on={eu || pago} size="size-10" />
              <span className="min-w-0 flex-1">
                <span className="block text-[15px] leading-tight font-medium">{eu ? 'Ana (você)' : r.person.name}</span>
                <span className={`block text-[13px] ${eu || pago ? 'text-muted' : 'text-warn'}`}>
                  {eu ? 'pagou no bar' : pago ? 'pagou no Pix' : 'falta pagar'}
                </span>
              </span>
              <span className="text-[15px] font-medium tabular-nums">{money(r.total)}</span>
            </li>
          )
        })}
      </ul>

      <div className="mt-auto flex h-12 items-center justify-center gap-2 rounded-xl bg-acc text-[15px] font-medium text-acc-ink">
        <Icon name="bell" className="size-4" />
        Lembrar {faltam.map((r) => r.person.name).join(' e ')}
      </div>
    </div>
  )
}

/**
 * Um visual só: o tampo da mesa, com a comanda de papel e o celular apoiados nele.
 * A comanda fica um pouco abaixo e girada, como largada na mesa; o celular, reto, por cima do tampo.
 */
function Mesa() {
  return (
    <div
      {...reveal(2, 'scale')}
      className="relative mx-auto h-[720px] w-full max-w-[680px] overflow-hidden rounded-[20px] border border-line bg-raised"
    >
      {/* Textura do tampo: pontilhado bem leve, só para a mesa não parecer um retângulo liso. */}
      <div
        aria-hidden="true"
        className="absolute inset-0 [background-image:radial-gradient(var(--line)_1px,transparent_1px)] [background-size:14px_14px]"
      />
      <div className="absolute top-20 left-6 hidden -rotate-3 md:block">
        <div {...reveal(6, 'print')}>
          <Comanda />
        </div>
      </div>
      <Phone className="absolute top-10 left-1/2 w-[300px] min-[400px]:w-[330px] -translate-x-1/2 md:right-6 md:left-auto md:translate-x-0">
        <AppScreen />
      </Phone>
      {/* O aviso que chega quando alguém paga. */}
      <div className="absolute bottom-8 left-6 hidden md:block">
        <div
          {...reveal(16, 'left')}
          className="flex w-[276px] items-center gap-3 rounded-2xl border border-line bg-card px-3 py-2.5 shadow-[0_12px_24px_rgb(31_27_22/0.12)]"
        >
          <span className="grid size-10 shrink-0 place-items-center rounded-full bg-acc-soft text-acc">
            <Icon name="check" className="size-5" />
          </span>
          <span className="min-w-0 flex-1 text-[15px] leading-tight">
            <span className="block font-medium">Caio pagou {money(caio.total)}</span>
            <span className="block text-muted">no Pix, para Ana</span>
          </span>
          <span className="self-start text-[12px] text-muted">agora</span>
        </div>
      </div>
    </div>
  )
}

export default function Hero() {
  return (
    <section id="inicio" aria-labelledby="titulo-inicio" className="overflow-hidden">
      <div
        className={`${container} grid items-center gap-12 pt-12 pb-20 sm:pt-16 xl:min-h-[calc(100svh-72px)] xl:grid-cols-[1fr_680px] xl:gap-10 xl:py-12`}
      >
        <div className="max-w-[44rem]">
          <p {...reveal(0)} className="text-lg text-sub">Para a mesa do bar, a república e a viagem</p>
          <h1
            {...reveal(1)}
            id="titulo-inicio"
            className="mt-4 text-[50px] leading-[0.96] font-medium tracking-[-0.03em] [font-stretch:82%] sm:text-[76px] xl:text-[96px] 2xl:text-[112px]"
          >
            Conta dividida antes do garçom voltar
          </h1>
          <p {...reveal(2)} className="mt-6 max-w-[38rem] text-xl leading-[1.6] text-sub">
            Fotografe a comanda, marque quem pediu o quê e cada um recebe o valor certo, com os 10% e o Pix já prontos.
            Sem calculadora na mesa e sem cobrar amigo no grupo.
          </p>
          <div {...reveal(3)} className="mt-8 flex flex-wrap gap-3">
            <a href="#baixar" className={buttonPrimary}>
              Baixar grátis
            </a>
            <a href="#simulador" className={buttonSecondary}>
              Testar com uma mesa
            </a>
          </div>
        </div>

        <Mesa />
      </div>
    </section>
  )
}
