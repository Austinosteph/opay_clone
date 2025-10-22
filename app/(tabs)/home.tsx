import Hero from '@/components/hero';
import History from '@/components/history';
import Opayactions from '@/components/opayactions';
import React from 'react';
import { ScrollView } from 'react-native';

const home = () => {
	return (
		<ScrollView className="px-4 py-2 flex-1 bg-gray-50">
			<Hero />
			<History />
			<Opayactions />
		</ScrollView>
	);
};

export default home;
