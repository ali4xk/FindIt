import { useCallback, useState } from 'react';
import { useFocusEffect } from 'expo-router';
import AsyncStorage from '@react-native-async-storage/async-storage';
import NetInfo from '@react-native-community/netinfo';
import { getPosts, getItem } from '../services/posts';
import { getClaims } from '../services/claims';
import { useAuth } from '../context/AuthContext';

export default function useRecords(screen, id) {
    const { user } = useAuth();
    const [data, setData] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [version, setVersion] = useState(0);
    const userId = user?.id;

    useFocusEffect(useCallback(() => {
        let active = true;
        async function load() {
            if (!userId) return;
            setLoading(true);
            setError('');
            try {
                // Only the feed is cached. Never save verification answers or signed URLs.
                const key = 'feed-' + userId;
                if (screen === 'feed') {
                    const cached = await AsyncStorage.getItem(key).catch(() => null);
                    if (active && cached) setData(JSON.parse(cached));
                }
                const network = await NetInfo.fetch();
                if (network.isConnected === false || network.isInternetReachable === false) {
                    throw new Error('You are offline. Reconnect to refresh.');
                }
                let result;
                if (screen === 'claims') result = await getClaims();
                else if (screen === 'item') result = [await getItem(id)];
                else result = await getPosts(screen === 'mine' ? userId : null);
                if (!active) return;
                setData(result);
                if (screen === 'feed') {
                    const cache = result.slice(0, 50).map(post => ({ ...post, image: null }));
                    await AsyncStorage.setItem(key, JSON.stringify(cache)).catch(() => {});
                }
            } catch (e) {
                if (active) setError(e.message || 'Could not load data.');
            } finally {
                if (active) setLoading(false);
            }
        }
        load();
        return () => { active = false; };
    }, [screen, id, userId, version]));

    return { data, loading, error, refresh: () => setVersion(v => v + 1) };
}
