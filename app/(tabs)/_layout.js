import { Tabs } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../../constants/colors';
import { View, StyleSheet } from 'react-native';

export const unstable_settings = { initialRouteName: "home" };

export default function TabLayout() {
    return (
        <Tabs
            id="tabs"
            screenOptions={{
                headerShown: false,

                tabBarActiveTintColor: COLORS.primary,
                tabBarInactiveTintColor: COLORS.textSecondary,

                tabBarStyle: {
                    backgroundColor: COLORS.surface,
                    borderTopColor: COLORS.border,
                    height: 76,
                    paddingTop: 5,
                    paddingBottom: 8,
                },

                tabBarLabelStyle: {
                    fontSize: 12,
                    fontWeight: '500',
                    marginTop: 4,
                },
                tabBarIconStyle: {
                    height: 36,
                },

                tabBarHideOnKeyboard: true,
            }}
        >
            <Tabs.Screen
                name="home"
                options={{
                    title: 'Home',
                    tabBarIcon: ({ color, size }) => (
                        <Ionicons
                            name="home-outline"
                            color={String(color)}
                            size={size}
                        />
                    ),
                }}
            />

            <Tabs.Screen
                name="claims"
                options={{
                    title: 'Claims',
                    tabBarIcon: ({ color, size }) => (
                        <Ionicons
                            name="clipboard-outline"
                            color={String(color)}
                            size={size}
                        />
                    ),
                }}
            />

            <Tabs.Screen
                name="add-post"
                options={{
                    title: 'Add Post',
                    tabBarIcon: ({ focused }) => (
                        <View style={[
                            styles.addButton,
                            focused && styles.addButtonActive,
                        ]}>
                            <Ionicons
                                name="add"
                                size={26}
                                color={COLORS.textOnPrimary}
                            />
                        </View>
                    ),
                }}
            />

            <Tabs.Screen
                name="my-posts"
                options={{
                    title: 'My Posts',
                    tabBarIcon: ({ color, size }) => (
                        <Ionicons
                            name="layers-outline"
                            color={String(color)}
                            size={size}
                        />
                    ),
                }}
            />
            <Tabs.Screen
                name="profile"
                options={{
                    title: 'Profile',
                    tabBarIcon: ({ color, size, focused }) => (
                        <Ionicons name={focused ? 'person' : 'person-outline'}
                            size={size} color={String(color)} />
                    ),
                }}
            />
        </Tabs>
    );
}
const styles = StyleSheet.create({
    addButton: {
        width: 34,
        height: 34,
        borderRadius: 17,
        backgroundColor: COLORS.primary,
        justifyContent: 'center',
        alignItems: 'center',
    },

    addButtonActive: {
        backgroundColor: COLORS.primaryDark,
    },
});