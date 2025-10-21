const version = 'v1.0.8'
const originUrl = self.location.origin
const targetUrl = originUrl + '/courses'

self.addEventListener('push', function (event) {
    if (event.data) {
        const data = event.data.json()
        const options = {
            body: data.body,
            icon: data.icon || '/icon.png',
            badge: '/badge.png',
            vibrate: [100, 50, 100],
            data: {
                dateOfArrival: Date.now(),
                primaryKey: '2',
            },
        }
        event.waitUntil(self.registration.showNotification(data.title, options))
    }
})

self.addEventListener('notificationclick', function (event) {
    console.log('Notification click received.')
    event.notification.close()
    //   event.waitUntil(clients.openWindow('https://localhost:3004/courses'))
    event.waitUntil(
        // 1. Check for existing windows/tabs belonging to this service worker
        clients.matchAll({ type: 'window' }).then(function (clientList) {

            // 2. Try to find an existing tab to reuse
            for (const client of clientList) {
                console.log(client);
                
                // If the client is already focused, navigate it directly
                if (client.url.startsWith(originUrl)) {
                    // Focus the existing tab and then route it
                    return client.focus().then(() => client.navigate(targetUrl));
                }
            }

            // 3. If no existing tab is found, open a new window (fallback)
            if (clients.openWindow) {
                return clients.openWindow(targetUrl);
            }
        })
    );
})

self.addEventListener('message', (event) => {
    // Check if the message is the one requesting to skip waiting
    if (event.data && event.data.type === 'SKIP_WAITING') {
        console.log("Service Worker received SKIP_WAITING message. Activating immediately.");
        // Force the waiting Service Worker to become active
        self.skipWaiting();
    }
});
