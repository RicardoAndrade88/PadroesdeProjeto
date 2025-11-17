// Decorator: adiciona prioridade ao pedido
class WithPriorityDecorator {
  constructor(component) {
    this.component = component;
  }
  getPrice() {
    return this.component.getPrice() + 50; // custo fixo de prioridade
  }
  description() {
    return this.component.description() + ' + Prioridade';
  }
}

module.exports = WithPriorityDecorator;
