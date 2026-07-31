import React from 'react';
import type {BottomTabBarProps} from '@react-navigation/bottom-tabs';
import {Pressable, StyleSheet, Text, View} from 'react-native';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import type {MainTabParamList} from './types';

type TabName = keyof MainTabParamList;
const emojiByTab: Record<TabName, string> = {
  Home: '🔮',
  Library: '📚',
  Workspace: '🗂️',
  Planner: '🕯️',
  Insights: '✨',
};

export function TabBarNavigation({
  state,
  descriptors,
  navigation,
}: BottomTabBarProps) {
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.container, {paddingBottom: Math.max(insets.bottom, 12)}]}>
      {state.routes.map((route, index) => {
        const name = route.name as TabName;
        const active = state.index === index;
        const options = descriptors[route.key].options;

        return (
          <Pressable
            key={route.key}
            accessibilityRole="button"
            accessibilityState={active ? {selected: true} : {}}
            accessibilityLabel={options.tabBarAccessibilityLabel}
            onPress={() => navigation.navigate(route.name, route.params)}
            style={[styles.item, active && styles.itemActive]}>
            <Text style={[styles.icon, active && styles.iconActive]}>
              {emojiByTab[name]}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    paddingTop: 10,
    paddingHorizontal: 10,
    backgroundColor: '#130a1f',
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: '#281733',
  },
  item: {
    flex: 1,
    minWidth: 0,
    borderRadius: 16,
    paddingVertical: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  itemActive: {
    backgroundColor: '#241433',
  },
  icon: {
    fontSize: 22,
  },
  iconActive: {
    opacity: 1,
  },
});
