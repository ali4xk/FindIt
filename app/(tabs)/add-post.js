import { useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';

import PostForm from '../../components/PostForm';

import { COLORS } from '../../constants/colors';
import { FONT_SIZE, SPACING } from '../../constants/theme';

export default function AddPost() {

    const router = useRouter();
    const [formKey, setFormKey] = useState(0);

    return (
        <SafeAreaView style={styles.screen} edges={['top']}>

            <View style={styles.header}>
                <Text style={styles.title}>Create a post</Text>

                <Text style={styles.subtitle}>
                    Help reconnect lost items with their owners.
                </Text>
            </View>

            <PostForm
                key={formKey}
                onSubmit={() => {
                    setFormKey(v => v + 1);
                    router.navigate('/(tabs)/home');
                }}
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
        borderBottomWidth: 1,
        borderBottomColor: COLORS.border,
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
});