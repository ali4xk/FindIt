import { TouchableOpacity, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../constants/colors';
import { FONT_SIZE, SPACING, RADIUS } from '../constants/theme';

export default function CustomButton({title, onPress, icon = undefined, variant = 'primary', disabled = false,})
{
    const isPrimary = variant === 'primary';

    const textColor = isPrimary
        ? COLORS.textOnPrimary
        : COLORS.primary;

    return (
        <TouchableOpacity
            style={[
                styles.button,
                isPrimary ? styles.primary : styles.outline,
                disabled && styles.disabled,
            ]}
            onPress={onPress}
            disabled={disabled}
            activeOpacity={0.8}
            accessibilityRole="button"
        >
            {icon && (
                <Ionicons
                    name={icon}
                    size={20}
                    color={textColor}
                />
            )}

            <Text style={[styles.text, { color: textColor }]}>
                {title}
            </Text>
        </TouchableOpacity>
    );
}

const styles = StyleSheet.create({
    button: {
        minHeight: 54,
        borderRadius: RADIUS.md,
        paddingHorizontal: SPACING.xl,
        paddingVertical: SPACING.md,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: SPACING.sm,
    },

    primary: {
        backgroundColor: COLORS.primary,
        borderWidth: 1,
        borderColor: COLORS.primary,
    },

    outline: {
        backgroundColor: 'transparent',
        borderWidth: 1,
        borderColor: COLORS.primary,
    },

    text: {
        fontSize: FONT_SIZE.md,
        fontWeight: '600',
    },

    disabled: {
        opacity: 0.5,
    },
});