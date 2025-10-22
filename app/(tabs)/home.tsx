// import { Text, View } from '@/components/Themed';
import Hero from '@/components/hero';
import React from 'react';
import { ScrollView } from 'react-native';

const home = () => {
	return (
		<ScrollView className="px-4 py-2 bg-white flex-1">
			<Hero />
		</ScrollView>
	);
};

export default home;
