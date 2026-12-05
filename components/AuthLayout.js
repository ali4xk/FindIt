import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    TouchableOpacity,
    KeyboardAvoidingView,
    Platform,
} from 'react-native';

import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

import { COLORS } from '../constants/colors';
import { FONT_SIZE, SPACING, RADIUS } from '../constants/theme';

export default function AuthLayout({ activeTab, children }) {
    const router = useRouter();

    return (
        <SafeAreaView style={styles.screen}>

            <KeyboardAvoidingView
                style={styles.screen}
                behavior={Platform.OS === 'ios' ? 'padding' : undefined}
            >

                <ScrollView
                    contentContainerStyle={styles.container}
                    keyboardShouldPersistTaps="handled"
                    showsVerticalScrollIndicator={false}
                >

                    {/* Branding */}

                    <View style={styles.branding}>

                        <View style={styles.logo}>
                            <Ionicons
                                name="search-outline"
                                size={32}
                                color={COLORS.textOnPrimary}
                            />
                        </View>

                        <Text style={styles.brandName}>
                            FindIt<Text style={styles.dot}>.</Text>
                        </Text>

                        <Text style={styles.tagline}>
                            Lost something? Found something?
                            Let's reconnect.
                        </Text>

                    </View>

                    {/* Authentication Switch */}

                    <View style={styles.switchContainer}>

                        <TouchableOpacity
                            style={[
                                styles.tab,
                                activeTab === 'login' && styles.activeTab,
                            ]}
                            onPress={() => {
                                if (activeTab !== 'login') {
                                    router.replace('/(auth)/login');
                                }
                            }}
                            activeOpacity={0.8}
                        >
                            <Text style={[
                                styles.tabText,
                                activeTab === 'login' && styles.activeTabText,
                            ]}>
                                Sign in
                            </Text>
                        </TouchableOpacity>

                        <TouchableOpacity
                            style={[
                                styles.tab,
                                activeTab === 'register' && styles.activeTab,
                            ]}
                            onPress={() => {
                                if (activeTab !== 'register') {
                                    router.replace('/(auth)/register');
                                }
                            }}
                            activeOpacity={0.8}
                        >
                            <Text style={[
                                styles.tabText,
                                activeTab === 'register' && styles.activeTabText,
                            ]}>
                                Register
                            </Text>
                        </TouchableOpacity>

                    </View>

                    {/* Screen-specific content */}

                    <View style={styles.content}>
                        {children}
                    </View>

                </ScrollView>

            </KeyboardAvoidingView>

        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    screen: {
        flex: 1,
        backgroundColor: COLORS.background,
    },

    container: {
        flexGrow: 1,
        paddingHorizontal: SPACING.xl,
        paddingVertical: SPACING.xxl,
        width: '100%',
        maxWidth: 480,
        alignSelf: 'center',
    },

    branding: {
        marginTop: SPACING.lg,
        marginBottom: SPACING.xxl,
    },

    logo: {
        width: 60,
        height: 60,
        borderRadius: RADIUS.lg,
        backgroundColor: COLORS.primary,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: SPACING.lg,
    },

    brandName: {
        fontSize: FONT_SIZE.display,
        fontWeight: 'bold',
        color: COLORS.text,
        letterSpacing: -2,
    },

    dot: {
        color: COLORS.primary,
    },

    tagline: {
        fontSize: FONT_SIZE.md,
        color: COLORS.textSecondary,
        lineHeight: 24,
        marginTop: SPACING.sm,
    },

    switchContainer: {
        flexDirection: 'row',
        backgroundColor: COLORS.surface,
        borderRadius: RADIUS.md,
        padding: SPACING.xs,
        borderWidth: 1,
        borderColor: COLORS.border,
    },

    tab: {
        flex: 1,
        paddingVertical: SPACING.md,
        alignItems: 'center',
        borderRadius: RADIUS.sm,
    },

    activeTab: {
        backgroundColor: COLORS.primary,
    },

    tabText: {
        color: COLORS.textSecondary,
        fontSize: FONT_SIZE.sm,
        fontWeight: '600',
    },

    activeTabText: {
        color: COLORS.textOnPrimary,
    },

    content: {
        marginTop: SPACING.xxl,
        gap: SPACING.lg,
    },
});