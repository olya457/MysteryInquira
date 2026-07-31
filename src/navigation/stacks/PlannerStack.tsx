import React from 'react';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {PlannerFocusScreen} from '../../screens/planner/PlannerFocusScreen';
import {stackScreenOptions} from '../navigationTheme';
import type {PlannerStackParamList} from '../types';

const Stack = createNativeStackNavigator<PlannerStackParamList>();

export function PlannerStack() {
  return (
    <Stack.Navigator screenOptions={stackScreenOptions}>
      <Stack.Screen name="PlannerFocus" component={PlannerFocusScreen} />
    </Stack.Navigator>
  );
}
