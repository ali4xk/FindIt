import {
    View,
    Text,
    TouchableOpacity,
    StyleSheet,
} from 'react-native';

import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

import PostForm from '../../components/PostForm';
import { MOCK_ITEMS } from '../../data/mockItems';

import { COLORS } from '../../constants/colors';
import { SPACING, FONT_SIZE, RADIUS } from '../../constants/theme';

export default function EditPost() {

    const router = useRouter();
    const { id } = useLocalSearchParams();

    const item = MOCK_ITEMS.find(item => item.id === id);

    if (!item) {
        return (
            <SafeAreaView style={styles.screen}>
                <View style={styles.emptyContainer}>
                    <Text style={styles.title}>Post not found</Text>

                    <TouchableOpacity onPress={() => router.back()}>
                        <Text style={styles.backText}>Go back</Text>
                    </TouchableOpacity>
                </View>
            </SafeAreaView>
        );
    }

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

                <View style={styles.headerContent}>
                    <Text style={styles.title}>Edit post</Text>

                    <Text style={styles.subtitle}>
                        Update your item information.
                    </Text>
                </View>

            </View>

            <PostForm
                initialData={item}
                onSubmit={() => router.back()}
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
        flexDirection: 'row',
        alignItems: 'center',
        padding: SPACING.lg,
        gap: SPACING.md,
        borderBottomWidth: 1,
        borderBottomColor: COLORS.border,
    },

    headerContent: {
        flex: 1,
        gap: SPACING.xs,
    },

    backButton: {
        width: 42,
        height: 42,
        borderRadius: RADIUS.md,
        backgroundColor: COLORS.surface,
        justifyContent: 'center',
        alignItems: 'center',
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

    emptyContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        gap: SPACING.lg,
    },

    backText: {
        color: COLORS.primary,
        fontSize: FONT_SIZE.md,
    },
});