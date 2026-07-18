

if('serviceWorker' in navigator) {
    navigator.serviceWorker.register('./sw.js')
    .then(() => console.log('Service Worker registrado'))
    .catch((error) => console.log('Falha ao registrar o Service Worker', error));
}