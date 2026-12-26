import { createContext, useContext, useEffect, useState } from 'react';
import { AppState, Platform } from 'react-native';
import { supabase } from '../services/supabase';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
    const [session, setSession] = useState(undefined);

    useEffect(() => {
        // The first event also restores the previous sign-in.
        const { data } = supabase.auth.onAuthStateChange((event, next) => setSession(next));
        const listener = Platform.OS !== 'web' && AppState.addEventListener('change', state => {
            if (state === 'active') supabase.auth.startAutoRefresh();
            else supabase.auth.stopAutoRefresh();
        });
        return () => {
            data.subscription.unsubscribe();
            if (listener) listener.remove();
        };
    }, []);

    return (
        <AuthContext.Provider value={{ user: session?.user, loading: session === undefined }}>
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    return useContext(AuthContext);
}
