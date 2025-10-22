import { FontAwesome } from '@expo/vector-icons';
import React from 'react';
import { FlatList, Text, View } from 'react-native';

type FontAwesomeIcon =
	| 'signal'
	| 'exchange'
	| 'futbol-o'
	| 'tv'
	| 'send'
	| 'money'
	| 'heart'
	| 'cog';

type Action = {
	label: string;
	icon: FontAwesomeIcon;
};
const actions: Action[] = [
	{ label: 'Airtime', icon: 'signal' },
	{ label: 'Data', icon: 'exchange' },
	{ label: 'Betting', icon: 'futbol-o' },
	{ label: 'Tv', icon: 'tv' },
	{ label: 'Safebox', icon: 'send' },
	{ label: 'Loan', icon: 'money' },
	{ label: 'Play4aChild', icon: 'heart' },
	{ label: 'More', icon: 'cog' },
];

export default function OpayActions() {
	const renderItem = ({
		item,
	}: {
		item: { label: string; icon: FontAwesomeIcon };
	}) => (
		<View
			className="items-center mb-4"
			style={{ flex: 1, alignItems: 'center' }}
		>
			<View className="bg-green-100 p-4 rounded-full mb-2">
				<FontAwesome name={item.icon} size={18} color="#00B383" />
			</View>
			<Text className="text-center text-sm">{item.label}</Text>
		</View>
	);

	return (
		<View>
			{/* Top payment row */}
			<View
				className="flex-row justify-between items-center p-4 rounded-lg mb-4"
				style={{ backgroundColor: '#fff' }}
			>
				<View className="items-center">
					<View className="bg-green-50 p-4 rounded-xl mb-2">
						<FontAwesome name="comment" size={20} color="#00B383" />
					</View>
					<Text className="text-sm">To Opay</Text>
				</View>
				<View className="items-center">
					<View className="bg-green-50 p-4 rounded-xl mb-2">
						<FontAwesome name="bank" size={20} color="#00B383" />
					</View>
					<Text className="text-sm">To Bank</Text>
				</View>
				<View className="items-center">
					<View className="bg-green-50 p-4 rounded-xl mb-2">
						<FontAwesome name="external-link" size={25} color="#00B383" />
					</View>
					<Text className="text-sm">Withdraw</Text>
				</View>
			</View>

			{/* 4x2 grid */}
			<FlatList
				data={actions}
				renderItem={renderItem}
				keyExtractor={(item, index) => index.toString()}
				numColumns={4}
				columnWrapperStyle={{
					justifyContent: 'space-between',
				}}
				contentContainerStyle={{ paddingVertical: 10 }}
			/>
		</View>
	);
}
