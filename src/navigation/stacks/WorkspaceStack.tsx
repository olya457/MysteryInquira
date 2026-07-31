import React from 'react';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {WorkspaceBoardScreen} from '../../screens/workspace/WorkspaceBoardScreen';
import {stackScreenOptions} from '../navigationTheme';
import type {WorkspaceStackParamList} from '../types';

const Stack = createNativeStackNavigator<WorkspaceStackParamList>();

export function WorkspaceStack() {
  return (
    <Stack.Navigator screenOptions={stackScreenOptions}>
      <Stack.Screen name="WorkspaceBoard" component={WorkspaceBoardScreen} />
    </Stack.Navigator>
  );
}
