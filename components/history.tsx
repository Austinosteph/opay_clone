import { FontAwesome } from '@expo/vector-icons';
import React, { useState } from 'react';
import { Text, View } from 'react-native';

const History = () => {
	const [visible, setVisible] = useState(true);
	return (
		<View className="p-4 rounded-lg mb-4 " style={{ backgroundColor: '#fff' }}>
			<View className="flex flex-row justify-between">
				<View className="flex flex-row gap-2 items-center">
					<FontAwesome name="bank" size={15} color="gray" />
					<View className="flex flex-col gap-1">
						<Text className="text-sm">Transfer to JOSEPH OBI JOHN</Text>
						<Text className="text-xs opacity-60">oct 22nd, 14:50:25</Text>
					</View>
					<View />
				</View>
				<View className="flex flex-col items-center">
					<Text className="font-semibold">-₦2000.00</Text>
					<Text
						className="text-xs bg-green-50 p-2 rounded-lg"
						style={{ color: '#00B383' }}
					>
						successful
					</Text>
				</View>
			</View>
			<View className="flex flex-row justify-between">
				<View className="flex flex-row gap-2 items-center">
					<FontAwesome name="bank" size={15} color="gray" />
					<View className="flex flex-col gap-1">
						<Text className="text-sm">Transfer to JOSEPH OBI JOHN</Text>
						<Text className="text-xs opacity-60">oct 22nd, 14:50:25</Text>
					</View>
					<View />
				</View>
				<View className="flex flex-col items-center">
					<Text className="font-semibold">-₦2000.00</Text>
					<Text
						className="text-xs bg-green-50 p-2 rounded-lg"
						style={{ color: '#00B383' }}
					>
						successful
					</Text>
				</View>
			</View>
		</View>
	);
};

export default History;
