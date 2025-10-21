"use client";
import React, { useEffect, useState, useRef, useCallback } from 'react';

// Use a ref to store the Service Worker registration object
// This prevents re-running the effect when the state/ref changes
export default function UpdateChecker() {
    const [updateReady, setUpdateReady] = useState(false);
    const registrationRef = useRef<ServiceWorkerRegistration | null>(null);

    const handleRefresh = useCallback(() => {
        const registration = registrationRef.current;
        if (registration && registration.waiting) {
            // 1. Set up a one-time listener for the new Service Worker taking control
            // Once the new worker is active, the controller will change, and we reload the page.
            navigator.serviceWorker.addEventListener('controllerchange', () => {
                console.log("Service Worker controller changed. Forcing page reload.");
                window.location.reload();
            }, { once: true });

            // 2. Send a message to the waiting Service Worker to trigger skipWaiting()
            console.log("Sending 'SKIP_WAITING' message to waiting Service Worker.");
            registration.waiting.postMessage({ type: 'SKIP_WAITING' });

            // Hide the update prompt immediately
            setUpdateReady(false);
        }
    }, []);

    useEffect(() => {
        // Check if Service Worker is supported
        if ('serviceWorker' in navigator) {
            navigator.serviceWorker.ready.then(registration => {
                registrationRef.current = registration;

                // Function to check for updatefound and set up listeners
                const trackWorker = (reg: ServiceWorkerRegistration) => {
                    const installingWorker = reg.installing;
                    if (installingWorker) {
                        installingWorker.addEventListener('statechange', () => {
                            // Check if the worker is installed and a previous worker is controlling the page
                            if (installingWorker.state === 'installed' && navigator.serviceWorker.controller) {
                                console.log("New Service Worker installed and waiting.");
                                setUpdateReady(true);
                            }
                        });
                    }
                };

                // Initial check in case the update was found before the page loaded
                if (registration.waiting) {
                     setUpdateReady(true);
                }

                // Listen for the update event dispatched by the service worker registration
                registration.addEventListener('updatefound', () => trackWorker(registration));

            }).catch(error => {
                console.error('Service Worker registration failed:', error);
            });
        }
    }, []);

    if (!updateReady) {
        return null;
    }

    return (
        <div className="fixed bottom-0 left-0 right-0 p-3 bg-yellow-500 text-gray-900 text-sm font-semibold z-50 shadow-lg flex items-center justify-center space-x-4">
            <p className="tracking-wide">
                🚀 A new version of the application is available!
            </p>
            <button
                onClick={handleRefresh}
                className="px-4 py-2 bg-yellow-700 text-white rounded-lg shadow-md hover:bg-yellow-800 transition transform hover:scale-[1.02] active:scale-95"
                aria-label="Refresh to apply new update"
            >
                Refresh Now
            </button>
        </div>
    );
}
