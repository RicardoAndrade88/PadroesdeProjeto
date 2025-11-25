#Bernardo Stocco Kruschewsky Whehaibe 22000390
#Ricardo Andrade da Silva 23015945

# Finart Services Market

Marketplace de serviços autônomos (projeto de estudo) que ilustra a aplicação de padrões de projeto: **Factory Method**, **Strategy**, **Observer** e **Decorator**.

## Estrutura do projeto
```
finart_full/
├─ package.json
├─ README.md
├─ RESUMO.md
├─ src/
│  ├─ index.js
│  ├─ app/
│  │  ├─ models/
│  │  │  └─ ServiceFactory.js
│  │  ├─ pricing/
│  │  │  └─ strategies/
│  │  │     ├─ FixedPriceStrategy.js
│  │  │     └─ HourlyPriceStrategy.js
│  │  ├─ notifications/
│  │  │  ├─ Subject.js
│  │  │  ├─ EmailNotifier.js
│  │  │  └─ PushNotifier.js
│  │  └─ order/
│  │     ├─ Order.js
│  │     └─ decorators/
│  │        ├─ WithPriorityDecorator.js
│  │        └─ WithWarrantyDecorator.js
│  └─ tests/
│     ├─ pricing.test.js
│     └─ run_tests.js
```

## Como executar
1. `npm install`
2. `npm start` — inicia um servidor simples em `http://localhost:3000`
3. `npm test` — executa testes simples (script `node src/tests/run_tests.js`)

## Onde procurar os padrões no código
- **Factory Method**: `src/app/models/ServiceFactory.js`
- **Strategy**: `src/app/pricing/strategies/`
- **Observer**: `src/app/notifications/`
- **Decorator**: `src/app/order/decorators/`

## Objetivo
Fornecer um exemplo prático e bem documentado dos padrões pedidos pelo trabalho acadêmico, com justificativas, exemplos de uso e código organizado para fácil leitura.

