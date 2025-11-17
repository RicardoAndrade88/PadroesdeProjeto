// Subject (Observable) simples
class Subject {
  constructor() {
    this.observers = [];
  }
  attach(observer) {
    this.observers.push(observer);
  }
  detach(observer) {
    this.observers = this.observers.filter(o => o !== observer);
  }
  notify(event) {
    for (const o of this.observers) {
      if (typeof o.update === 'function') {
        o.update(event);
      }
    }
  }
}

module.exports = Subject;
