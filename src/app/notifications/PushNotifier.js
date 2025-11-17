class PushNotifier {
  update(event) {
    // Em aplicação real aqui se enviaria uma notificação push
    console.log('[PushNotifier] Enviando push:', event.type, event.payload);
  }
}

module.exports = PushNotifier;
