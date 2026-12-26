import { Text, View, ActivityIndicator } from 'react-native';
import CustomButton from './CustomButton';
import { COLORS } from '../constants/colors';

export default function Feedback({ loading, error, refresh }) {
    if (loading) return <ActivityIndicator style={{ padding: 20 }} color={COLORS.primary} />;
    if (!error) return null;
    return (
        <View style={{ padding: 16, gap: 10 }}>
            <Text style={{ color: COLORS.error }}>{error}</Text>
            <CustomButton title="Retry" variant="outline" onPress={refresh} />
        </View>
    );
}
