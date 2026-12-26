import { useState } from 'react';
import {
    View,
    Text,
    TextInput,
    TouchableOpacity,
    StyleSheet,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../constants/colors';
import { FONT_SIZE, SPACING, RADIUS } from '../constants/theme';

export default function CustomInput({
    label,
    placeholder,
    value,
    onChangeText,
    icon = undefined,
    secureTextEntry = false,
    keyboardType = undefined,
    multiline = false,
    autoCapitalize = undefined,
    error = undefined,
    onFocus = undefined,
    onBlur = undefined,
}) {
    const [showPassword, setShowPassword] = useState(false);
    const [isFocused, setIsFocused] = useState(false);

    return (
        <View style={styles.container}>

            {label && (
                <Text style={styles.label}>{label}</Text>
            )}

            <View
                style={[
                    styles.inputContainer,
                    isFocused && styles.focused,
                    multiline && styles.multilineContainer,
                    error && styles.errorBorder,
                ]}
            >
                {icon && (
                    <Ionicons
                        name={icon}
                        size={20}
                        color={
                            isFocused
                                ? COLORS.primary
                                : COLORS.textMuted
                        }
                    />
                )}

                <TextInput
                    style={[
                        styles.input,
                        multiline && styles.multilineInput,
                    ]}
                    placeholder={placeholder}
                    placeholderTextColor={COLORS.textMuted}
                    value={value}
                    onChangeText={onChangeText}
                    secureTextEntry={
                        secureTextEntry && !showPassword
                    }
                    keyboardType={keyboardType}
                    multiline={multiline}
                    autoCapitalize={autoCapitalize || "none"}
                    onFocus={() => { setIsFocused(true); onFocus?.(); }}
                    onBlur={() => { setIsFocused(false); onBlur?.(); }}
                    selectionColor={COLORS.primary}
                    accessibilityLabel={label || placeholder}
                />

                {secureTextEntry && (
                    <TouchableOpacity
                        onPress={() =>
                            setShowPassword(!showPassword)
                        }
                        accessibilityRole="button"
                        accessibilityLabel={
                            showPassword
                                ? 'Hide password'
                                : 'Show password'
                        }
                    >
                        <Ionicons
                            name={
                                showPassword
                                    ? 'eye-off-outline'
                                    : 'eye-outline'
                            }
                            size={22}
                            color={COLORS.textSecondary}
                        />
                    </TouchableOpacity>
                )}
            </View>

            {error && (
                <Text style={styles.errorText}>{error}</Text>
            )}

        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        gap: SPACING.sm,
    },

    label: {
        color: COLORS.text,
        fontSize: FONT_SIZE.sm,
        fontWeight: '500',
    },

    inputContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: COLORS.surface,
        borderWidth: 1,
        borderColor: COLORS.border,
        borderRadius: RADIUS.md,
        paddingHorizontal: SPACING.lg,
        minHeight: 54,
        gap: SPACING.md,
    },

    input: {
        flex: 1,
        color: COLORS.text,
        fontSize: FONT_SIZE.md,
        paddingVertical: SPACING.md,
    },

    focused: {
        borderColor: COLORS.primary,
    },

    multilineContainer: {
        alignItems: 'flex-start',
        minHeight: 120,
        paddingTop: SPACING.sm,
    },

    multilineInput: {
        minHeight: 100,
        textAlignVertical: 'top',
    },

    errorBorder: {
        borderColor: COLORS.error,
    },

    errorText: {
        color: COLORS.error,
        fontSize: FONT_SIZE.xs,
    },
});