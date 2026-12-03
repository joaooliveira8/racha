import { useState } from 'react'
import { Icon, Mark, Receipt, Rule, container, eyebrow, reveal, sectionTitle } from './ui'

const perguntas = [
  {
    q: 'Todo mundo da mesa precisa ter o app?',
    a: 'Não. Só quem organiza a conta usa o app. O resto recebe um link com a parte de cada um e o Pix pronto, e abre no navegador.',
  },
  {
    q: 'Como entram os 10% do garçom?',
    a: 'Você liga ou desliga a taxa em cada conta. Quando ligada, ela é dividida na proporção do que cada pessoa consumiu, e não em partes iguais.',
  },
  {
    q: 'E quando os centavos não fecham?',
    a: 'Fecham sempre. Quando a divisão dá dízima, o centavo que sobra vai para quem tem a maior fração, e a soma das partes bate com a comanda.',
  },
  {
    q: 'O Racha mexe no meu dinheiro?',
    a: 'Não. Ele calcula as partes e monta o Pix. O pagamento acontece no app do banco de cada pessoa, e o Racha não pede dado bancário.',
  },
  {
    q: 'Quanto custa?',
    a: 'Grupos de até 8 pessoas são grátis, sem anúncio. Para viagem grande ou república com mais gente, o plano Casa custa R$ 9,90 por mês para o grupo todo.',
  },
]

export function Faq() {
  return (
    <section id="perguntas" aria-labelledby="titulo-perguntas" className="border-t border-line">
      <div className={`${container} grid gap-10 py-20 sm:py-28 lg:grid-cols-12 lg:gap-16`}>
        <div className="lg:col-span-4">
          <p {...reveal(0)} className={eyebrow}>Perguntas</p>
          <h2 {...reveal(1)} id="titulo-perguntas" className={`mt-3 max-w-[12ch] ${sectionTitle}`}>
            Antes de pedir a saideira
          </h2>
        </div>
        <div className="divide-y divide-line border-y border-line lg:col-span-8">
          {perguntas.map((p, i) => (
            <details key={p.q} {...reveal(i)} className="group">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 text-xl font-medium [&::-webkit-details-marker]:hidden">
                {p.q}
                <Icon
                  name="plus"
                  className="size-6 shrink-0 text-muted transition-transform duration-200 ease-soft group-open:rotate-45"
                />
              </summary>
              <p className="resposta max-w-[62ch] pb-7 text-lg text-sub">{p.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}

export function Download() {
  const [aviso, setAviso] = useState(false)
  const store =
    'inline-flex h-[52px] items-center justify-center gap-2 rounded-[10px] px-6 text-[17px] font-medium transition-[background-color,transform] duration-150 ease-soft active:scale-[0.98]'

  return (
    <section id="baixar" aria-labelledby="titulo-baixar" className="border-t border-line">
      <div className={`${container} py-20 sm:py-28`}>
        <div {...reveal(0, 'scale')} className="grid items-center gap-12 rounded-[20px] border border-line bg-card px-6 py-12 sm:px-12 sm:py-16 lg:grid-cols-[1fr_380px]">
          <div>
          <Mark className="size-14 text-ink" />
          <h2
            id="titulo-baixar"
            className="mt-6 max-w-[14ch] text-[44px] leading-[0.98] font-medium tracking-[-0.03em] [font-stretch:82%] sm:text-[72px] xl:text-[84px]"
          >
            Na próxima rodada, quem divide é o Racha
          </h2>
          <p className="mt-5 max-w-[52ch] text-xl text-sub">Grátis para grupos de até 8 pessoas. Funciona no Android e no iPhone.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <button type="button" onClick={() => setAviso(true)} className={`${store} bg-acc text-acc-ink hover:bg-acc-hover`}>
              Baixar para Android
            </button>
            <button
              type="button"
              onClick={() => setAviso(true)}
              className={`${store} border border-line bg-bg text-ink hover:border-ink/25`}
            >
              Baixar para iPhone
            </button>
          </div>
          <p aria-live="polite" className="mt-4 min-h-6 text-base text-sub">
            {aviso && 'O Racha ainda não está nas lojas: este site é um projeto de portfólio.'}
          </p>
          </div>

          {/* O balanço de uma noite com o Racha, no mesmo papel da comanda. */}
          <div {...reveal(4, 'print')}>
          <Receipt className="mx-auto w-full max-w-[380px] rotate-[2deg]">
            <p className="text-center font-medium">RACHA · FIM DA NOITE</p>
            <p className="text-center text-ink/60">Sexta no Zé · 4 pessoas</p>
            <Rule />
            {[
              ['Contas divididas', '1'],
              ['Calculadoras abertas', '0'],
              ['Cobranças no grupo', '0'],
              ['Centavos perdidos', '0,00'],
              ['Amizades abaladas', '0'],
            ].map(([k, v]) => (
              <p key={k} className="flex justify-between gap-3">
                <span>{k}</span>
                <span className="tabular-nums">{v}</span>
              </p>
            ))}
            <Rule />
            <p className="text-center text-ink/60">Volte sempre</p>
          </Receipt>
          </div>
        </div>
      </div>
    </section>
  )
}

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className={`${container} flex flex-col gap-4 py-12 text-[15px] text-muted sm:flex-row sm:items-center sm:justify-between`}>
        <p className="flex items-center gap-2.5 text-xl font-medium text-ink">
          <Mark className="size-7" />
          Racha
        </p>
        <p className="max-w-[60ch] sm:text-right">
          Produto fictício, criado como projeto de portfólio por{' '}
          <a
            href="https://github.com/joaooliveira8"
            target="_blank"
            rel="noreferrer"
            className="text-ink underline decoration-line underline-offset-4 hover:decoration-ink"
          >
            João Pedro Oliveira
          </a>
          . O Bar do Zé, a Casa Amarela e todo mundo daqui também são inventados.
        </p>
      </div>
    </footer>
  )
}
