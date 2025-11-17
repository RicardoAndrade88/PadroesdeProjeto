const assert = require('assert');
const FixedPriceStrategy = require('../app/pricing/strategies/FixedPriceStrategy');
const HourlyPriceStrategy = require('../app/pricing/strategies/HourlyPriceStrategy');
const ServiceFactory = require('../app/models/ServiceFactory');
const Order = require('../app/order/Order');
const Subject = require('../app/notifications/Subject');

function testFixedStrategy() {
  const service = ServiceFactory.create('decoration');
  const strategy = new FixedPriceStrategy();
  const order = new Order(service, { base: 200 }, strategy, new Subject());
  order.calculateTotal();
  assert.strictEqual(order.getTotal(), 200, 'FixedPriceStrategy deveria retornar base');
  console.log('testFixedStrategy OK');
}

function testHourlyStrategy() {
  const service = ServiceFactory.create('electric');
  const strategy = new HourlyPriceStrategy();
  const order = new Order(service, { hours: 3, rate: 80 }, strategy, new Subject());
  order.calculateTotal();
  assert.strictEqual(order.getTotal(), 240, 'HourlyPriceStrategy deveria calcular hours*rate');
  console.log('testHourlyStrategy OK');
}

function testDecorators() {
  const service = ServiceFactory.create('decoration');
  const strategy = new FixedPriceStrategy();
  const order = new Order(service, { base: 100 }, strategy, new Subject());
  order.applyDecorator('priority');
  order.applyDecorator('warranty');
  order.calculateTotal();
  // base 100, priority +50 => 150, warranty +10% => 165
  assert.strictEqual(Math.round(order.getTotal()), 165, 'Decorators deveriam compor preço corretamente');
  console.log('testDecorators OK');
}

function runAll() {
  testFixedStrategy();
  testHourlyStrategy();
  testDecorators();
  console.log('\nTodos os testes concluídos.');
}

runAll();
