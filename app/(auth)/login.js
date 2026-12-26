import { supabase } from '../../services/supabase';
import { useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
} from 'react-native';

import { useRouter } from 'expo-router';

import AuthLayout from '../../components/AuthLayout';
import CustomInput from '../../components/CustomInput';
import CustomButton from '../../components/CustomButton';

import { COLORS } from '../../constants/colors';
import { FONT_SIZE, SPACING } from '../../constants/theme';

export default function Login() {
    const router = useRouter();

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const [message, setMessage] = useState('');
    const [busy, setBusy] = useState(false);

    async function handleLogin() {
        const address = email.trim();
        if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(address)) return setMessage('Enter a valid email address.');
        if (!password) return setMessage('Enter your password.');

        setBusy(true);
        setMessage('');
        try {
            const { error } = await supabase.auth.signInWithPassword({ email: address, password });
            if (error) throw error;
        } catch (error) {
            setMessage(error.message);
        } finally {
            setBusy(false);
        }
    }

    return (
        <AuthLayout activeTab="login">

            {/* Heading */}

            <View style={styles.heading}>
                <Text style={styles.title}>
                    Welcome back.
                </Text>

                <Text style={styles.subtitle}>
                    Sign in to your FindIt account.
                </Text>
            </View>

            {/* Login Form */}

            <View style={styles.form}>

                <CustomInput
                    label="Email address"
                    placeholder="Enter your email"
                    icon="mail-outline"
                    keyboardType="email-address"
                    value={email}
                    onChangeText={setEmail}
                />

                <CustomInput
                    label="Password"
                    placeholder="Enter your password"
                    icon="lock-closed-outline"
                    secureTextEntry
                    value={password}
                    onChangeText={setPassword}
                />

                {!!message && <Text style={{ color: COLORS.text }}>{message}</Text>}
                <CustomButton
                    disabled={busy}
                    title="Sign in"
                    icon="arrow-forward-outline"
                    onPress={handleLogin}
                />

            </View>

            {/* Registration Link */}

            <View style={styles.footer}>

                <Text style={styles.footerText}>
                    New to FindIt?
                </Text>

                <TouchableOpacity
                    onPress={() =>
                        router.replace('/(auth)/register')
                    }
                >
                    <Text style={styles.link}>
                        Create account
                    </Text>
                </TouchableOpacity>

            </View>

        </AuthLayout>
    );
}

const styles = StyleSheet.create({
    heading: {
        gap: SPACING.xs,
    },

    title: {
        color: COLORS.text,
        fontSize: FONT_SIZE.xxl,
        fontWeight: 'bold',
        letterSpacing: -0.5,
    },

    subtitle: {
        color: COLORS.textSecondary,
        fontSize: FONT_SIZE.sm,
        lineHeight: 22,
    },

    form: {
        gap: SPACING.xl,
        marginTop: SPACING.sm,
    },

    footer: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: SPACING.xs,
        marginTop: SPACING.md,
    },

    footerText: {
        color: COLORS.textSecondary,
        fontSize: FONT_SIZE.sm,
    },

    link: {
        color: COLORS.primary,
        fontSize: FONT_SIZE.sm,
        fontWeight: '600',
    },
});