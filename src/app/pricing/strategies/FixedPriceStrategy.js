// Strategy: preço fixo (retorna base)
class FixedPriceStrategy {
  calculate(order) {
    return order.context.base || 0;
  }
}

module.exports = FixedPriceStrategy;
