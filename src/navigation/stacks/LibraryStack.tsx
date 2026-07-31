import React from 'react';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {LibraryIndexScreen} from '../../screens/library/LibraryIndexScreen';
import {StoryDetailScreen} from '../../screens/library/StoryDetailScreen';
import {stackScreenOptions} from '../navigationTheme';
import type {LibraryStackParamList} from '../types';

const Stack = createNativeStackNavigator<LibraryStackParamList>();

export function LibraryStack() {
  return (
    <Stack.Navigator screenOptions={stackScreenOptions}>
      <Stack.Screen name="LibraryIndex" component={LibraryIndexScreen} />
      <Stack.Screen name="StoryDetail" component={StoryDetailScreen} />
    </Stack.Navigator>
  );
}
