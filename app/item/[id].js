import {
    View,
    Text,
    TouchableOpacity,
    ScrollView,
    StyleSheet,
    Image,
} from 'react-native';

import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

import CustomButton from '../../components/CustomButton';
import Feedback from '../../components/Feedback';
import useRecords from '../../hooks/useRecords';
import { useAuth } from '../../context/AuthContext';
import { COLORS } from '../../constants/colors';
import { SPACING, FONT_SIZE, RADIUS } from '../../constants/theme';

export default function ItemDetails() {

    const router = useRouter();
    const { id } = useLocalSearchParams();

    const { user } = useAuth();
    const record = useRecords('item', id);
    const item = record.data[0];

    if (record.loading || record.error) {
        return (
            <SafeAreaView style={styles.screen}>
                <Feedback {...record} />
                <TouchableOpacity onPress={() => router.back()}>
                    <Text style={{ color: COLORS.primary, padding: 16 }}>Go back</Text>
                </TouchableOpacity>
            </SafeAreaView>
        );
    }

    if (!item) {
        return (
            <SafeAreaView style={styles.screen}>
                <View style={styles.emptyContainer}>
                    <Text style={styles.title}>Item not found</Text>
                    <CustomButton
                        title="Go Back"
                        onPress={() => router.back()}
                    />
                </View>
            </SafeAreaView>
        );
    }

    const isFound = item.type === 'found';

    const mine = item.user_id === user.id;
    const canClaim = !mine && isFound && item.status === 'open' && !!item.question;
    const formattedDate = new Date(item.date + 'T00:00:00')
        .toLocaleDateString('en-GB', {
            day: '2-digit',
            month: 'short',
            year: 'numeric',
        });

    const details = /** @type {const} */ ([
        { icon: 'information-circle-outline', label: 'Status', value: item.status },
        {
            icon: 'grid-outline',
            label: 'Category',
            value: item.category,
        },
        {
            icon: 'location-outline',
            label: 'Location',
            value: item.location,
        },
        {
            icon: 'calendar-outline',
            label: 'Date',
            value: formattedDate,
        },
        {
            icon: 'person-outline',
            label: 'Posted by',
            value: item.postedBy,
        },
    ]);

    return (
        <SafeAreaView style={styles.screen}>

            <View style={styles.header}>
                <TouchableOpacity
                    style={styles.backButton}
                    onPress={() => router.back()}
                >
                    <Ionicons
                        name="arrow-back"
                        size={24}
                        color={COLORS.text}
                    />
                </TouchableOpacity>

                <Text style={styles.headerTitle}>Item details</Text>
            </View>

            <ScrollView
                contentContainerStyle={styles.container}
                showsVerticalScrollIndicator={false}
            >

                <View style={styles.imageContainer}>
                    {item.image ? (
                        <Image
                            source={{ uri: item.image }}
                            style={styles.image}
                        />
                    ) : (
                        <Ionicons
                            name={item.icon || 'cube-outline'}
                            size={80}
                            color={COLORS.textSecondary}
                        />
                    )}
                </View>

                <View style={styles.titleSection}>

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

                    <Text style={styles.title}>{item.title}</Text>

                </View>

                <View style={styles.detailsCard}>
                    {details.map(detail => (
                        <View key={detail.label} style={styles.detailRow}>

                            <View style={styles.iconContainer}>
                                <Ionicons
                                    name={detail.icon}
                                    size={22}
                                    color={COLORS.primary}
                                />
                            </View>

                            <View style={styles.detailContent}>
                                <Text style={styles.detailLabel}>
                                    {detail.label}
                                </Text>

                                <Text style={styles.detailValue}>
                                    {detail.value}
                                </Text>
                            </View>

                        </View>
                    ))}
                </View>

                <View style={styles.descriptionSection}>
                    <Text style={styles.sectionTitle}>Description</Text>

                    <Text style={styles.description}>
                        {item.description}
                    </Text>
                </View>

                {canClaim && (
                    <View style={styles.notice}>
                        <Ionicons
                            name="shield-checkmark-outline"
                            size={26}
                            color={COLORS.primary}
                        />

                        <View style={styles.detailContent}>
                            <Text style={styles.noticeTitle}>
                                Is this your item?
                            </Text>

                            <Text style={styles.noticeText}>
                                Submit a claim and answer the verification
                                question to prove ownership.
                            </Text>
                        </View>
                    </View>
                )}

                {mine && isFound && (
                    <CustomButton title="View incoming claims" onPress={() => router.navigate('/(tabs)/claims?tab=incoming')} />
                )}
                {!mine && isFound && !canClaim && (
                    <Text style={styles.description}>This item is unavailable for a new claim.</Text>
                )}
            </ScrollView>

            {canClaim && (
                <View style={styles.footer}>
                    <CustomButton
                        title="Claim This Item"
                        icon="shield-checkmark-outline"
                        onPress={() => router.push(`/claim/${item.id}`)}
                    />
                </View>
            )}

        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    screen: {
        flex: 1,
        backgroundColor: COLORS.background,
    },

    header: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: SPACING.lg,
        gap: SPACING.md,
        borderBottomWidth: 1,
        borderBottomColor: COLORS.border,
    },

    backButton: {
        width: 42,
        height: 42,
        borderRadius: RADIUS.md,
        backgroundColor: COLORS.surface,
        justifyContent: 'center',
        alignItems: 'center',
    },

    headerTitle: {
        color: COLORS.text,
        fontSize: FONT_SIZE.lg,
        fontWeight: '600',
    },

    container: {
        padding: SPACING.lg,
        gap: SPACING.xl,
    },

    imageContainer: {
        height: 220,
        backgroundColor: COLORS.surfaceElevated,
        borderRadius: RADIUS.lg,
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
    },

    image: {
        width: '100%',
        height: '100%',
        resizeMode: 'cover',
    },

    titleSection: {
        gap: SPACING.sm,
        alignItems: 'flex-start',
    },

    badge: {
        paddingHorizontal: SPACING.md,
        paddingVertical: SPACING.xs,
        borderRadius: RADIUS.sm,
    },

    badgeText: {
        fontSize: FONT_SIZE.xs,
        fontWeight: 'bold',
    },

    title: {
        color: COLORS.text,
        fontSize: FONT_SIZE.xxl,
        fontWeight: 'bold',
    },

    detailsCard: {
        backgroundColor: COLORS.surface,
        borderWidth: 1,
        borderColor: COLORS.border,
        borderRadius: RADIUS.lg,
        padding: SPACING.lg,
        gap: SPACING.lg,
    },

    detailRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: SPACING.md,
    },

    iconContainer: {
        width: 44,
        height: 44,
        borderRadius: RADIUS.md,
        backgroundColor: COLORS.primarySoft,
        justifyContent: 'center',
        alignItems: 'center',
    },

    detailContent: {
        flex: 1,
        gap: SPACING.xs,
    },

    detailLabel: {
        color: COLORS.textMuted,
        fontSize: FONT_SIZE.xs,
    },

    detailValue: {
        color: COLORS.text,
        fontSize: FONT_SIZE.md,
        fontWeight: '500',
    },

    descriptionSection: {
        gap: SPACING.sm,
    },

    sectionTitle: {
        color: COLORS.text,
        fontSize: FONT_SIZE.lg,
        fontWeight: '600',
    },

    description: {
        color: COLORS.textSecondary,
        fontSize: FONT_SIZE.md,
        lineHeight: 25,
    },

    notice: {
        flexDirection: 'row',
        backgroundColor: COLORS.primarySoft,
        padding: SPACING.lg,
        borderRadius: RADIUS.lg,
        gap: SPACING.md,
    },

    noticeTitle: {
        color: COLORS.primary,
        fontSize: FONT_SIZE.md,
        fontWeight: '600',
    },

    noticeText: {
        color: COLORS.textSecondary,
        fontSize: FONT_SIZE.sm,
        lineHeight: 21,
    },

    footer: {
        padding: SPACING.lg,
        borderTopWidth: 1,
        borderTopColor: COLORS.border,
        backgroundColor: COLORS.background,
    },

    emptyContainer: {
        flex: 1,
        justifyContent: 'center',
        padding: SPACING.xl,
        gap: SPACING.lg,
    },
});