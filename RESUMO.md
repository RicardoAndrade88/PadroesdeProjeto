Bernardo Stocco Kruschewsky Whehaibe 22000390  
Ricardo Andrade da Silva 23015945

9# RESUMO - Estudo dos Padrões de Projeto (PT-BR)

Este documento resume o estudo e a aplicação dos padrões de projeto usados no projeto *Finart Services Market*:
**Factory Method**, **Strategy**, **Observer** e **Decorator**. Cada padrão contém: descrição, problema que resolve, justificativa prática no projeto, benefícios e exemplo sintetizado.

---

## 1. Factory Method (Criacional)

**Descrição:** fornece uma interface para criar objetos em uma superclasse, mas permite que subclasses alterem o tipo de objetos que serão criados.

**Problema que resolve:** elimina o acoplamento direto entre o código que usa objetos e as classes concretas, evitando `if/else` ou `switch` espalhados para instanciar diferentes variantes.

**Justificativa no projeto:** no marketplace existe a necessidade de criar vários tipos de serviços (decoração, elétrica, pintura). O `ServiceFactory` encapsula essa lógica de criação, permitindo adicionar novos tipos sem modificar o cliente.

**Benefícios:**
- Extensibilidade: novos tipos de `Service` podem ser adicionados facilmente.
- Testabilidade: fábricas podem ser mockadas em testes.
- Organização: centraliza a lógica de construção.

**Como seria sem o padrão:** o código do servidor teria condicionais espalhadas com `new DecorationService()` / `new ElectricService()` — tornando difícil manter e escalar.

**Arquivo:** `src/app/models/ServiceFactory.js`

---

## 2. Strategy (Comportamental)

**Descrição:** define uma família de algoritmos, encapsula cada um e os torna intercambiáveis. Strategy permite que o algoritmo varie independentemente dos clientes que o utilizam.

**Problema que resolve:** algoritmos de cálculo (preço, comissão) mudam frequentemente; Strategy evita condicionais e permite trocar políticas em tempo de execução.

**Justificativa no projeto:** o cálculo de preço de um pedido pode seguir diferentes políticas (preço fixo, por hora, descontos). Cada política é implementada como uma Strategy.

**Benefícios:**
- Isolamento de algoritmos.
- Facilidade de teste.
- Possibilidade de trocar política em tempo de execução (por tipo de promoção, por exemplo).

**Arquivos:** `src/app/pricing/strategies/FixedPriceStrategy.js`, `HourlyPriceStrategy.js`

---

## 3. Observer (Comportamental)

**Descrição:** define uma dependência um-para-muitos entre objetos. Quando o estado de um objeto muda, todos os seus dependentes são notificados automaticamente.

**Problema que resolve:** múltiplos subsistemas precisam reagir a eventos (envio de e-mail, push, logs) e não devem ficar acoplados ao gerador de eventos.

**Justificativa no projeto:** ao criar ou atualizar um pedido, devemos notificar por e-mail, push e registrar logs. O Subject envia eventos e os Notifiers (Observers) se inscrevem.

**Benefícios:**
- Desacoplamento entre emissor de eventos e consumidores.
- Facilita adição/remover canais de notificação sem alterar o domínio.

**Arquivos:** `src/app/notifications/Subject.js`, `EmailNotifier.js`, `PushNotifier.js`

---

## 4. Decorator (Estrutural)

**Descrição:** permite anexar responsabilidades adicionais a um objeto dinamicamente. Decorators fornecem uma alternativa flexível à subclasse para estender funcionalidades.

**Problema que resolve:** combinando diversas opções/extras (prioridade, garantia, kit) gera uma explosão combinatória de subclasses se usarmos herança.

**Justificativa no projeto:** pedidos podem receber extras (prioridade, garantia). Decorators permitem compor essas funcionalidades sem criar classes para cada combinação.

**Benefícios:**
- Composição dinâmica de comportamentos.
- Menos classes necessárias.
- Boa legibilidade e mantendo a interface original.

**Arquivos:** `src/app/order/decorators/WithPriorityDecorator.js`, `WithWarrantyDecorator.js`

---

## Combinações e Observações
- **Factory + Strategy:** fábricas podem instanciar objetos com a strategy apropriada configurada.
- **Observer + Facade (opcional):** pode-se usar uma fachada para simplificar interação com o subsistema de notificações que internamente usa Observer.

---

## Referências
- Material de estudo: Refactoring.Guru (recomenda-se citar e usar os exemplos da plataforma nas seções do trabalho).

--- 
Fim do RESUMO.
