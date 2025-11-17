// Decorator: adiciona garantia ao pedido (percentual)
class WithWarrantyDecorator {
  constructor(component) {
    this.component = component;
  }
  getPrice() {
    return this.component.getPrice() * 1.10; // +10% do preço
  }
  description() {
    return this.component.description() + ' + Garantia';
  }
}

module.exports = WithWarrantyDecorator;
