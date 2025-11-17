const WithPriorityDecorator = require('./decorators/WithPriorityDecorator');
const WithWarrantyDecorator = require('./decorators/WithWarrantyDecorator');

class Order {
  constructor(service, context = {}, pricingStrategy, subject) {
    this.service = service;
    this.context = context;
    this.pricingStrategy = pricingStrategy;
    this.subject = subject;
    this.decorator = null; // base component
    this.total = 0;
  }

  calculateTotal() {
    const basePrice = this.pricingStrategy.calculate(this);
    let composed = {
      getPrice: () => basePrice,
      description: () => this.service.name
    };
    // aplicar decoradores em cadeia (se houver)
    if (this.decoratorChain && this.decoratorChain.length) {
      for (const d of this.decoratorChain) {
        if (d === 'priority') composed = new WithPriorityDecorator(composed);
        if (d === 'warranty') composed = new WithWarrantyDecorator(composed);
      }
    }
    this.total = composed.getPrice();
    return this.total;
  }

  applyDecorator(name) {
    if (!this.decoratorChain) this.decoratorChain = [];
    this.decoratorChain.push(name);
  }

  getTotal() {
    return this.total;
  }

  publish() {
    if (this.subject) {
      this.subject.notify({ type: 'order_created', payload: { service: this.service.type, total: this.total }});
    }
  }
}

module.exports = Order;
