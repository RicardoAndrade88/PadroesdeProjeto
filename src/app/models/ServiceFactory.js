// Factory Method simples
class Service {
  constructor({ name = 'Generic', type = 'generic' } = {}) {
    this.name = name;
    this.type = type;
  }
}

class DecorationService extends Service {
  constructor(props) {
    super(Object.assign({ type: 'decoration', name: 'Serviço de Decoração' }, props));
  }
}

class ElectricService extends Service {
  constructor(props) {
    super(Object.assign({ type: 'electric', name: 'Serviço Elétrico' }, props));
  }
}

class ServiceFactory {
  static create(type, props = {}) {
    if (type === 'decoration') return new DecorationService(props);
    if (type === 'electric') return new ElectricService(props);
    return new Service(props);
  }
}

module.exports = ServiceFactory;
