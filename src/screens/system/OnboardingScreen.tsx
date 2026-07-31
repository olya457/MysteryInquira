import React, {useMemo, useState} from 'react';
import {
  ImageBackground,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import {SafeAreaView} from 'react-native-safe-area-context';
import {images} from '../../assets';
import {colors} from '../../theme/colors';

const pages = [
  {
    image: images.welcomeAtlas,
    title: 'Editorial discovery, not game mechanics',
    body: 'Mystery Inquira curates hospitality, product, and cultural references into reusable research briefs.',
  },
  {
    image: images.welcomeCollection,
    title: 'A cleaner structure for real workflows',
    body: 'Browse a library, save references, maintain a workspace, and plan focused sessions in one flow.',
  },
  {
    image: images.welcomeNotes,
    title: 'Designed as a fresh submission',
    body: 'New naming, new architecture, new navigation, and a new product position without changing the core palette or background imagery.',
  },
];

export function OnboardingScreen({onDone}: {onDone: () => void}) {
  const [index, setIndex] = useState(0);
  const page = useMemo(() => pages[index], [index]);

  return (
    <ImageBackground source={page.image} style={styles.background}>
      <LinearGradient
        colors={['transparent', 'rgba(17,6,28,.28)', colors.background]}
        locations={[0, 0.55, 1]}
        style={StyleSheet.absoluteFill}
      />
      <SafeAreaView style={styles.safe}>
        <Pressable onPress={onDone}>
          <Text style={styles.skip}>Skip</Text>
        </Pressable>
        <View style={styles.bottom}>
          <Text style={styles.eyebrow}>MYSTERY INQUIRA</Text>
          <Text style={styles.title}>{page.title}</Text>
          <Text style={styles.body}>{page.body}</Text>
          <View style={styles.footer}>
            <View style={styles.dots}>
              {pages.map((_, pageIndex) => (
                <View
                  key={pageIndex}
                  style={[styles.dot, index === pageIndex && styles.dotActive]}
                />
              ))}
            </View>
            <Pressable
              style={styles.button}
              onPress={() => (index === pages.length - 1 ? onDone() : setIndex(index + 1))}>
              <Text style={styles.buttonText}>
                {index === pages.length - 1 ? 'Open app' : 'Next'}
              </Text>
            </Pressable>
          </View>
        </View>
      </SafeAreaView>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  background: {flex: 1},
  safe: {flex: 1, paddingHorizontal: 26},
  skip: {color: '#fff', textAlign: 'right', fontSize: 16, paddingTop: 12},
  bottom: {marginTop: 'auto', paddingBottom: 34},
  eyebrow: {
    color: colors.yellow,
    letterSpacing: 2.4,
    fontSize: 11,
    fontWeight: '800',
    marginBottom: 10,
  },
  title: {
    color: '#fff',
    fontFamily: 'Georgia',
    fontSize: 31,
    fontWeight: '700',
  },
  body: {
    color: '#f1e7ef',
    fontSize: 16,
    lineHeight: 24,
    marginTop: 12,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 28,
  },
  dots: {flexDirection: 'row', gap: 7},
  dot: {width: 8, height: 8, borderRadius: 5, backgroundColor: '#9f8a9f'},
  dotActive: {width: 26, backgroundColor: colors.pink},
  button: {
    backgroundColor: '#ff8a9d',
    borderRadius: 15,
    paddingHorizontal: 28,
    paddingVertical: 16,
  },
  buttonText: {color: '#291227', fontWeight: '800'},
});
