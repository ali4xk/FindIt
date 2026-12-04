import { useState } from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';

import { COLORS } from '../constants/colors';
import { SPACING } from '../constants/theme';

import CustomButton from '../components/CustomButton';
import CustomInput from '../components/CustomInput';

export default function Index() {

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [description, setDescription] = useState('');

    return (
        <ScrollView
            style={styles.screen}
            contentContainerStyle={styles.container}
            keyboardShouldPersistTaps="handled"
        >

            <Text style={styles.title}>FindIt.</Text>

            <Text style={styles.subtitle}>
                Component Testing
            </Text>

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

                <CustomInput
                    label="Description"
                    placeholder="Describe the item..."
                    multiline
                    autoCapitalize="sentences"
                    value={description}
                    onChangeText={setDescription}
                />

                <CustomInput
                    label="Item title"
                    placeholder="Enter item title"
                    value=""
                    error="Item title is required."
                />

                <CustomButton
                    title="Continue"
                    icon="arrow-forward-outline"
                />

            </View>

        </ScrollView>
    );
}

const styles = StyleSheet.create({
    screen: {
        flex: 1,
        backgroundColor: COLORS.background,
    },

    container: {
        flexGrow: 1,
        justifyContent: 'center',
        padding: SPACING.xl,
        paddingVertical: SPACING.xxxl,
    },

    title: {
        fontSize: 48,
        fontWeight: 'bold',
        color: COLORS.primary,
        textAlign: 'center',
    },

    subtitle: {
        fontSize: 16,
        color: COLORS.textSecondary,
        textAlign: 'center',
        marginTop: SPACING.sm,
    },

    form: {
        marginTop: SPACING.xxl,
        gap: SPACING.xl,
    },
});