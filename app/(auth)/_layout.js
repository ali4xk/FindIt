import { Stack } from 'expo-router';
import { COLORS } from '../../constants/colors';

export const unstable_settings = { initialRouteName: "login" };

export default function AuthLayout() {
    return (
        <Stack id="auth"
            screenOptions={{
                headerShown: false,
                contentStyle: {
                    backgroundColor: COLORS.background,
                },
                animation: 'none',
            }}
        />
    );
}