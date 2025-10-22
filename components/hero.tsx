import { FontAwesome } from '@expo/vector-icons';
import { Link } from 'expo-router';
import React, { useState } from 'react';
import { Pressable, Text, View } from 'react-native';

const Hero = () => {
	const [visible, setVisible] = useState(true);
	return (
		<View
			className="p-4 rounded-lg mb-2 "
			style={{ backgroundColor: '#00B383' }}
		>
			<View className="flex-row justify-between mb-2">
				<View className="flex flex-row items-center gap-1">
					<FontAwesome name="shield" size={15} color="white" />
					<Text className=" text-white items-center text-sm">
						Available Balance
					</Text>
					<Pressable onPress={() => setVisible(!visible)}>
						<FontAwesome name="eye" size={15} color="white" />
					</Pressable>
				</View>
				<Text className="text-white text-sm">Transaction history </Text>
			</View>
			<View className="flex-row justify-between items-center">
				<Text className="text-white text-2xl font-bold">
					{visible ? '₦942,000.00' : '*****'}
				</Text>
				<Link href="/modal" asChild>
					<Pressable className="bg-white rounded-3xl px-3 py-2 flex-row items-center gap-2">
						<FontAwesome name="plus" size={14} color="#00B383" />
						<Text className="text-sm font-medium" style={{ color: '#00B383' }}>
							Add Money
						</Text>
					</Pressable>
				</Link>
			</View>
		</View>
	);
};

export default Hero;
