import KeyboardScroll from '../../components/KeyboardScroll';


import {
    View,
    Text,
    TouchableOpacity,
    FlatList,
    StyleSheet,
} from 'react-native';

import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter, useLocalSearchParams } from 'expo-router';

import ClaimCard from '../../components/ClaimCard';
import Feedback from '../../components/Feedback';
import useRecords from '../../hooks/useRecords';
import { useAuth } from '../../context/AuthContext';

import { COLORS } from '../../constants/colors';
import { SPACING, FONT_SIZE, RADIUS } from '../../constants/theme';

export default function Claims() {

    const router = useRouter();

    const { user } = useAuth();
    const { tab } = useLocalSearchParams();
    const activeTab = tab === 'submitted' ? 'submitted' : 'incoming';
    const records = useRecords('claims');
    const claims = records.data.filter(claim => activeTab === 'incoming'
        ? claim.posts.user_id === user?.id
        : claim.claimant_id === user?.id);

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
                        onPress={() => router.setParams({ tab })}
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

            <Feedback {...records} />
            <KeyboardScroll
                as={FlatList}
                refreshing={records.loading}
                onRefresh={records.refresh}
                data={claims}
                keyExtractor={claim => claim.id}
                renderItem={({ item }) => (
                    <ClaimCard
                        claim={item}
                        refresh={records.refresh}
                        isIncoming={activeTab === 'incoming'}
                        onPress={() => router.push(`/item/${item.post_id}`)}
                    />
                )}
                contentContainerStyle={styles.list}
                showsVerticalScrollIndicator={false}
                ItemSeparatorComponent={() => (
                    <View style={{ height: SPACING.md }} />
                )}
                ListEmptyComponent={!records.loading && !records.error &&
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