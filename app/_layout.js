import { Stack } from 'expo-router';
import { ActivityIndicator } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { AuthProvider, useAuth } from '../context/AuthContext';
import { COLORS } from '../constants/colors';

export default function RootLayout() {
    return <AuthProvider><Navigation /></AuthProvider>;
}

function Navigation() {
    const { user, loading } = useAuth();
    if (loading) return <ActivityIndicator style={{ flex: 1 }} color={COLORS.primary} />;

    return (
        <>
            <StatusBar style="light" />
            <Stack id="root" screenOptions={{
                headerShown: false,
                contentStyle: { backgroundColor: COLORS.background },
                animation: 'slide_from_right',
            }}>
                <Stack.Protected guard={!user}>
                    <Stack.Screen name="(auth)" />
                    <Stack.Screen name="index" />
                </Stack.Protected>
                <Stack.Protected guard={!!user}>
                    <Stack.Screen name="(tabs)" />
                    <Stack.Screen name="item/[id]" />
                    <Stack.Screen name="claim/[id]" />
                    <Stack.Screen name="edit-post/[id]" />
                </Stack.Protected>
            </Stack>
        </>
    );
}
