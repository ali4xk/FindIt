import {
    View,
    Text,
    Image,
    TouchableOpacity,
    StyleSheet,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../constants/colors';
import { FONT_SIZE, SPACING, RADIUS } from '../constants/theme';

export default function ItemCard({ item, onPress = undefined }) {

    const isFound = item.type === 'found';
    const formattedDate = new Date(item.date + 'T00:00:00')
    .toLocaleDateString('en-GB', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
    });

    return (
        <TouchableOpacity
            style={styles.card}
            onPress={onPress} disabled={!onPress}
            activeOpacity={0.8}
        >

            {/* Item Image or Placeholder */}

            <View style={styles.imageContainer}>
                {item.image ? (
                    <Image
                        source={{ uri: item.image }}
                        style={styles.image}
                    />
                ) : (
                    <Ionicons
                        name={item.icon || 'cube-outline'}
                        size={32}
                        color={COLORS.textSecondary}
                    />
                )}
            </View>

            {/* Item Information */}

            <View style={styles.content}>

                <View style={styles.topRow}>

                    <View style={[
                        styles.badge,
                        {
                            backgroundColor: isFound
                                ? COLORS.foundBackground
                                : COLORS.lostBackground,
                        },
                    ]}>
                        <Text style={[
                            styles.badgeText,
                            {
                                color: isFound
                                    ? COLORS.found
                                    : COLORS.lost,
                            },
                        ]}>
                            {item.type.toUpperCase()}
                        </Text>
                    </View>

                    <Text style={styles.date}>
                        {formattedDate}
                    </Text>

                </View>

                <Text style={styles.title} numberOfLines={2}>
                    {item.title}
                </Text>

                <Text style={styles.category}>
                    {item.category} · {item.status}
                </Text>

                <View style={styles.locationRow}>
                    <Ionicons
                        name="location-outline"
                        size={14}
                        color={COLORS.textMuted}
                    />

                    <Text
                        style={styles.location}
                        numberOfLines={1}
                    >
                        {item.location}
                    </Text>
                </View>

            </View>

            {/* Navigation Indicator */}

            {onPress && <Ionicons
                name="chevron-forward"
                size={18}
                color={COLORS.textMuted}
            />}

        </TouchableOpacity>
    );
}

const styles = StyleSheet.create({
    card: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: COLORS.surface,
        borderWidth: 1,
        borderColor: COLORS.border,
        borderRadius: RADIUS.lg,
        padding: SPACING.md,
        gap: SPACING.md,
    },

    imageContainer: {
        width: 76,
        height: 76,
        backgroundColor: COLORS.surfaceElevated,
        borderRadius: RADIUS.md,
        justifyContent: 'center',
        alignItems: 'center',
        overflow: 'hidden',
    },

    image: {
        width: '100%',
        height: '100%',
        resizeMode: 'cover',
    },

    content: {
        flex: 1,
        gap: SPACING.xs,
    },

    topRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: SPACING.xs,
    },

    badge: {
        paddingHorizontal: SPACING.sm,
        paddingVertical: SPACING.xs,
        borderRadius: RADIUS.sm,
    },

    badgeText: {
        fontSize: 10,
        fontWeight: 'bold',
        letterSpacing: 0.5,
    },

    date: {
        color: COLORS.textMuted,
        fontSize: FONT_SIZE.xs,
    },

    title: {
        color: COLORS.text,
        fontSize: FONT_SIZE.md,
        fontWeight: '600',
    },

    category: {
        color: COLORS.textSecondary,
        fontSize: FONT_SIZE.xs,
    },

    locationRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: SPACING.xs,
    },

    location: {
        flex: 1,
        color: COLORS.textSecondary,
        fontSize: FONT_SIZE.xs,
    },
});