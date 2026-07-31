import React from 'react';
import {Image, Pressable, StyleSheet, Text, View} from 'react-native';
import {Screen} from '../../components/Screen';
import {Card, Chip, Subtitle, Title} from '../../components/ui';
import {getEditorialImage} from '../../assets';
import {storyLibrary} from '../../data/storyLibrary';
import {useLibrary} from '../../state/LibraryContext';
import {colors} from '../../theme/colors';
import type {HomeScreenProps, LibraryScreenProps} from '../../navigation/types';

type Props =
  | HomeScreenProps<'StoryDetail'>
  | LibraryScreenProps<'StoryDetail'>;

export function StoryDetailScreen({navigation, route}: Props) {
  const story = storyLibrary.find(item => item.id === route.params.id) ?? storyLibrary[0];
  const {isBookmarked, toggleBookmark} = useLibrary();

  return (
    <Screen>
      <Pressable onPress={() => navigation.goBack()}>
        <Chip>Back</Chip>
      </Pressable>
      <Image source={getEditorialImage(story.imageId)} style={styles.image} />
      <View style={styles.headline}>
        <Chip active>{story.category}</Chip>
        <Title>{story.title}</Title>
        <Subtitle>
          {story.city}, {story.region} · {story.readingMinutes} minute brief
        </Subtitle>
      </View>
      <Card style={styles.card}>
        <Text style={styles.label}>Overview</Text>
        <Text style={styles.body}>{story.synopsis}</Text>
        <Text style={styles.label}>Key takeaway</Text>
        <Text style={styles.body}>{story.takeaway}</Text>
        <Text style={styles.label}>Tags</Text>
        <View style={styles.tags}>
          {story.tags.map(tag => (
            <Chip key={tag}>{tag}</Chip>
          ))}
        </View>
      </Card>
      <Pressable
        onPress={() => toggleBookmark(story.id)}
        style={[styles.action, isBookmarked(story.id) && styles.actionActive]}>
        <Text style={styles.actionText}>
          {isBookmarked(story.id) ? 'Remove from saved references' : 'Save to references'}
        </Text>
      </Pressable>
    </Screen>
  );
}

const styles = StyleSheet.create({
  image: {
    width: '100%',
    height: 240,
    borderRadius: 22,
    marginTop: 14,
  },
  headline: {marginTop: 16},
  card: {marginTop: 16},
  label: {
    color: colors.yellow,
    fontWeight: '800',
    fontSize: 12,
    letterSpacing: 1.4,
    marginBottom: 8,
  },
  body: {color: colors.muted, lineHeight: 22, marginBottom: 18},
  tags: {flexDirection: 'row', flexWrap: 'wrap', gap: 8},
  action: {
    marginTop: 14,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 18,
    alignItems: 'center',
    paddingVertical: 16,
  },
  actionActive: {
    backgroundColor: '#6d3054',
    borderColor: colors.pink,
  },
  actionText: {color: colors.text, fontWeight: '800'},
});
