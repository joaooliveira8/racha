# Racha

Página de lançamento de um app fictício que divide a conta do bar, da república e da viagem, com acerto via Pix.
Projeto de portfólio: o app não existe, só o site.

## O que tem aqui

- Simulador da conta: marque quem consumiu cada item e o rateio é recalculado na hora, com os 10% proporcionais ao consumo.
- Divisão em centavos inteiros: a sobra de cada divisão vai para quem tem a maior fração, e a soma das partes sempre bate com a comanda.
- Acerto da república: cruza quem pagou cada conta e reduz o número de Pix entre os moradores.
- Layout responsivo do celular ao desktop, menu recolhível, navegação por teclado e textos para leitor de tela.

## Stack

React 19, TypeScript, Vite e Tailwind CSS v4. Fontes Instrument Sans e IBM Plex Mono.

## Rodar

```bash
npm install
npm run dev
```

A lógica de divisão fica em `src/data.ts`.
