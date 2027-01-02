import { useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';

import { useAuth } from '../../context/AuthContext';
import { supabase } from '../../services/supabase';
import CustomButton from '../../components/CustomButton';
import { COLORS } from '../../constants/colors';
import { FONT_SIZE, RADIUS, SPACING } from '../../constants/theme';

export default function Profile() {
    const { user } = useAuth();
    const [busy, setBusy] = useState(false);
    const [error, setError] = useState('');
    if (!user) return null;

    const name = user.user_metadata?.full_name?.trim() || user.email?.split('@')[0] || 'Member';
    const initials = name.split(/\s+/).slice(0, 2).map(word => word[0]).join('').toUpperCase();

    async function logout() {
        setBusy(true);
        setError('');
        try {
            await AsyncStorage.removeItem('feed-' + user.id).catch(() => {});
            const { error } = await supabase.auth.signOut({ scope: 'local' });
            if (error) throw error;
        } catch (err) {
            setError(err.message);
        } finally {
            setBusy(false);
        }
    }

    return (
        <SafeAreaView style={styles.screen} edges={['top']}>
            <ScrollView contentContainerStyle={styles.content}>
                <Text style={styles.title}>Profile</Text>
                <View style={styles.card}>
                    <View style={styles.avatar}>
                        <Text style={styles.initials}>{initials}</Text>
                    </View>
                    <Text style={styles.name}>{name}</Text>
                    <Text style={styles.status}>Signed in on this device</Text>
                    <View style={styles.details}>
                        <Ionicons name="mail-outline" size={22} color={COLORS.primary} />
                        <View style={{ flex: 1 }}>
                            <Text style={styles.label}>Email address</Text>
                            <Text selectable style={styles.email}>{user.email}</Text>
                        </View>
                    </View>
                </View>
                {!!error && <Text style={{ color: COLORS.error }}>{error}</Text>}
                <CustomButton title={busy ? 'Signing out…' : 'Sign out'}
                    variant="outline" icon="log-out-outline" disabled={busy} onPress={logout} />
            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    screen: { flex: 1, backgroundColor: COLORS.background },
    content: { padding: SPACING.lg, gap: SPACING.xl, maxWidth: 540, width: '100%', alignSelf: 'center' },
    title: { fontSize: FONT_SIZE.xxl, color: COLORS.text, fontWeight: 'bold' },
    card: {
        padding: SPACING.xl, alignItems: 'center', backgroundColor: COLORS.surface,
        borderRadius: RADIUS.lg, borderColor: COLORS.border, borderWidth: 1,
    },
    avatar: {
        width: 80, height: 80, borderRadius: RADIUS.full, backgroundColor: COLORS.primary,
        alignItems: 'center', justifyContent: 'center', marginBottom: SPACING.lg,
    },
    initials: { fontSize: FONT_SIZE.xxl, fontWeight: 'bold', color: COLORS.textOnPrimary },
    name: { fontSize: FONT_SIZE.xl, fontWeight: 'bold', color: COLORS.text, textAlign: 'center' },
    status: { color: COLORS.textSecondary, marginTop: SPACING.xs },
    details: {
        alignSelf: 'stretch', flexDirection: 'row', alignItems: 'center', gap: SPACING.md,
        marginTop: SPACING.xl, paddingTop: SPACING.xl, borderTopWidth: 1, borderColor: COLORS.border,
    },
    label: { color: COLORS.textSecondary, fontSize: FONT_SIZE.sm },
    email: { color: COLORS.text, fontSize: FONT_SIZE.md, marginTop: SPACING.xs },
});
