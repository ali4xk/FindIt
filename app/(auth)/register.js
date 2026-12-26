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

export default function Register() {
    const router = useRouter();

    const [fullName, setFullName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');

    const [pendingEmail, setPendingEmail] = useState('');
    const [code, setCode] = useState('');
    const [message, setMessage] = useState('');
    const [busy, setBusy] = useState(false);

    async function handleRegister() {
        const address = email.trim();
        if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(address)) return setMessage('Enter a valid email address.');
        if (!password) return setMessage('Enter your password.');
        if (!fullName.trim() || fullName.trim().length > 80) return setMessage('Enter a name up to 80 characters.');
        if (password.length < 8) return setMessage('Use at least 8 characters for your password.');
        if (password !== confirmPassword) return setMessage('Passwords do not match.');

        setBusy(true);
        setMessage('');
        try {
            const { data, error } = await supabase.auth.signUp({
                email: address, password,
                options: { data: { full_name: fullName.trim() } },
            });
            if (error) throw error;
            if (!data.session) {
                setPendingEmail(address);
                setPassword('');
                setConfirmPassword('');
            }
        } catch (error) {
            setMessage(error.message);
        } finally {
            setBusy(false);
        }
    }

    async function verifyEmail() {
        if (!code.trim()) return setMessage('Enter the code from your email.');
        setBusy(true);
        setMessage('');
        try {
            const { error } = await supabase.auth.verifyOtp({
                email: pendingEmail, token: code.trim(), type: 'email',
            });
            if (error) throw error;
        } catch (error) {
            setMessage(error.message);
        } finally {
            setBusy(false);
        }
    }

    if (pendingEmail) {
        return (
            <AuthLayout activeTab="register">
                <View style={styles.form}>
                    <Text style={styles.title}>Check your email</Text>
                    <Text style={styles.subtitle}>Enter the code sent to {pendingEmail}.</Text>
                    <CustomInput
                        label="Verification code"
                        placeholder="Enter your code"
                        keyboardType="number-pad"
                        value={code}
                        onChangeText={setCode}
                    />
                    {!!message && <Text style={{ color: COLORS.text }}>{message}</Text>}
                    <CustomButton
                        disabled={busy}
                        title={busy ? 'Verifying…' : 'Verify email'}
                        icon="mail-outline"
                        onPress={verifyEmail}
                    />
                    <Text style={styles.subtitle}>
                        If you received a link, open it and return here to sign in.
                    </Text>
                    <TouchableOpacity disabled={busy} onPress={() => {
                        setMessage('');
                        setCode('');
                        setPendingEmail('');
                    }}>
                        <Text style={styles.link}>Back to registration</Text>
                    </TouchableOpacity>
                </View>
            </AuthLayout>
        );
    }

    return (
        <AuthLayout activeTab="register">

            {/* Heading */}

            <View style={styles.heading}>
                <Text style={styles.title}>
                    Create an account.
                </Text>

                <Text style={styles.subtitle}>
                    Join the campus lost and found community.
                </Text>
            </View>

            {/* Registration Form */}

            <View style={styles.form}>

                <CustomInput
                    label="Full name"
                    placeholder="Enter your full name"
                    icon="person-outline"
                    autoCapitalize="words"
                    value={fullName}
                    onChangeText={setFullName}
                />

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
                    placeholder="Create a password"
                    icon="lock-closed-outline"
                    secureTextEntry
                    value={password}
                    onChangeText={setPassword}
                />

                <CustomInput
                    label="Confirm password"
                    placeholder="Re-enter your password"
                    icon="lock-closed-outline"
                    secureTextEntry
                    value={confirmPassword}
                    onChangeText={setConfirmPassword}
                />

                {!!message && <Text style={{ color: COLORS.text }}>{message}</Text>}
                <CustomButton
                    disabled={busy}
                    title="Create account"
                    icon="person-add-outline"
                    onPress={handleRegister}
                />

            </View>

            {/* Login Link */}

            <View style={styles.footer}>

                <Text style={styles.footerText}>
                    Already have an account?
                </Text>

                <TouchableOpacity
                    onPress={() =>
                        router.replace('/(auth)/login')
                    }
                >
                    <Text style={styles.link}>
                        Sign in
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