import { MaterialCommunityIcons } from '@expo/vector-icons';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import { Link, Tabs } from 'expo-router';
import React from 'react';
import { Pressable, Text, View } from 'react-native';

import { useClientOnlyValue } from '@/components/useClientOnlyValue';
import { useColorScheme } from '@/components/useColorScheme';
import Colors from '@/constants/Colors';

// You can explore the built-in icon families and icons on the web at https://icons.expo.fyi/
function TabBarIcon(props: {
	name: React.ComponentProps<typeof FontAwesome>['name'];
	color: string;
	size?: number;
}) {
	return <FontAwesome size={24} style={{ marginBottom: -3 }} {...props} />;
}

export default function TabLayout() {
	const colorScheme = useColorScheme();

	return (
		<Tabs
			screenOptions={{
				tabBarActiveTintColor: Colors[colorScheme ?? 'light'].tint,
				headerShown: useClientOnlyValue(false, true),
			}}
		>
			<Tabs.Screen
				name="home"
				options={{
					headerTitle: () => (
						<View
							style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}
						>
							<FontAwesome name="user-circle" size={30} color="#00B383" />
							<Text style={{ color: '#000', fontSize: 13, fontWeight: '600' }}>
								Hi, Ikwuegbu
							</Text>
						</View>
					),
					headerRight: () => (
						<View
							style={{
								flexDirection: 'row',
								alignItems: 'center',
								gap: 35,
								marginRight: 10,
							}}
						>
							<Link href="/modal" asChild>
								<Pressable>
									<MaterialCommunityIcons name="headset" size={25} />
								</Pressable>
							</Link>
							<Link href="/modal" asChild>
								<Pressable>
									<MaterialCommunityIcons name="qrcode-scan" size={25} />
								</Pressable>
							</Link>
							<Link href="/modal" asChild>
								<Pressable>
									<FontAwesome name="bell-o" size={20} />
								</Pressable>
							</Link>
						</View>
					),

					tabBarIcon: ({ color }) => (
						<TabBarIcon name="home" size={30} color={color} />
					),
				}}
			/>
			<Tabs.Screen
				name="rewards"
				options={{
					title: 'Rewards',
					tabBarIcon: ({ color }) => (
						<TabBarIcon name="gift" size={30} color={color} />
					),
				}}
			/>
			<Tabs.Screen
				name="finance"
				options={{
					title: 'Finance',
					tabBarIcon: ({ color }) => (
						<TabBarIcon name="line-chart" color={color} />
					),
				}}
			/>
			<Tabs.Screen
				name="cards"
				options={{
					title: 'Cards',
					tabBarIcon: ({ color }) => (
						<TabBarIcon name="credit-card" color={color} />
					),
				}}
			/>
			<Tabs.Screen
				name="me"
				options={{
					title: 'Me',
					tabBarIcon: ({ color }) => (
						<TabBarIcon name="user-circle-o" color={color} />
					),
				}}
			/>
		</Tabs>
	);
}
