import { View, Text, StyleSheet } from 'react-native';
import { StatusBar } from 'expo-status-bar';

export default function Index() {
    return (
        <View style={styles.container}>
            <StatusBar style="light" />

            <Text style={styles.title}>FindIt.</Text>

            <Text style={styles.subtitle}>
                Campus Lost & Found
            </Text>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#181A18',
        justifyContent: 'center',
        alignItems: 'center',
    },
    title: {
        fontSize: 48,
        fontWeight: 'bold',
        color: '#C5F36B',
    },
    subtitle: {
        fontSize: 16,
        color: '#A3AA9D',
        marginTop: 8,
    },
});