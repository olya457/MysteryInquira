import React from 'react';
import {Image, Pressable, StyleSheet, Text} from 'react-native';
import {Screen} from '../../components/Screen';
import {Card, Chip, Title} from '../../components/ui';
import {getEditorialImage} from '../../assets';
import {storyLibrary} from '../../data/storyLibrary';
import {useLibrary} from '../../state/LibraryContext';
import {colors} from '../../theme/colors';
import type {HomeScreenProps} from '../../navigation/types';

export function SavedStoriesScreen({navigation}: HomeScreenProps<'SavedStories'>) {
  const {bookmarks} = useLibrary();
  const savedStories = storyLibrary.filter(item => bookmarks.includes(item.id));

  return (
    <Screen>
      <Pressable onPress={() => navigation.goBack()}>
        <Chip>Back</Chip>
      </Pressable>
      <Title>Saved References</Title>
      {savedStories.length === 0 ? (
        <Card style={styles.empty}>
          <Text style={styles.emptyTitle}>No saved references yet</Text>
          <Text style={styles.emptyBody}>
            Use the Library tab to save the briefs you want to keep for later.
          </Text>
        </Card>
      ) : (
        savedStories.map(item => (
          <Pressable
            key={item.id}
            onPress={() => navigation.navigate('StoryDetail', {id: item.id})}>
            <Card style={styles.card}>
              <Image source={getEditorialImage(item.imageId)} style={styles.image} />
              <Text style={styles.title}>{item.title}</Text>
              <Text style={styles.body}>{item.takeaway}</Text>
            </Card>
          </Pressable>
        ))
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  empty: {marginTop: 18},
  emptyTitle: {
    color: colors.text,
    fontFamily: 'Georgia',
    fontSize: 22,
    fontWeight: '700',
  },
  emptyBody: {color: colors.muted, lineHeight: 21, marginTop: 10},
  card: {marginTop: 14, padding: 0, overflow: 'hidden'},
  image: {height: 140, width: '100%'},
  title: {
    color: colors.text,
    fontFamily: 'Georgia',
    fontSize: 20,
    fontWeight: '700',
    margin: 16,
    marginBottom: 8,
  },
  body: {color: colors.muted, marginHorizontal: 16, marginBottom: 16, lineHeight: 20},
});
