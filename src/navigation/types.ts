import type {NavigatorScreenParams} from '@react-navigation/native';
import type {BottomTabScreenProps} from '@react-navigation/bottom-tabs';
import type {NativeStackScreenProps} from '@react-navigation/native-stack';

export type HomeStackParamList = {
  HomeHub: undefined;
  StoryDetail: {id: string};
  SavedStories: undefined;
};

export type LibraryStackParamList = {
  LibraryIndex: undefined;
  StoryDetail: {id: string};
};

export type WorkspaceStackParamList = {
  WorkspaceBoard: undefined;
};

export type PlannerStackParamList = {
  PlannerFocus: undefined;
};

export type InsightsStackParamList = {
  InsightStudio: undefined;
};

export type MainTabParamList = {
  Home: NavigatorScreenParams<HomeStackParamList>;
  Library: NavigatorScreenParams<LibraryStackParamList>;
  Workspace: NavigatorScreenParams<WorkspaceStackParamList>;
  Planner: NavigatorScreenParams<PlannerStackParamList>;
  Insights: NavigatorScreenParams<InsightsStackParamList>;
};

export type HomeScreenProps<RouteName extends keyof HomeStackParamList> =
  NativeStackScreenProps<HomeStackParamList, RouteName>;
export type LibraryScreenProps<RouteName extends keyof LibraryStackParamList> =
  NativeStackScreenProps<LibraryStackParamList, RouteName>;
export type WorkspaceScreenProps<RouteName extends keyof WorkspaceStackParamList> =
  NativeStackScreenProps<WorkspaceStackParamList, RouteName>;
export type PlannerScreenProps<RouteName extends keyof PlannerStackParamList> =
  NativeStackScreenProps<PlannerStackParamList, RouteName>;
export type InsightsScreenProps<RouteName extends keyof InsightsStackParamList> =
  NativeStackScreenProps<InsightsStackParamList, RouteName>;
export type MainTabScreenProps<RouteName extends keyof MainTabParamList> =
  BottomTabScreenProps<MainTabParamList, RouteName>;
