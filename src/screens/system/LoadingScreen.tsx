import React, {useEffect, useRef} from 'react';
import {
  Animated,
  Image,
  ImageBackground,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import {images} from '../../assets';
import {colors} from '../../theme/colors';

export function LoadingScreen() {
  const scale = useRef(new Animated.Value(0.94)).current;
  const opacity = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.spring(scale, {
        toValue: 1,
        damping: 14,
        stiffness: 110,
        useNativeDriver: true,
      }),
      Animated.timing(opacity, {
        toValue: 1,
        duration: 420,
        useNativeDriver: true,
      }),
    ]).start();
  }, [opacity, scale]);

  return (
    <ImageBackground source={images.loader} style={styles.background}>
      <SafeAreaView style={styles.safe}>
        <Animated.View
          style={[styles.logoWrap, {opacity, transform: [{scale}]}]}>
          <Image source={images.logo} resizeMode="contain" style={styles.logo} />
        </Animated.View>
        <View style={styles.footer}>
          <Text style={styles.eyebrow}>MYSTERY INQUIRA</Text>
          <Text style={styles.copy}>Preparing your editorial workspace</Text>
        </View>
      </SafeAreaView>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  background: {flex: 1, backgroundColor: colors.background},
  safe: {flex: 1, justifyContent: 'space-between', paddingVertical: 56},
  logoWrap: {
    width: '76%',
    maxWidth: 320,
    aspectRatio: 292 / 145,
    alignSelf: 'center',
    marginTop: 72,
  },
  logo: {width: '100%', height: '100%'},
  footer: {alignItems: 'center'},
  eyebrow: {
    color: colors.yellow,
    letterSpacing: 2.6,
    fontSize: 11,
    fontWeight: '800',
  },
  copy: {
    color: '#efe2f1',
    marginTop: 10,
    fontSize: 15,
  },
});
