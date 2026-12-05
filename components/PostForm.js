import { useState } from 'react';
import {
    View,
    Text,
    TouchableOpacity,
    ScrollView,
    StyleSheet,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';

import CustomInput from './CustomInput';
import CustomButton from './CustomButton';

import { COLORS } from '../constants/colors';
import { SPACING, FONT_SIZE, RADIUS } from '../constants/theme';
import { CATEGORIES, LOCATIONS } from '../constants/items';

export default function PostForm({ initialData, onSubmit }) {

    const [type, setType] = useState(initialData?.type || 'lost');
    const [title, setTitle] = useState(initialData?.title || '');
    const [description, setDescription] = useState(initialData?.description || '');
    const [category, setCategory] = useState(initialData?.category || '');
    const [date, setDate] = useState(initialData?.date || '');
    const [location, setLocation] = useState(initialData?.location || '');
    const [question, setQuestion] = useState(initialData?.question || '');

    const [showCategories, setShowCategories] = useState(false);
    const [showLocations, setShowLocations] = useState(false);

    return (
        <ScrollView
            contentContainerStyle={styles.container}
            showsVerticalScrollIndicator={false}
            keyboardShouldPersistTaps="handled"
        >

            {/* Post Type */}

            <Text style={styles.label}>Post type</Text>

            <View style={styles.typeContainer}>
                {['lost', 'found'].map(value => (
                    <TouchableOpacity
                        key={value}
                        onPress={() => setType(value)}
                        style={[
                            styles.typeButton,
                            type === value && styles.typeActive,
                        ]}
                    >
                        <Ionicons
                            name={value === 'lost'
                                ? 'search-outline'
                                : 'checkmark-circle-outline'}
                            size={22}
                            color={type === value
                                ? COLORS.textOnPrimary
                                : COLORS.textSecondary}
                        />

                        <Text style={[
                            styles.typeText,
                            type === value && styles.typeTextActive,
                        ]}>
                            {value === 'lost' ? 'I Lost' : 'I Found'}
                        </Text>
                    </TouchableOpacity>
                ))}
            </View>

            {/* Item Information */}

            <CustomInput
                label="Item title"
                placeholder="e.g. Black wireless earbuds"
                value={title}
                onChangeText={setTitle}
                autoCapitalize="sentences"
            />

            <CustomInput
                label="Description"
                placeholder="Describe the item..."
                value={description}
                onChangeText={setDescription}
                multiline
                autoCapitalize="sentences"
            />

            {/* Category and Date */}

            <View style={styles.row}>

                <View style={styles.column}>
                    <Text style={styles.label}>Category</Text>

                    <TouchableOpacity
                        style={styles.selector}
                        onPress={() => setShowCategories(!showCategories)}
                    >
                        <Text style={[
                            styles.selectorText,
                            !category && styles.placeholder,
                        ]}>
                            {category || 'Select category'}
                        </Text>

                        <Ionicons
                            name={showCategories ? 'chevron-up' : 'chevron-down'}
                            size={16}
                            color={COLORS.textSecondary}
                        />
                    </TouchableOpacity>

                    {showCategories && (
                        <View style={styles.dropdown}>
                            {CATEGORIES.map(value => (
                                <TouchableOpacity
                                    key={value}
                                    style={styles.option}
                                    onPress={() => {
                                        setCategory(value);
                                        setShowCategories(false);
                                    }}
                                >
                                    <Text style={styles.optionText}>
                                        {value}
                                    </Text>
                                </TouchableOpacity>
                            ))}
                        </View>
                    )}
                </View>

                <View style={styles.column}>
                    <CustomInput
                        label="Date"
                        placeholder="YYYY-MM-DD"
                        value={date}
                        onChangeText={setDate}
                    />
                </View>

            </View>

            {/* Location */}

            <View style={styles.field}>
                <Text style={styles.label}>Location</Text>

                <TouchableOpacity
                    style={styles.selector}
                    onPress={() => setShowLocations(!showLocations)}
                >
                    <Ionicons
                        name="location-outline"
                        size={20}
                        color={COLORS.textSecondary}
                    />

                    <Text style={[
                        styles.selectorText,
                        !location && styles.placeholder,
                    ]}>
                        {location || 'Select campus location'}
                    </Text>

                    <Ionicons
                        name={showLocations ? 'chevron-up' : 'chevron-down'}
                        size={16}
                        color={COLORS.textSecondary}
                    />
                </TouchableOpacity>

                {showLocations && (
                    <View style={styles.dropdown}>
                        {LOCATIONS.map(value => (
                            <TouchableOpacity
                                key={value}
                                style={styles.option}
                                onPress={() => {
                                    setLocation(value);
                                    setShowLocations(false);
                                }}
                            >
                                <Text style={styles.optionText}>
                                    {value}
                                </Text>
                            </TouchableOpacity>
                        ))}
                    </View>
                )}
            </View>

            {/* Photo */}

            <Text style={styles.label}>Item photo (optional)</Text>

            <TouchableOpacity style={styles.uploadBox}>
                <Ionicons
                    name="camera-outline"
                    size={32}
                    color={COLORS.primary}
                />

                <Text style={styles.uploadTitle}>
                    Add a photo
                </Text>

                <Text style={styles.helperText}>
                    Tap to upload an item photograph
                </Text>
            </TouchableOpacity>

            {/* Verification Question */}

            {type === 'found' && (
                <View style={styles.verificationBox}>

                    <View style={styles.verificationHeader}>
                        <Ionicons
                            name="shield-checkmark-outline"
                            size={22}
                            color={COLORS.primary}
                        />

                        <Text style={styles.verificationTitle}>
                            Ownership verification
                        </Text>
                    </View>

                    <Text style={styles.helperText}>
                        Ask a question that only the rightful owner
                        would know the answer to.
                    </Text>

                    <CustomInput
                        label="Private verification question"
                        placeholder="e.g. What is engraved on the back?"
                        value={question}
                        onChangeText={setQuestion}
                        multiline
                    />

                </View>
            )}

            <CustomButton
                title={initialData ? 'Save Changes' : 'Publish Post'}
                icon={initialData ? 'checkmark-outline' : 'add-circle-outline'}
                onPress={onSubmit}
            />

        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        padding: SPACING.lg,
        paddingBottom: SPACING.xxl,
        gap: SPACING.lg,
    },

    label: {
        color: COLORS.text,
        fontSize: FONT_SIZE.sm,
        fontWeight: '500',
    },

    typeContainer: {
        flexDirection: 'row',
        gap: SPACING.md,
    },

    typeButton: {
        flex: 1,
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        gap: SPACING.sm,
        padding: SPACING.lg,
        backgroundColor: COLORS.surface,
        borderRadius: RADIUS.md,
        borderWidth: 1,
        borderColor: COLORS.border,
    },

    typeActive: {
        backgroundColor: COLORS.primary,
        borderColor: COLORS.primary,
    },

    typeText: {
        color: COLORS.textSecondary,
        fontWeight: '600',
        fontSize: FONT_SIZE.md,
    },

    typeTextActive: {
        color: COLORS.textOnPrimary,
    },

    row: {
        flexDirection: 'row',
        alignItems: 'flex-start',
        gap: SPACING.md,
    },

    column: {
        flex: 1,
        gap: SPACING.sm,
    },

    field: {
        gap: SPACING.sm,
    },

    selector: {
        minHeight: 54,
        flexDirection: 'row',
        alignItems: 'center',
        gap: SPACING.sm,
        paddingHorizontal: SPACING.md,
        backgroundColor: COLORS.surface,
        borderRadius: RADIUS.md,
        borderWidth: 1,
        borderColor: COLORS.border,
    },

    selectorText: {
        flex: 1,
        color: COLORS.text,
        fontSize: FONT_SIZE.sm,
    },

    placeholder: {
        color: COLORS.textMuted,
    },

    dropdown: {
        backgroundColor: COLORS.surface,
        borderRadius: RADIUS.md,
        borderWidth: 1,
        borderColor: COLORS.border,
        overflow: 'hidden',
    },

    option: {
        padding: SPACING.md,
        borderBottomWidth: 1,
        borderBottomColor: COLORS.border,
    },

    optionText: {
        color: COLORS.textSecondary,
        fontSize: FONT_SIZE.sm,
    },

    uploadBox: {
        minHeight: 140,
        borderWidth: 1,
        borderStyle: 'dashed',
        borderColor: COLORS.primary,
        borderRadius: RADIUS.lg,
        backgroundColor: COLORS.primarySoft,
        alignItems: 'center',
        justifyContent: 'center',
        padding: SPACING.lg,
        gap: SPACING.sm,
    },

    uploadTitle: {
        color: COLORS.primary,
        fontSize: FONT_SIZE.md,
        fontWeight: '600',
    },

    helperText: {
        color: COLORS.textSecondary,
        fontSize: FONT_SIZE.xs,
        lineHeight: 19,
    },

    verificationBox: {
        backgroundColor: COLORS.surface,
        borderWidth: 1,
        borderColor: COLORS.border,
        borderRadius: RADIUS.lg,
        padding: SPACING.lg,
        gap: SPACING.md,
    },

    verificationHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: SPACING.sm,
    },

    verificationTitle: {
        color: COLORS.primary,
        fontSize: FONT_SIZE.md,
        fontWeight: '600',
    },
});