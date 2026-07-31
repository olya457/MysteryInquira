import React, {useMemo, useState} from 'react';
import {
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import {Screen} from '../../components/Screen';
import {Card, Chip, Subtitle, Title} from '../../components/ui';
import {getEditorialImage} from '../../assets';
import {storyCategories, storyLibrary} from '../../data/storyLibrary';
import {useLibrary} from '../../state/LibraryContext';
import {colors} from '../../theme/colors';
import type {LibraryScreenProps} from '../../navigation/types';

export function LibraryIndexScreen({
  navigation,
}: LibraryScreenProps<'LibraryIndex'>) {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<(typeof storyCategories)[number]>('All');
  const {bookmarks, isBookmarked, toggleBookmark} = useLibrary();

  const filteredStories = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    return storyLibrary.filter(item => {
      const matchesCategory = category === 'All' || item.category === category;
      const searchable = [
        item.title,
        item.category,
        item.city,
        item.region,
        item.synopsis,
        item.takeaway,
        ...item.tags,
      ]
        .join(' ')
        .toLowerCase();
      return matchesCategory && searchable.includes(normalizedQuery);
    });
  }, [category, query]);

  return (
    <Screen>
      <View style={styles.header}>
        <View style={styles.headerCopy}>
          <Title>Reference Library</Title>
          <Subtitle>
            Freshly reframed content collections with cleaner taxonomy and practical takeaways.
          </Subtitle>
        </View>
        <Chip>Saved {bookmarks.length}</Chip>
      </View>

      <TextInput
        value={query}
        onChangeText={setQuery}
        placeholder="Search by title, city, tag or insight"
        placeholderTextColor={colors.muted}
        style={styles.search}
      />

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.filters}>
        {storyCategories.map(item => (
          <Pressable key={item} onPress={() => setCategory(item)}>
            <Chip active={category === item}>{item}</Chip>
          </Pressable>
        ))}
      </ScrollView>

      {filteredStories.map(story => (
        <Card key={story.id} style={styles.card}>
          <Pressable onPress={() => navigation.navigate('StoryDetail', {id: story.id})}>
            <Image source={getEditorialImage(story.imageId)} style={styles.image} />
            <View style={styles.cardBody}>
              <View style={styles.cardHeader}>
                <Chip>{story.category}</Chip>
                <Pressable
                  onPress={() => toggleBookmark(story.id)}
                  style={[styles.bookmark, isBookmarked(story.id) && styles.bookmarkActive]}>
                  <Text style={styles.bookmarkText}>
                    {isBookmarked(story.id) ? 'Saved' : 'Save'}
                  </Text>
                </Pressable>
              </View>
              <Text style={styles.title}>{story.title}</Text>
              <Text style={styles.meta}>
                {story.city}, {story.region} · {story.readingMinutes} min
              </Text>
              <Text style={styles.body}>{story.synopsis}</Text>
            </View>
          </Pressable>
        </Card>
      ))}
    </Screen>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  headerCopy: {flex: 1, paddingRight: 10},
  search: {
    height: 52,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 16,
    color: colors.text,
    paddingHorizontal: 16,
    marginTop: 18,
    backgroundColor: '#171024',
  },
  filters: {gap: 8, paddingVertical: 14, paddingRight: 18},
  card: {padding: 0, overflow: 'hidden', marginBottom: 14},
  image: {height: 152, width: '100%'},
  cardBody: {padding: 16},
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  bookmark: {
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  bookmarkActive: {backgroundColor: '#6d3054', borderColor: colors.pink},
  bookmarkText: {color: colors.text, fontSize: 12, fontWeight: '800'},
  title: {
    color: colors.text,
    fontFamily: 'Georgia',
    fontSize: 21,
    fontWeight: '700',
    marginTop: 12,
  },
  meta: {color: colors.yellow, marginTop: 6, fontWeight: '700', fontSize: 12},
  body: {color: colors.muted, marginTop: 10, lineHeight: 20},
});
