import { useState } from 'react';

import {
    View,
    Text,
    TouchableOpacity,
    FlatList,
    StyleSheet,
} from 'react-native';

import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';

import ClaimCard from '../../components/ClaimCard';
import { MOCK_CLAIMS } from '../../data/mockClaims';

import { COLORS } from '../../constants/colors';
import { SPACING, FONT_SIZE, RADIUS } from '../../constants/theme';

export default function Claims() {

    const router = useRouter();

    const [activeTab, setActiveTab] = useState('incoming');

    const claims = MOCK_CLAIMS.filter(
        claim => claim.direction === activeTab
    );

    return (
        <SafeAreaView style={styles.screen} edges={['top']}>

            <View style={styles.header}>
                <Text style={styles.title}>Claims</Text>

                <Text style={styles.subtitle}>
                    Manage and track ownership requests.
                </Text>
            </View>

            <View style={styles.tabContainer}>

                {['incoming', 'submitted'].map(tab => (
                    <TouchableOpacity
                        key={tab}
                        onPress={() => setActiveTab(tab)}
                        style={[
                            styles.tab,
                            activeTab === tab && styles.activeTab,
                        ]}
                    >
                        <Text style={[
                            styles.tabText,
                            activeTab === tab && styles.activeTabText,
                        ]}>
                            {tab === 'incoming'
                                ? 'Incoming Claims'
                                : 'Submitted Claims'}
                        </Text>
                    </TouchableOpacity>
                ))}

            </View>

            <FlatList
                data={claims}
                keyExtractor={claim => claim.id}
                renderItem={({ item }) => (
                    <ClaimCard
                        claim={item}
                        onPress={() => router.push(`/item/${item.itemId}`)}
                    />
                )}
                contentContainerStyle={styles.list}
                showsVerticalScrollIndicator={false}
                ItemSeparatorComponent={() => (
                    <View style={{ height: SPACING.md }} />
                )}
                ListEmptyComponent={
                    <Text style={styles.emptyText}>
                        No claims to display.
                    </Text>
                }
            />

        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    screen: {
        flex: 1,
        backgroundColor: COLORS.background,
    },

    header: {
        padding: SPACING.lg,
        gap: SPACING.xs,
    },

    title: {
        color: COLORS.text,
        fontSize: FONT_SIZE.xxl,
        fontWeight: 'bold',
    },

    subtitle: {
        color: COLORS.textSecondary,
        fontSize: FONT_SIZE.sm,
    },

    tabContainer: {
        flexDirection: 'row',
        backgroundColor: COLORS.surface,
        borderRadius: RADIUS.md,
        padding: SPACING.xs,
        marginHorizontal: SPACING.lg,
        borderWidth: 1,
        borderColor: COLORS.border,
    },

    tab: {
        flex: 1,
        alignItems: 'center',
        paddingVertical: SPACING.md,
        borderRadius: RADIUS.sm,
    },

    activeTab: {
        backgroundColor: COLORS.primary,
    },

    tabText: {
        color: COLORS.textSecondary,
        fontSize: FONT_SIZE.sm,
        fontWeight: '500',
    },

    activeTabText: {
        color: COLORS.textOnPrimary,
        fontWeight: '600',
    },

    list: {
        padding: SPACING.lg,
        paddingBottom: SPACING.xl,
    },

    emptyText: {
        color: COLORS.textSecondary,
        textAlign: 'center',
        marginTop: SPACING.xxl,
    },
});