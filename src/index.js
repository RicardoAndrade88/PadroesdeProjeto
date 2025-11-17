const express = require('express');
const ServiceFactory = require('./app/models/ServiceFactory');
const FixedPriceStrategy = require('./app/pricing/strategies/FixedPriceStrategy');
const HourlyPriceStrategy = require('./app/pricing/strategies/HourlyPriceStrategy');
const Order = require('./app/order/Order');
const Subject = require('./app/notifications/Subject');
const EmailNotifier = require('./app/notifications/EmailNotifier');
const PushNotifier = require('./app/notifications/PushNotifier');

const app = express();
app.use(express.json());

const notifications = new Subject();
notifications.attach(new EmailNotifier());
notifications.attach(new PushNotifier());

app.get('/', (req, res) => {
  res.send('Finart Services Market - demo de padrões');
});

// rota de exemplo: criar um pedido simples
app.post('/demo/order', (req, res) => {
  // body: { serviceType: 'decoration', base: 200, hours: 2, strategy: 'fixed', extras: ['priority'] }
  const body = req.body;
  const service = ServiceFactory.create(body.serviceType, { name: body.serviceType });
  // escolha de strategy
  const strategy = body.strategy === 'hourly' ? new HourlyPriceStrategy() : new FixedPriceStrategy();
  const order = new Order(service, { base: body.base || 100, hours: body.hours || 1 }, strategy, notifications);

  // aplicar decorators conforme extras
  if (Array.isArray(body.extras)) {
    for (const ex of body.extras) {
      if (ex === 'priority') order.applyDecorator('priority');
      if (ex === 'warranty') order.applyDecorator('warranty');
    }
  }

  order.calculateTotal();
  order.publish(); // notifica observers

  res.json({
    message: 'Pedido criado (demo)',
    service: service.type,
    total: order.getTotal()
  });
});

const port = process.env.PORT || 3000;
app.listen(port, () => console.log(`Servidor rodando em http://localhost:${port}`));
