import { createContext, useContext, useEffect, useState, useRef } from 'react';
import * as Y from 'yjs';
import { WebrtcProvider } from 'y-webrtc';
import { useStorage } from './StorageContext';

const SyncContext = createContext();

export const SyncProvider = ({ children }) => {
    const { updateDataFromSync, currentUser } = useStorage();
    const [isConnected, setIsConnected] = useState(false);
    const [peerCount, setPeerCount] = useState(0);
    const ydoc = useRef(new Y.Doc());
    const provider = useRef(null);

    // Initialize P2P Sync
    useEffect(() => {
        if (!currentUser) return;

        // StrictMode Safety: Cleanup previous instance if it exists
        if (provider.current) {
            provider.current.destroy();
            provider.current = null;
        }

        const roomName = 'nexus-core-grid-v2';

        try {
            provider.current = new WebrtcProvider(roomName, ydoc.current, {
                signaling: ['wss://signaling.yjs.dev', 'wss://y-webrtc-signaling-eu.herokuapp.com', 'wss://y-webrtc-signaling-us.herokuapp.com'],
                password: null,
            });

            provider.current.on('status', event => setIsConnected(event.connected));
            provider.current.on('peers', ({ webrtcPeers }) => setPeerCount(webrtcPeers.size));

            const yMap = ydoc.current.getMap('nexus-data');

            // Remote Sync -> Local State
            yMap.observeDeep((events, transaction) => {
                if (transaction && transaction.origin !== 'local') {
                    const syncedData = yMap.toJSON();
                    // Deep validation: Check if we actually have content, not just empty arrays
                    const hasDocs = syncedData.documents && syncedData.documents.length > 0;
                    const hasUsers = syncedData.users && syncedData.users.length > 0;

                    if (hasDocs || hasUsers) {
                        updateDataFromSync(syncedData);
                    }
                }
            });
        } catch (err) {
            console.warn('Sync initialization warning:', err);
        }

        // Cleanup
        return () => {
            if (provider.current) {
                provider.current.disconnect();
                provider.current.destroy();
                provider.current = null;
            }
        };
    }, [currentUser]);

    // Local State -> Remote Sync
    // We listen to the custom event dispatched by StorageContext
    useEffect(() => {
        const handleLocalChange = (e) => {
            if (!provider.current) return;
            const yMap = ydoc.current.getMap('nexus-data');
            const newData = e.detail;

            ydoc.current.transact(() => {
                Object.keys(newData).forEach(key => {
                    // We just overwrite the Yjs map with local state for now
                    // In a real CDRT implementation we would be more granular
                    yMap.set(key, newData[key]);
                });
            }, 'local'); // Tag transaction as local so we don't re-sync it back
        };

        window.addEventListener('nexus-local-change', handleLocalChange);
        return () => window.removeEventListener('nexus-local-change', handleLocalChange);
    }, []);

    return (
        <SyncContext.Provider value={{ isConnected, peerCount }}>
            {children}
        </SyncContext.Provider>
    );
};

export const useSync = () => useContext(SyncContext);
