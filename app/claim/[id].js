import KeyboardScroll from '../../components/KeyboardScroll';
import { submitClaim } from '../../services/claims';
import { useState } from 'react';

import {
    View,
    Text,
    TouchableOpacity,
    StyleSheet,
} from 'react-native';

import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

import CustomInput from '../../components/CustomInput';
import CustomButton from '../../components/CustomButton';
import ItemCard from '../../components/ItemCard';

import Feedback from '../../components/Feedback';
import useRecords from '../../hooks/useRecords';
import { useAuth } from '../../context/AuthContext';
import { COLORS } from '../../constants/colors';
import { SPACING, FONT_SIZE, RADIUS } from '../../constants/theme';

export default function ClaimItem() {

    const router = useRouter();
    const { id } = useLocalSearchParams();

    const [answer, setAnswer] = useState('');

    const { user } = useAuth();
    const record = useRecords('item', id);
    const item = record.data[0];
    const [message, setMessage] = useState('');
    const [busy, setBusy] = useState(false);

    async function submit() {
        setBusy(true);
        try {
            await submitClaim(id, answer);
            router.dismissTo('/(tabs)/claims?tab=submitted');
        } catch (e) {
            setMessage(e.message);
        } finally {
            setBusy(false);
        }
    }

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

    if (!item || !item.question || item.user_id === user.id || item.type !== 'found' || item.status !== 'open') {
        return (
            <SafeAreaView style={styles.screen}>
                <View style={styles.container}>
                    <Text style={styles.title}>
                        Item unavailable for claiming
                    </Text>

                    <CustomButton
                        title="Go Back"
                        onPress={() => router.back()}
                    />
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

                <Text style={styles.headerTitle}>Claim item</Text>

            </View>

            <KeyboardScroll
                contentContainerStyle={styles.container}
                showsVerticalScrollIndicator={false}
                keyboardShouldPersistTaps="handled"
            >

                <Text style={styles.sectionTitle}>
                    You are claiming
                </Text>

                <ItemCard item={item} />

                <View style={styles.verificationCard}>

                    <View style={styles.verificationIcon}>
                        <Ionicons
                            name="shield-checkmark-outline"
                            size={32}
                            color={COLORS.primary}
                        />
                    </View>

                    <Text style={styles.title}>
                        Verify ownership
                    </Text>

                    <Text style={styles.subtitle}>
                        Answer the question provided by the finder
                        to help confirm that this item belongs to you.
                    </Text>

                    <View style={styles.questionBox}>

                        <Text style={styles.questionLabel}>
                            VERIFICATION QUESTION
                        </Text>

                        <Text style={styles.question}>
                            {item.question || 'Describe a unique feature of this item.'}
                        </Text>

                    </View>

                    <CustomInput
                        label="Your answer"
                        placeholder="Enter your answer..."
                        value={answer}
                        onChangeText={setAnswer}
                        multiline
                        autoCapitalize="sentences"
                    />

                </View>

                <View style={styles.notice}>

                    <Ionicons
                        name="information-circle-outline"
                        size={24}
                        color={COLORS.primary}
                    />

                    <Text style={styles.noticeText}>
                        The finder will review your answer and decide
                        whether to approve or reject your claim.
                        You can track its status in the Claims tab.
                    </Text>

                </View>

                {!!message && <Text style={{ color: COLORS.error }}>{message}</Text>}
                <CustomButton
                    title={busy ? 'Submitting…' : 'Submit Claim'}
                    icon="send-outline"
                    onPress={submit} disabled={busy}
                />

                <CustomButton
                    title="Cancel"
                    variant="outline"
                    onPress={() => router.back()}
                />

            </KeyboardScroll>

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
        paddingBottom: SPACING.xxl,
        gap: SPACING.lg,
    },

    sectionTitle: {
        color: COLORS.textSecondary,
        fontSize: FONT_SIZE.sm,
        fontWeight: '500',
    },

    verificationCard: {
        backgroundColor: COLORS.surface,
        borderRadius: RADIUS.lg,
        borderWidth: 1,
        borderColor: COLORS.border,
        padding: SPACING.lg,
        gap: SPACING.md,
    },

    verificationIcon: {
        width: 64,
        height: 64,
        borderRadius: RADIUS.lg,
        backgroundColor: COLORS.primarySoft,
        justifyContent: 'center',
        alignItems: 'center',
    },

    title: {
        color: COLORS.text,
        fontSize: FONT_SIZE.xl,
        fontWeight: 'bold',
    },

    subtitle: {
        color: COLORS.textSecondary,
        fontSize: FONT_SIZE.sm,
        lineHeight: 22,
    },

    questionBox: {
        backgroundColor: COLORS.background,
        borderRadius: RADIUS.md,
        borderWidth: 1,
        borderColor: COLORS.border,
        padding: SPACING.lg,
        gap: SPACING.sm,
    },

    questionLabel: {
        color: COLORS.primary,
        fontSize: FONT_SIZE.xs,
        fontWeight: '600',
        letterSpacing: 1,
    },

    question: {
        color: COLORS.text,
        fontSize: FONT_SIZE.md,
        fontWeight: '500',
        lineHeight: 24,
    },

    notice: {
        flexDirection: 'row',
        alignItems: 'flex-start',
        backgroundColor: COLORS.primarySoft,
        borderRadius: RADIUS.md,
        padding: SPACING.lg,
        gap: SPACING.md,
    },

    noticeText: {
        flex: 1,
        color: COLORS.textSecondary,
        fontSize: FONT_SIZE.sm,
        lineHeight: 22,
    },
});