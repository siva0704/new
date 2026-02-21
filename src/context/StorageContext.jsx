import { createContext, useContext, useState, useEffect } from 'react';
import { DEMO_DATA } from '../data/demoData';

const StorageContext = createContext();

export const StorageProvider = ({ children }) => {
    const [currentUser, setCurrentUser] = useState(null);
    const [data, setData] = useState({
        users: [],
        documents: [],
        threads: [],
        activity: []
    });
    const [isLoading, setIsLoading] = useState(true);

    // Initialize Data from LocalStorage or Seed with Demo Data
    useEffect(() => {
        const initializeData = () => {
            const storedData = localStorage.getItem('nexus_core_data');
            let parsedData = null;

            if (storedData) {
                try {
                    parsedData = JSON.parse(storedData);
                } catch (e) {
                    console.error("Data corruption detected, resetting...", e);
                }
            }

            // Verify Data Integrity (Must have users/docs/threads) - If empty, RE-SEED
            if (parsedData && parsedData.users && parsedData.users.length > 0) {
                setData(parsedData);
            } else {
                // Seed initial data (Fixes "Missing Content" issue)
                console.log("Seeding Demo Data...");
                localStorage.setItem('nexus_core_data', JSON.stringify(DEMO_DATA));
                setData(DEMO_DATA);
            }

            // Check for active session
            const storedSession = localStorage.getItem('nexus_session_user');
            if (storedSession) {
                setCurrentUser(JSON.parse(storedSession));
            }

            setIsLoading(false);
        };

        initializeData();
    }, []);

    // Sync Data to LocalStorage whenever it changes
    useEffect(() => {
        if (!isLoading) {
            localStorage.setItem('nexus_core_data', JSON.stringify(data));
            // Dispatch a custom event for SyncContext to pick up
            window.dispatchEvent(new CustomEvent('nexus-local-change', { detail: data }));
        }
    }, [data, isLoading]);

    // Actions
    const login = (email, password) => {
        const user = data.users.find(u => u.email === email && u.password === password);
        if (user) {
            setCurrentUser(user);
            localStorage.setItem('nexus_session_user', JSON.stringify(user));
            // Log activity
            const newActivity = { id: Date.now(), type: 'login', user: user.name, detail: 'accessed system', time: 'Just now' };
            setData(prev => ({ ...prev, activity: [newActivity, ...prev.activity] }));
            return { success: true, user };
        }
        return { success: false, error: 'Invalid credentials. Try sarah@nexus.corp / admin' };
    };

    const logout = () => {
        setCurrentUser(null);
        localStorage.removeItem('nexus_session_user');
        // Secure Logout: Deep clean
        localStorage.removeItem('nexus_core_data');
        window.location.reload(); // Force reload to clear memory state
    };

    // Public method for SyncContext to update state without triggering a broadcast loop
    const updateDataFromSync = (newData) => {
        setData(prev => {
            // Granular Protection: Only overwrite if remote has data
            const cleanData = { ...prev };

            if (newData.users?.length > 0) cleanData.users = newData.users;
            if (newData.documents?.length > 0) cleanData.documents = newData.documents;
            if (newData.threads?.length > 0) cleanData.threads = newData.threads;
            if (newData.activity?.length > 0) cleanData.activity = newData.activity;

            return cleanData;
        });
    };

    const addDocument = (doc) => {
        const newDoc = { ...doc, id: 'd' + Date.now(), uploadedBy: currentUser.name, date: new Date().toISOString().split('T')[0] };
        setData(prev => ({ ...prev, documents: [newDoc, ...prev.documents] }));

        // Log activity
        const newActivity = { id: Date.now(), type: 'upload', user: currentUser.name, detail: `uploaded ${doc.name}`, time: 'Just now' };
        setData(prev => ({ ...prev, activity: [newActivity, ...prev.activity] }));
    };

    const sendMessage = (threadId, text) => {
        const newMessage = { id: 'm' + Date.now(), text, senderId: currentUser.id, time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) };

        setData(prev => ({
            ...prev,
            threads: prev.threads.map(t =>
                t.id === threadId
                    ? { ...t, messages: [...t.messages, newMessage], lastMessage: { text, sender: currentUser.name, time: 'Just now' } }
                    : t
            )
        }));
    };

    const addUser = (newUser) => {
        const user = {
            id: 'u' + Date.now(),
            ...newUser,
            avatar: newUser.name.split(' ')[0], // Simple avatar logic
            status: 'offline'
        };

        setData(prev => {
            const updatedUsers = [...prev.users, user];
            return { ...prev, users: updatedUsers };
        });

        // Log activity
        const newActivity = { id: Date.now(), type: 'system', user: currentUser?.name || 'SYSTEM', detail: `created user ${newUser.name}`, time: 'Just now' };
        setData(prev => ({ ...prev, activity: [newActivity, ...prev.activity] }));

        return { success: true };
    };

    const verifyEmail = (email) => {
        return data.users.some(u => u.email === email);
    };

    const resetPassword = (email, newPassword) => {
        let userFound = false;

        setData(prev => {
            const updatedUsers = prev.users.map(u => {
                if (u.email === email) {
                    userFound = true;
                    return { ...u, password: newPassword };
                }
                return u;
            });
            return { ...prev, users: updatedUsers };
        });

        if (userFound) {
            // Log activity
            const newActivity = { id: Date.now(), type: 'security', user: 'SYSTEM', detail: `password reset for ${email}`, time: 'Just now' };
            setData(prev => ({ ...prev, activity: [newActivity, ...prev.activity] }));
            return { success: true };
        }
        return { success: false, error: 'USER_NOT_FOUND' };
    };

    const updateUserSettings = (settings) => {
        if (!currentUser) return;

        const updatedUser = { ...currentUser, settings };
        setCurrentUser(updatedUser);

        setData(prev => ({
            ...prev,
            users: prev.users.map(u => u.id === currentUser.id ? updatedUser : u)
        }));

        localStorage.setItem('nexus_session_user', JSON.stringify(updatedUser)); // Update session
        return { success: true };
    };

    const deleteDocument = (id) => {
        setData(prev => ({
            ...prev,
            documents: prev.documents.filter(d => d.id !== id)
        }));

        // Log activity
        const newActivity = { id: Date.now(), type: 'system', user: currentUser?.name || 'SYSTEM', detail: `deleted file ${id}`, time: 'Just now' };
        setData(prev => ({ ...prev, activity: [newActivity, ...prev.activity] }));
    };

    return (
        <StorageContext.Provider value={{
            currentUser,
            data,
            isLoading,
            login,
            logout,
            addDocument,
            sendMessage,
            updateDataFromSync,
            addUser,
            verifyEmail,
            resetPassword,
            updateUserSettings,
            deleteDocument
        }}>
            {children}
        </StorageContext.Provider>
    );
};

export const useStorage = () => useContext(StorageContext);
