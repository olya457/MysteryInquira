import React from 'react';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {InsightStudioScreen} from '../../screens/insights/InsightStudioScreen';
import {stackScreenOptions} from '../navigationTheme';
import type {InsightsStackParamList} from '../types';

const Stack = createNativeStackNavigator<InsightsStackParamList>();

export function InsightsStack() {
  return (
    <Stack.Navigator screenOptions={stackScreenOptions}>
      <Stack.Screen name="InsightStudio" component={InsightStudioScreen} />
    </Stack.Navigator>
  );
}
