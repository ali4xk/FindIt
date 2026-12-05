import {
    View,
    Text,
    TouchableOpacity,
    StyleSheet,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';

import ItemCard from './ItemCard';

import { COLORS } from '../constants/colors';
import { SPACING, FONT_SIZE, RADIUS } from '../constants/theme';

export default function MyPostCard({ item, onPress, onEdit }) {

    const statusColors = {
        open: COLORS.primary,
        returned: COLORS.success,
        closed: COLORS.textMuted,
    };

    const statusColor = statusColors[item.status];

    return (
        <View style={styles.card}>

            <View style={styles.statusRow}>

                <View style={[
                    styles.badge,
                    { backgroundColor: statusColor + '20' },
                ]}>
                    <View style={[
                        styles.statusDot,
                        { backgroundColor: statusColor },
                    ]} />

                    <Text style={[
                        styles.statusText,
                        { color: statusColor },
                    ]}>
                        {item.status.toUpperCase()}
                    </Text>
                </View>

                <Text style={styles.postId}>
                    Post #{item.id}
                </Text>

            </View>

            <ItemCard
                item={item}
                onPress={onPress}
            />

            {item.status === 'open' && (
                <>
                    <View style={styles.actions}>

                        <TouchableOpacity
                            style={styles.actionButton}
                            onPress={onEdit}
                        >
                            <Ionicons
                                name="create-outline"
                                size={19}
                                color={COLORS.text}
                            />

                            <Text style={styles.actionText}>
                                Edit
                            </Text>
                        </TouchableOpacity>

                        <TouchableOpacity style={[
                            styles.actionButton,
                            styles.closeButton,
                        ]}>
                            <Ionicons
                                name="close-circle-outline"
                                size={19}
                                color={COLORS.error}
                            />

                            <Text style={styles.closeText}>
                                Close
                            </Text>
                        </TouchableOpacity>

                    </View>

                    <TouchableOpacity style={styles.returnButton}>
                        <Ionicons
                            name="checkmark-done-outline"
                            size={21}
                            color={COLORS.textOnPrimary}
                        />

                        <Text style={styles.returnText}>
                            Mark as Returned
                        </Text>
                    </TouchableOpacity>
                </>
            )}

            {item.status === 'returned' && (
                <View style={styles.notice}>
                    <Ionicons
                        name="checkmark-circle-outline"
                        size={18}
                        color={COLORS.success}
                    />

                    <Text style={[
                        styles.noticeText,
                        { color: COLORS.success },
                    ]}>
                        Successfully reunited with its owner.
                    </Text>
                </View>
            )}

            {item.status === 'closed' && (
                <View style={styles.notice}>
                    <Ionicons
                        name="lock-closed-outline"
                        size={18}
                        color={COLORS.textMuted}
                    />

                    <Text style={styles.noticeText}>
                        This post is no longer active.
                    </Text>
                </View>
            )}

        </View>
    );
}

const styles = StyleSheet.create({
    card: {
        backgroundColor: COLORS.surface,
        borderRadius: RADIUS.lg,
        borderWidth: 1,
        borderColor: COLORS.border,
        padding: SPACING.md,
        gap: SPACING.md,
    },

    statusRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },

    badge: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: SPACING.xs,
        paddingHorizontal: SPACING.md,
        paddingVertical: SPACING.xs,
        borderRadius: RADIUS.full,
    },

    statusDot: {
        width: 6,
        height: 6,
        borderRadius: 3,
    },

    statusText: {
        fontSize: 10,
        fontWeight: 'bold',
    },

    postId: {
        color: COLORS.textMuted,
        fontSize: FONT_SIZE.xs,
    },

    actions: {
        flexDirection: 'row',
        gap: SPACING.md,
    },

    actionButton: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: SPACING.sm,
        borderWidth: 1,
        borderColor: COLORS.border,
        borderRadius: RADIUS.md,
        paddingVertical: SPACING.md,
        backgroundColor: COLORS.surfaceElevated,
    },

    actionText: {
        color: COLORS.text,
        fontSize: FONT_SIZE.sm,
        fontWeight: '600',
    },

    closeButton: {
        borderColor: COLORS.error,
        backgroundColor: 'transparent',
    },

    closeText: {
        color: COLORS.error,
        fontSize: FONT_SIZE.sm,
        fontWeight: '600',
    },

    returnButton: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: SPACING.sm,
        backgroundColor: COLORS.primary,
        borderRadius: RADIUS.md,
        paddingVertical: SPACING.md,
    },

    returnText: {
        color: COLORS.textOnPrimary,
        fontSize: FONT_SIZE.sm,
        fontWeight: '600',
    },

    notice: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: SPACING.sm,
        padding: SPACING.sm,
    },

    noticeText: {
        flex: 1,
        color: COLORS.textMuted,
        fontSize: FONT_SIZE.xs,
    },
});