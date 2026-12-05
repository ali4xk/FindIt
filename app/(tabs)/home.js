import { View, Text, StyleSheet } from 'react-native';
import { COLORS } from '../../constants/colors';

export default function Home() {
    return (
        <View style={styles.container}>
            <Text style={styles.title}>Home Feed</Text>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLORS.background,
        justifyContent: 'center',
        alignItems: 'center',
    },

    title: {
        color: COLORS.primary,
        fontSize: 28,
        fontWeight: 'bold',
    },
});