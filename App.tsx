import React, {useEffect, useState} from 'react';
import {StatusBar} from 'react-native';
import {NavigationContainer} from '@react-navigation/native';
import {SafeAreaProvider} from 'react-native-safe-area-context';
import {LoadingScreen} from './src/screens/system/LoadingScreen';
import {OnboardingScreen} from './src/screens/system/OnboardingScreen';
import {MainNavigation} from './src/navigation/MainNavigation';
import {colors} from './src/theme/colors';
import {LibraryProvider} from './src/state/LibraryContext';
import {
  hasCompletedOnboarding,
  markOnboardingCompleted,
} from './src/services/storage/onboardingStorage';

export default function App() {
  const [loading, setLoading] = useState(true);
  const [hasSeenWelcome, setHasSeenWelcome] = useState<boolean | null>(null);

  useEffect(() => {
    let active = true;

    Promise.all([
      hasCompletedOnboarding().catch(error => {
        console.warn('Unable to restore onboarding state', error);
        return false;
      }),
      new Promise<void>(resolve => setTimeout(resolve, 900)),
    ]).then(([completed]) => {
      if (!active) {
        return;
      }
      setHasSeenWelcome(completed);
      setLoading(false);
    });

    return () => {
      active = false;
    };
  }, []);

  const finishOnboarding = async () => {
    try {
      await markOnboardingCompleted();
    } catch (error) {
      console.warn('Unable to save onboarding state', error);
    }
    setHasSeenWelcome(true);
  };

  return (
    <SafeAreaProvider>
      <StatusBar barStyle="light-content" backgroundColor={colors.background} />
      {loading ? (
        <LoadingScreen />
      ) : !hasSeenWelcome ? (
        <OnboardingScreen onDone={finishOnboarding} />
      ) : (
        <LibraryProvider>
          <NavigationContainer>
            <MainNavigation />
          </NavigationContainer>
        </LibraryProvider>
      )}
    </SafeAreaProvider>
  );
}
