import React from 'react';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import {HomeStack} from './stacks/HomeStack';
import {LibraryStack} from './stacks/LibraryStack';
import {WorkspaceStack} from './stacks/WorkspaceStack';
import {PlannerStack} from './stacks/PlannerStack';
import {InsightsStack} from './stacks/InsightsStack';
import {TabBarNavigation} from './TabBarNavigation';
import type {MainTabParamList} from './types';

const Tab = createBottomTabNavigator<MainTabParamList>();
const renderTabBar = (props: React.ComponentProps<typeof TabBarNavigation>) => (
  <TabBarNavigation {...props} />
);

export function MainNavigation() {
  return (
    <Tab.Navigator
      initialRouteName="Home"
      screenOptions={{headerShown: false}}
      tabBar={renderTabBar}>
      <Tab.Screen name="Home" component={HomeStack} />
      <Tab.Screen name="Library" component={LibraryStack} />
      <Tab.Screen name="Workspace" component={WorkspaceStack} />
      <Tab.Screen name="Planner" component={PlannerStack} />
      <Tab.Screen name="Insights" component={InsightsStack} />
    </Tab.Navigator>
  );
}
