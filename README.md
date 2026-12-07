# Cronômetro

A minimalist stopwatch for the browser, built with HTML, CSS and vanilla JavaScript — start, pause and reset a timer displayed as `HH:MM:SS`.

**English** · [Português](#português)

## Overview

Cronômetro is a single-screen web app that measures elapsed time without any library, build step or server. The interface is deliberately simple: a large digital display with hour, minute and second labels, plus three controls — Start, Pause and Stop. It runs completely offline once the files are on disk.

## Features

- **Start** begins counting in one-second ticks. Pressing it again while the timer is already running has no effect, so multiple intervals cannot stack up.
- **Pause** stops the active interval while preserving the elapsed time; Start resumes from that point.
- **Stop** halts the timer and resets the display to `00:00:00`.
- Automatic rollover: 60 seconds become one minute and 60 minutes become one hour.
- Zero-padded, two-digit output for every unit (e.g. `01:07:09`).
- Responsive dark UI: the display uses `clamp()` for fluid typography and a `max-width: 480px` breakpoint adjusts the controls for phones.
- Visual feedback on the controls through `:focus` states (green for Start, amber for Pause, red for Stop).
- Keyboard accessible: the controls are native `<button>` elements.

## Tech stack

| Layer | Details |
| --- | --- |
| Markup | HTML5 |
| Styling | CSS3 — Flexbox, `clamp()`, media query, transitions |
| Behavior | Vanilla JavaScript — `setInterval`, DOM events and text updates |
| Dependencies | None |

## Project structure

```text
cronometro/
├── index.html   # Display, unit labels and Start/Pause/Stop buttons
├── style.css    # Dark theme, responsive layout and button states
└── index.js     # Timer state, interval control and formatting
```

## Getting started

No build or package manager is required.

1. Clone the repository:

   ```bash
   git clone https://github.com/Wendelljca/cronometro.git
   ```

2. Open `index.html` in any modern browser — or serve the folder locally:

   ```bash
   python3 -m http.server 8000
   # http://localhost:8000
   ```

## How it works

The script keeps three module-level counters (`hours`, `minutes`, `seconds`) plus an `interval` handle. `start()` creates a one-second interval only if none is active, `pause()` clears it, and `stop()` clears it and resets the counters. On every tick, `counting()` increments the seconds, handles the 60-second and 60-minute rollovers, and writes the formatted value to `#counter`. A small `twoDigits()` helper pads single-digit values with a leading zero.

## Notes

- Time is counted by accumulating ticks rather than comparing timestamps, so background-tab throttling can make the display drift on long runs. Refreshing the page always resets it.
- The page language is Portuguese (`lang="pt-BR"`), while the control labels are in English.
- The focused button keeps its colored state after a click, because the colors are applied with `:focus`.

## Course context

Personal project (November 2026), built to practise DOM manipulation, timers and responsive CSS.

---

## Português

### Visão geral

Cronômetro é uma aplicação de página única que mede o tempo decorrido no navegador, sem bibliotecas, build ou servidor. A interface é intencionalmente simples: um mostrador grande com horas, minutos e segundos e três controles — Start, Pause e Stop. Depois de baixar os arquivos, funciona totalmente offline.

### Funcionalidades

- **Start** inicia a contagem em intervalos de um segundo; clicar de novo com o cronômetro em andamento não cria intervalos duplicados.
- **Pause** congela a contagem e mantém o tempo decorrido; Start retoma do mesmo ponto.
- **Stop** para o cronômetro e volta o mostrador para `00:00:00`.
- Virada automática: 60 segundos viram um minuto e 60 minutos viram uma hora.
- Todos os valores são exibidos com dois dígitos (`01:07:09`).
- Interface escura e responsiva, com tipografia fluida via `clamp()` e ajuste específico para telas de até 480 px.
- Retorno visual nos botões por `:focus` (verde no Start, âmbar no Pause, vermelho no Stop).
- Controles são `<button>` nativos, acessíveis por teclado.

### Tecnologias

HTML5, CSS3 (Flexbox, `clamp()`, media query e transições) e JavaScript puro (`setInterval`, eventos e atualização do DOM). Nenhuma dependência externa.

### Estrutura

```text
cronometro/
├── index.html   # Mostrador, rótulos das unidades e botões
├── style.css    # Tema escuro, layout responsivo e estados dos botões
└── index.js     # Estado do cronômetro, intervalo e formatação
```

### Como executar

1. Clone o repositório:

   ```bash
   git clone https://github.com/Wendelljca/cronometro.git
   ```

2. Abra `index.html` no navegador. Se preferir um servidor local:

   ```bash
   python3 -m http.server 8000
   # http://localhost:8000
   ```

### Como funciona

O script mantém os contadores `hours`, `minutes` e `seconds` e um identificador de intervalo (`interval`). `start()` só cria o `setInterval` quando não existe um ativo; `pause()` limpa o intervalo; `stop()` limpa e zera os contadores. A cada segundo, `counting()` incrementa os segundos, trata a virada de 60 segundos/minutos e escreve o valor formatado em `#counter`. A função `twoDigits()` adiciona o zero à esquerda.

### Observações

- A contagem acumula ticks em vez de comparar horários reais, então a limitação de abas em segundo plano pode causar pequenos desvios em execuções longas. Recarregar a página sempre zera o cronômetro.
- O idioma da página é português (`lang="pt-BR"`), mas os rótulos dos botões estão em inglês.
- O botão clicado mantém a cor de destaque, pois os estados são aplicados com `:focus`.

### Contexto do projeto

Projeto pessoal (novembro de 2026), desenvolvido para praticar manipulação do DOM, timers e CSS responsivo.
