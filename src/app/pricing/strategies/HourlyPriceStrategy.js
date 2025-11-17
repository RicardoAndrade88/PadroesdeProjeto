// Strategy: preço por hora
class HourlyPriceStrategy {
  calculate(order) {
    const hours = order.context.hours || 1;
    const rate = order.context.rate || (order.context.base || 0);
    return hours * rate;
  }
}

module.exports = HourlyPriceStrategy;
