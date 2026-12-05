import { useState } from 'react';
import { CATEGORIES, LOCATIONS } from '../../constants/items';
import {
    View,
    Text,
    TextInput,
    TouchableOpacity,
    StyleSheet,
    ScrollView,
    FlatList,
} from 'react-native';

import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

import ItemCard from '../../components/ItemCard';
import { MOCK_ITEMS } from '../../data/mockItems';

import { COLORS } from '../../constants/colors';
import { SPACING, FONT_SIZE, RADIUS } from '../../constants/theme';

export default function Home() {

    const router = useRouter();
    const [search, setSearch] = useState('');
    const [selectedType, setSelectedType] = useState('All');
    const [selectedCategory, setSelectedCategory] = useState('All');
    const [selectedLocation, setSelectedLocation] = useState('All');
    const [showLocations, setShowLocations] = useState(false);
    const renderHeader = () => (
        <View style={styles.feedHeader}>
            {/* Header */}

                <View style={styles.header}>

                    <Text style={styles.logo}>
                        FindIt<Text style={styles.logoDot}>.</Text>
                    </Text>

                    <TouchableOpacity
                        style={styles.logoutButton}
                        onPress={() => router.replace('/(auth)/login')}
                    >
                        <Ionicons
                            name="log-out-outline"
                            size={22}
                            color={COLORS.textSecondary}
                        />
                    </TouchableOpacity>
                </View>
                     {/* Welcome Section */}

                <View style={styles.welcomeSection}>

                    <Text style={styles.heading}>
                        Lost or found?
                    </Text>

                    <Text style={styles.subtitle}>
                        Reconnect with what matters.
                    </Text>

                </View>

                {/* Search Bar */}

                <View style={styles.searchContainer}>

                    <Ionicons
                        name="search-outline"
                        size={22}
                        color={COLORS.textMuted}
                    />

                    <TextInput
                        style={styles.searchInput}
                        placeholder="Search for an item..."
                        placeholderTextColor={COLORS.textMuted}
                        value={search}
                        onChangeText={setSearch}
                    />

                    {search.length > 0 && (
                        <TouchableOpacity onPress={() => setSearch('')}>
                            <Ionicons
                                name="close-circle"
                                size={22}
                                color={COLORS.textMuted}
                            />
                        </TouchableOpacity>
                    )}

                </View>
                {/* Lost / Found Filter */}

                <View style={styles.typeContainer}>

                    {['All', 'Lost', 'Found'].map(type => (
                        <TouchableOpacity
                            key={type}
                            style={[
                                styles.typeButton,
                                selectedType === type && styles.typeButtonActive,
                            ]}
                            onPress={() => setSelectedType(type)}
                        >
                            <Text style={[
                                styles.typeText,
                                selectedType === type && styles.typeTextActive,
                            ]}>
                                {type === 'All' ? 'All items' : type}
                            </Text>
                        </TouchableOpacity>
                    ))}

                </View>
                {/* Category Filter */}

                <ScrollView
                    horizontal
                    showsHorizontalScrollIndicator={false}
                    contentContainerStyle={styles.categoryContainer}
                >
                    {['All', ...CATEGORIES].map(category => (
                        <TouchableOpacity
                            key={category}
                            style={[
                                styles.categoryButton,
                                selectedCategory === category &&
                                    styles.categoryButtonActive,
                            ]}
                            onPress={() => setSelectedCategory(category)}
                        >
                            <Text style={[
                                styles.categoryText,
                                selectedCategory === category &&
                                    styles.categoryTextActive,
                            ]}>
                                {category}
                            </Text>
                        </TouchableOpacity>
                    ))}
                </ScrollView>
                {/* Location Filter */}

                <TouchableOpacity
                    style={styles.locationButton}
                    onPress={() => setShowLocations(!showLocations)}
                >
                    <Ionicons
                        name="location-outline"
                        size={18}
                        color={COLORS.primary}
                    />

                    <Text style={styles.locationText}>
                        {selectedLocation === 'All'
                            ? 'All campus locations'
                            : selectedLocation}
                    </Text>

                    <Ionicons
                        name={showLocations ? 'chevron-up' : 'chevron-down'}
                        size={16}
                        color={COLORS.textSecondary}
                    />
                </TouchableOpacity>

                {showLocations && (
                    <View style={styles.locationDropdown}>

                        {['All', ...LOCATIONS].map(location => (
                            <TouchableOpacity
                                key={location}
                                style={styles.locationOption}
                                onPress={() => {
                                    setSelectedLocation(location);
                                    setShowLocations(false);
                                }}
                            >
                                <Text style={[
                                    styles.locationOptionText,
                                    selectedLocation === location && {
                                        color: COLORS.primary,
                                    },
                                ]}>
                                    {location === 'All'
                                        ? 'All campus locations'
                                        : location}
                                </Text>

                                {selectedLocation === location && (
                                    <Ionicons
                                        name="checkmark"
                                        size={18}
                                        color={COLORS.primary}
                                    />
                                )}
                            </TouchableOpacity>
                        ))}

                    </View>
                )}

                {/* Recent Items */}

                <View style={styles.sectionHeader}>

                    <Text style={styles.sectionTitle}>
                        Recent items
                    </Text>

                    <Text style={styles.resultCount}>
                        {MOCK_ITEMS.length} results
                    </Text>

                


                </View>

        </View>
    );

    return (
        <SafeAreaView style={styles.screen} edges={['top']}>

            <FlatList
                data={MOCK_ITEMS}
                keyExtractor={item => item.id}
                renderItem={({ item }) => (
                    <ItemCard
                        item={item}
                        onPress={() => router.push(`/item/${item.id}`)}
                    />
                )}
                ListHeaderComponent={renderHeader()}
                ItemSeparatorComponent={() => (
                    <View style={{ height: SPACING.md }} />
                )}
                contentContainerStyle={styles.container}
                showsVerticalScrollIndicator={false}
                keyboardShouldPersistTaps="handled"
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
    feedHeader: {
        gap: SPACING.md,
        marginBottom: SPACING.md,
    },

    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: SPACING.sm,
    },

    logo: {
        fontSize: FONT_SIZE.heading,
        fontWeight: 'bold',
        color: COLORS.text,
        letterSpacing: -1,
    },

    logoDot: {
        color: COLORS.primary,
    },

    logoutButton: {
        width: 42,
        height: 42,
        borderRadius: RADIUS.full,
        backgroundColor: COLORS.surface,
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: COLORS.border,
    },

    welcomeSection: {
        gap: SPACING.xs,
        marginBottom: SPACING.sm,
    },

    heading: {
        fontSize: FONT_SIZE.xxl,
        fontWeight: 'bold',
        color: COLORS.text,
    },

    subtitle: {
        fontSize: FONT_SIZE.sm,
        color: COLORS.textSecondary,
    },

    searchContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: COLORS.surface,
        borderWidth: 1,
        borderColor: COLORS.border,
        borderRadius: RADIUS.md,
        paddingHorizontal: SPACING.md,
        minHeight: 54,
        gap: SPACING.sm,
    },

    searchInput: {
        flex: 1,
        color: COLORS.text,
        fontSize: FONT_SIZE.sm,
        paddingVertical: SPACING.md,
    },

    sectionHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginTop: SPACING.md,
    },

    sectionTitle: {
        fontSize: FONT_SIZE.lg,
        fontWeight: '600',
        color: COLORS.text,
    },

    resultCount: {
        fontSize: FONT_SIZE.xs,
        color: COLORS.textMuted,
    },
    typeContainer: {
    flexDirection: 'row',
    gap: SPACING.sm,
    },

    typeButton: {
        flex: 1,
        paddingVertical: SPACING.md,
        alignItems: 'center',
        backgroundColor: COLORS.surface,
        borderRadius: RADIUS.md,
        borderWidth: 1,
        borderColor: COLORS.border,
    },

    typeButtonActive: {
        backgroundColor: COLORS.primary,
        borderColor: COLORS.primary,
    },

    typeText: {
        fontSize: FONT_SIZE.sm,
        color: COLORS.textSecondary,
        fontWeight: '500',
    },

    typeTextActive: {
        color: COLORS.textOnPrimary,
        fontWeight: '600',
    },

    categoryContainer: {
        gap: SPACING.sm,
    },

    categoryButton: {
        backgroundColor: COLORS.surface,
        borderRadius: RADIUS.full,
        paddingHorizontal: SPACING.lg,
        paddingVertical: SPACING.sm,
        borderWidth: 1,
        borderColor: COLORS.border,
    },

    categoryButtonActive: {
        backgroundColor: COLORS.primarySoft,
        borderColor: COLORS.primary,
    },

    categoryText: {
        color: COLORS.textSecondary,
        fontSize: FONT_SIZE.xs,
        fontWeight: '500',
    },

    categoryTextActive: {
        color: COLORS.primary,
    },

    locationButton: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: SPACING.sm,
        paddingVertical: SPACING.sm,
    },

    locationText: {
        flex: 1,
        color: COLORS.textSecondary,
        fontSize: FONT_SIZE.sm,
    },

    locationDropdown: {
        backgroundColor: COLORS.surface,
        borderWidth: 1,
        borderColor: COLORS.border,
        borderRadius: RADIUS.md,
        overflow: 'hidden',
    },

    locationOption: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: SPACING.md,
        borderBottomWidth: 1,
        borderBottomColor: COLORS.border,
    },

    locationOptionText: {
        color: COLORS.textSecondary,
        fontSize: FONT_SIZE.sm,
    },

});