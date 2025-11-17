// Exemplo de notifier (Observer)
class EmailNotifier {
  update(event) {
    // Em aplicação real aqui se enviaria um e-mail
    console.log('[EmailNotifier] Enviando e-mail:', event.type, event.payload);
  }
}

module.exports = EmailNotifier;
