import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import { useState } from 'react';
import CustomInput from './CustomInput';
import { reviewClaim } from '../services/claims';
import { COLORS } from '../constants/colors';
import { SPACING, FONT_SIZE, RADIUS } from '../constants/theme';

export default function ClaimCard({ claim, onPress, isIncoming, refresh }) {

    const item = claim.posts;
    const [instructions, setInstructions] = useState('');
    const [busy, setBusy] = useState(false);
    const [message, setMessage] = useState('');

    async function decide(status) {
        setBusy(true);
        setMessage('');
        try {
            await reviewClaim(claim.id, status, instructions);
            refresh();
        } catch (e) {
            setMessage(e.message);
        } finally {
            setBusy(false);
        }
    }

    const statusColors = {
        pending: COLORS.warning,
        approved: COLORS.success,
        rejected: COLORS.error,
    };

    const statusColor = statusColors[claim.status];

    if (!item) return null;

    return (
        <View style={styles.card}>

            <TouchableOpacity
                style={styles.itemRow}
                onPress={onPress}
            >
                <View style={styles.itemIcon}>
                    <Ionicons
                        name={item.icon || 'cube-outline'}
                        size={28}
                        color={COLORS.primary}
                    />
                </View>

                <View style={styles.itemContent}>
                    <Text style={styles.title}>{item.title}</Text>

                    <Text style={styles.subtitle}>
                        {isIncoming
                            ? `Claimed by ${claim.profiles.full_name}`
                            : `Posted by ${item.profiles.full_name}`}
                    </Text>
                </View>

                <Ionicons
                    name="chevron-forward"
                    size={18}
                    color={COLORS.textMuted}
                />
            </TouchableOpacity>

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
                        {claim.status.toUpperCase()}
                    </Text>
                </View>

                <Text style={styles.date}>
                    {new Date(claim.created_at)
                        .toLocaleDateString('en-GB', {
                            day: '2-digit',
                            month: 'short',
                            year: 'numeric',
                        })}
                </Text>

            </View>

            <View style={styles.answerBox}>

                <Text style={styles.answerLabel}>
                    {isIncoming ? "Claimant's answer" : 'Your answer'}
                </Text>

                <Text style={styles.answer}>
                    {claim.answer}
                </Text>

            </View>

            {claim.handover && (
                <View style={styles.answerBox}>
                    <Text style={styles.answerLabel}>Handover instructions · {item.status}</Text>
                    <Text style={styles.answer}>{claim.handover}</Text>
                </View>
            )}
            {isIncoming && claim.status === 'pending' && (
                <CustomInput label="Handover instructions for approval" value={instructions}
                    placeholder="Where and when to meet on campus" onChangeText={setInstructions} />
            )}
            {!!message && <Text style={styles.rejectText}>{message}</Text>}
            {isIncoming && claim.status === 'pending' && (
                <View style={styles.actions}>

                    <TouchableOpacity disabled={busy} style={styles.rejectButton} onPress={() => decide('rejected')}>
                        <Ionicons
                            name="close-circle-outline"
                            size={20}
                            color={COLORS.error}
                        />
                        <Text style={styles.rejectText}>Reject</Text>
                    </TouchableOpacity>

                    <TouchableOpacity disabled={busy} style={styles.approveButton} onPress={() => decide('approved')}>
                        <Ionicons
                            name="checkmark-circle-outline"
                            size={20}
                            color={COLORS.textOnPrimary}
                        />
                        <Text style={styles.approveText}>Approve</Text>
                    </TouchableOpacity>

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
        padding: SPACING.lg,
        gap: SPACING.md,
    },

    itemRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: SPACING.md,
    },

    itemIcon: {
        width: 56,
        height: 56,
        borderRadius: RADIUS.md,
        backgroundColor: COLORS.primarySoft,
        alignItems: 'center',
        justifyContent: 'center',
    },

    itemContent: {
        flex: 1,
        gap: SPACING.xs,
    },

    title: {
        color: COLORS.text,
        fontSize: FONT_SIZE.md,
        fontWeight: '600',
    },

    subtitle: {
        color: COLORS.textSecondary,
        fontSize: FONT_SIZE.xs,
    },

    statusRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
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

    date: {
        color: COLORS.textMuted,
        fontSize: FONT_SIZE.xs,
    },

    answerBox: {
        backgroundColor: COLORS.background,
        borderRadius: RADIUS.md,
        padding: SPACING.md,
        gap: SPACING.sm,
    },

    answerLabel: {
        color: COLORS.textMuted,
        fontSize: FONT_SIZE.xs,
        fontWeight: '600',
    },

    answer: {
        color: COLORS.text,
        fontSize: FONT_SIZE.sm,
        lineHeight: 22,
    },

    actions: {
        flexDirection: 'row',
        gap: SPACING.md,
    },

    rejectButton: {
        flex: 1,
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        gap: SPACING.sm,
        borderWidth: 1,
        borderColor: COLORS.error,
        borderRadius: RADIUS.md,
        paddingVertical: SPACING.md,
    },

    rejectText: {
        color: COLORS.error,
        fontWeight: '600',
    },

    approveButton: {
        flex: 1,
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        gap: SPACING.sm,
        backgroundColor: COLORS.primary,
        borderRadius: RADIUS.md,
        paddingVertical: SPACING.md,
    },

    approveText: {
        color: COLORS.textOnPrimary,
        fontWeight: '600',
    },
});