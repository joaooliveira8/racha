// Tudo o que a página mostra sai daqui. Valores sempre em centavos, para a soma nunca errar.

export type Person = { id: string; name: string }
export type Item = { id: string; name: string; qty: number; cents: number }

export const people: Person[] = [
  { id: 'ana', name: 'Ana' },
  { id: 'bia', name: 'Bia' },
  { id: 'caio', name: 'Caio' },
  { id: 'duda', name: 'Duda' },
]

// A mesa 12 do Bar do Zé, numa sexta. A Ana pagou a conta no bar e o resto acerta com ela.
export const comanda: Item[] = [
  { id: 'chope', name: 'Chope 300 ml', qty: 6, cents: 5940 },
  { id: 'fritas', name: 'Porção de fritas', qty: 1, cents: 3290 },
  { id: 'bolinho', name: 'Bolinho de bacalhau', qty: 12, cents: 4800 },
  { id: 'caipirinha', name: 'Caipirinha de limão', qty: 2, cents: 3600 },
  { id: 'agua', name: 'Água com gás', qty: 1, cents: 590 },
  { id: 'pastel', name: 'Pastel de queijo', qty: 4, cents: 2800 },
]

export const defaultAssign: Record<string, string[]> = {
  chope: ['ana', 'caio', 'duda'],
  fritas: ['ana', 'bia', 'caio', 'duda'],
  bolinho: ['ana', 'bia', 'caio', 'duda'],
  caipirinha: ['bia'],
  agua: ['bia'],
  pastel: ['caio', 'duda'],
}

const brl = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' })
const plain = new Intl.NumberFormat('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })

/** R$ 231,22 */
export const money = (cents: number) => brl.format(cents / 100)
/** 231,22, para colunas de comprovante */
export const amount = (cents: number) => plain.format(cents / 100)

/**
 * Reparte um total inteiro (centavos) na proporção dos pesos, sem perder nem sobrar centavo.
 * Cada um recebe a parte inteira; os centavos que sobram vão para quem tem a maior fração.
 */
export function distribute(total: number, weights: number[]): number[] {
  const sum = weights.reduce((a, b) => a + b, 0)
  if (sum === 0 || total === 0) return weights.map(() => 0)
  const raw = weights.map((w) => (total * w) / sum)
  const parts = raw.map(Math.floor)
  let left = total - parts.reduce((a, b) => a + b, 0)
  const order = raw.map((r, i) => ({ frac: r - parts[i], i })).sort((a, b) => b.frac - a.frac || a.i - b.i)
  for (const { i } of order) {
    if (left <= 0) break
    parts[i]++
    left--
  }
  return parts
}

export type Split = {
  rows: { person: Person; consumo: number; servico: number; total: number }[]
  subtotal: number
  servico: number
  total: number
  /** Itens sem ninguém marcado: ficam fora do rateio. */
  sobras: Item[]
}

/** Divide a comanda: cada item entre quem consumiu, e os 10% na proporção do consumo de cada um. */
export function splitTable(items: Item[], assign: Record<string, string[]>, withService: boolean): Split {
  const consumo = people.map(() => 0)
  const sobras: Item[] = []
  let subtotal = 0
  for (const item of items) {
    const idx = people.flatMap((p, i) => (assign[item.id]?.includes(p.id) ? [i] : []))
    if (idx.length === 0) {
      sobras.push(item)
      continue
    }
    distribute(item.cents, idx.map(() => 1)).forEach((c, k) => (consumo[idx[k]] += c))
    subtotal += item.cents
  }
  const servico = withService ? Math.round(subtotal * 0.1) : 0
  const servicoParts = distribute(servico, consumo)
  return {
    rows: people.map((person, i) => ({
      person,
      consumo: consumo[i],
      servico: servicoParts[i],
      total: consumo[i] + servicoParts[i],
    })),
    subtotal,
    servico,
    total: subtotal + servico,
    sobras,
  }
}

// A república: contas do mês, quem pagou cada uma, e o acerto no fim.
export const casa = {
  nome: 'Casa Amarela',
  mes: 'novembro',
  moradores: ['Lu', 'Rafa', 'Téo', 'Nina'],
  contas: [
    { nome: 'Aluguel', pagou: 'Lu', cents: 320000 },
    { nome: 'Luz', pagou: 'Rafa', cents: 28640 },
    { nome: 'Internet', pagou: 'Rafa', cents: 11990 },
    { nome: 'Mercado do mês', pagou: 'Téo', cents: 64215 },
    { nome: 'Gás', pagou: 'Nina', cents: 12800 },
  ],
}

export type Transfer = { de: string; para: string; cents: number }

/**
 * Acerto de contas: soma o saldo de cada morador e casa quem deve mais com quem tem mais a receber.
 * Devolve as transferências e quantas seriam se cada um pagasse a cada pessoa que adiantou uma conta.
 */
export function settle(nomes: string[], contas: { pagou: string; cents: number }[]) {
  const saldo = new Map(nomes.map((n) => [n, 0]))
  const pares = new Set<string>()
  for (const c of contas) {
    distribute(c.cents, nomes.map(() => 1)).forEach((parte, i) => {
      saldo.set(nomes[i], saldo.get(nomes[i])! - parte)
      if (nomes[i] !== c.pagou) pares.add(`${nomes[i]}→${c.pagou}`)
    })
    saldo.set(c.pagou, saldo.get(c.pagou)! + c.cents)
  }
  const devem = [...saldo].filter(([, v]) => v < 0).map(([n, v]) => ({ n, v: -v }))
  const recebem = [...saldo].filter(([, v]) => v > 0).map(([n, v]) => ({ n, v }))
  const transfers: Transfer[] = []
  while (devem.length && recebem.length) {
    devem.sort((a, b) => b.v - a.v)
    recebem.sort((a, b) => b.v - a.v)
    const d = devem[0]
    const r = recebem[0]
    const v = Math.min(d.v, r.v)
    transfers.push({ de: d.n, para: r.n, cents: v })
    d.v -= v
    r.v -= v
    if (d.v === 0) devem.shift()
    if (r.v === 0) recebem.shift()
  }
  const total = contas.reduce((a, c) => a + c.cents, 0)
  return { transfers, ingenuo: pares.size, total }
}
