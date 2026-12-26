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
import { Ionicons } from '@expo/vector-icons';

import MyPostCard from '../../components/MyPostCard';
import Feedback from '../../components/Feedback';
import useRecords from '../../hooks/useRecords';

import { COLORS } from '../../constants/colors';
import { SPACING, FONT_SIZE, RADIUS } from '../../constants/theme';

export default function MyPosts() {

    const router = useRouter();

    const [selectedStatus, setSelectedStatus] = useState('all');

    const records = useRecords('mine');
    const allPosts = records.data;
    const posts = selectedStatus === 'all'
        ? allPosts
        : allPosts.filter(
            item => item.status === selectedStatus
        );

    const stats = [
        {
            label: 'Open',
            count: allPosts.filter(
                item => item.status === 'open'
            ).length,
            color: COLORS.primary,
        },
        {
            label: 'Returned',
            count: allPosts.filter(
                item => item.status === 'returned'
            ).length,
            color: COLORS.success,
        },
        {
            label: 'Closed',
            count: allPosts.filter(
                item => item.status === 'closed'
            ).length,
            color: COLORS.textMuted,
        },
    ];

    const renderHeader = () => (
        <View style={styles.listHeader}>

            <View style={styles.header}>

                <View style={styles.headerContent}>
                    <Text style={styles.title}>My Posts</Text>

                    <Text style={styles.subtitle}>
                        Manage your lost and found items.
                    </Text>
                </View>

                <TouchableOpacity
                    style={styles.addButton}
                    onPress={() => router.navigate('/(tabs)/add-post')}
                >
                    <Ionicons
                        name="add"
                        size={26}
                        color={COLORS.textOnPrimary}
                    />
                </TouchableOpacity>

            </View>

            <Feedback {...records} />
            <View style={styles.statsContainer}>

                {stats.map(stat => (
                    <View key={stat.label} style={styles.statCard}>

                        <Text style={[
                            styles.statNumber,
                            { color: stat.color },
                        ]}>
                            {stat.count}
                        </Text>

                        <Text style={styles.statLabel}>
                            {stat.label}
                        </Text>

                    </View>
                ))}

            </View>

            <View style={styles.filterContainer}>

                {['all', 'open', 'returned', 'closed'].map(status => (
                    <TouchableOpacity
                        key={status}
                        onPress={() => setSelectedStatus(status)}
                        style={[
                            styles.filterButton,
                            selectedStatus === status &&
                                styles.filterActive,
                        ]}
                    >
                        <Text style={[
                            styles.filterText,
                            selectedStatus === status &&
                                styles.filterTextActive,
                        ]}>
                            {status.charAt(0).toUpperCase() + status.slice(1)}
                        </Text>
                    </TouchableOpacity>
                ))}

            </View>

            <View style={styles.sectionHeader}>
                <Text style={styles.sectionTitle}>Your posts</Text>

                <Text style={styles.resultCount}>
                    {posts.length} posts
                </Text>
            </View>

        </View>
    );

    return (
        <SafeAreaView style={styles.screen} edges={['top']}>

            <FlatList
                data={posts}
                refreshing={records.loading}
                onRefresh={records.refresh}
                keyExtractor={item => item.id}
                renderItem={({ item }) => (
                    <MyPostCard
                        item={item}
                        refresh={records.refresh}
                        onPress={() => router.push(`/item/${item.id}`)}
                        onEdit={() => router.push(`/edit-post/${item.id}`)}
                    />
                )}
                ListHeaderComponent={renderHeader()}
                ItemSeparatorComponent={() => (
                    <View style={{ height: SPACING.md }} />
                )}
                contentContainerStyle={styles.container}
                showsVerticalScrollIndicator={false}
                ListEmptyComponent={!records.loading && !records.error &&
                    <View style={styles.emptyContainer}>

                        <Ionicons
                            name="layers-outline"
                            size={48}
                            color={COLORS.textMuted}
                        />

                        <Text style={styles.emptyText}>
                            No posts to display.
                        </Text>

                    </View>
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

    container: {
        padding: SPACING.lg,
        paddingBottom: SPACING.xl,
    },

    listHeader: {
        gap: SPACING.lg,
        marginBottom: SPACING.md,
    },

    header: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: SPACING.md,
    },

    headerContent: {
        flex: 1,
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

    addButton: {
        width: 44,
        height: 44,
        borderRadius: RADIUS.md,
        backgroundColor: COLORS.primary,
        alignItems: 'center',
        justifyContent: 'center',
    },

    statsContainer: {
        flexDirection: 'row',
        gap: SPACING.sm,
    },

    statCard: {
        flex: 1,
        alignItems: 'center',
        backgroundColor: COLORS.surface,
        borderWidth: 1,
        borderColor: COLORS.border,
        borderRadius: RADIUS.lg,
        padding: SPACING.lg,
        gap: SPACING.xs,
    },

    statNumber: {
        fontSize: FONT_SIZE.xxl,
        fontWeight: 'bold',
    },

    statLabel: {
        color: COLORS.textSecondary,
        fontSize: FONT_SIZE.xs,
    },

    filterContainer: {
        flexDirection: 'row',
        gap: SPACING.sm,
    },

    filterButton: {
        flex: 1,
        alignItems: 'center',
        paddingVertical: SPACING.md,
        borderRadius: RADIUS.md,
        backgroundColor: COLORS.surface,
        borderWidth: 1,
        borderColor: COLORS.border,
    },

    filterActive: {
        backgroundColor: COLORS.primary,
        borderColor: COLORS.primary,
    },

    filterText: {
        color: COLORS.textSecondary,
        fontSize: FONT_SIZE.xs,
        fontWeight: '500',
    },

    filterTextActive: {
        color: COLORS.textOnPrimary,
        fontWeight: '600',
    },

    sectionHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },

    sectionTitle: {
        color: COLORS.text,
        fontSize: FONT_SIZE.lg,
        fontWeight: '600',
    },

    resultCount: {
        color: COLORS.textMuted,
        fontSize: FONT_SIZE.xs,
    },

    emptyContainer: {
        alignItems: 'center',
        padding: SPACING.xxl,
        gap: SPACING.md,
    },

    emptyText: {
        color: COLORS.textSecondary,
        fontSize: FONT_SIZE.sm,
    },
});