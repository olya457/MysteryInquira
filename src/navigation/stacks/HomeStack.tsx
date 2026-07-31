import React from 'react';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {stackScreenOptions} from '../navigationTheme';
import type {HomeStackParamList} from '../types';
import {HomeHubScreen} from '../../screens/home/HomeHubScreen';
import {StoryDetailScreen} from '../../screens/library/StoryDetailScreen';
import {SavedStoriesScreen} from '../../screens/library/SavedStoriesScreen';

const Stack = createNativeStackNavigator<HomeStackParamList>();

export function HomeStack() {
  return (
    <Stack.Navigator screenOptions={stackScreenOptions}>
      <Stack.Screen name="HomeHub" component={HomeHubScreen} />
      <Stack.Screen name="StoryDetail" component={StoryDetailScreen} />
      <Stack.Screen name="SavedStories" component={SavedStoriesScreen} />
    </Stack.Navigator>
  );
}
