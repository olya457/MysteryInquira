import React from 'react';
import {Image, Pressable, StyleSheet, Text, View} from 'react-native';
import {AnimatedEntrance} from '../../components/AnimatedEntrance';
import {Screen} from '../../components/Screen';
import {Card, Chip, Subtitle, Title} from '../../components/ui';
import {getEditorialImage} from '../../assets';
import {storyLibrary} from '../../data/storyLibrary';
import {useLibrary} from '../../state/LibraryContext';
import {colors} from '../../theme/colors';
import type {HomeScreenProps} from '../../navigation/types';

export function HomeHubScreen({navigation}: HomeScreenProps<'HomeHub'>) {
  const {bookmarks, insightHistory, plannerTasks, projects, workspaceEntries} =
    useLibrary();
  const featured = storyLibrary[0];
  const pinnedItems = workspaceEntries.filter(item => item.pinned).slice(0, 2);
  const urgentTasks = plannerTasks
    .filter(item => !item.completed && item.priority === 'High')
    .slice(0, 2);

  return (
    <Screen>
      <AnimatedEntrance>
        <View style={styles.header}>
          <View style={styles.flex}>
            <Text style={styles.badge}>PRODUCTIVITY WORKSPACE</Text>
            <Title>Mystery Inquira</Title>
            <Subtitle>
              Projects, tasks, briefs, and reference-driven workflows in one place.
            </Subtitle>
          </View>
          <Pressable onPress={() => navigation.navigate('SavedStories')}>
            <Chip>Saved {bookmarks.length}</Chip>
          </Pressable>
        </View>
      </AnimatedEntrance>

      <AnimatedEntrance delay={70}>
        <Pressable
          style={styles.hero}
          onPress={() => navigation.navigate('StoryDetail', {id: featured.id})}>
          <Image source={getEditorialImage(featured.imageId)} style={StyleSheet.absoluteFill} />
          <View style={styles.overlay} />
          <Chip active>Priority brief</Chip>
          <View style={styles.heroSpacer} />
          <Text style={styles.heroTitle}>{featured.title}</Text>
          <Text style={styles.heroBody}>{featured.takeaway}</Text>
        </Pressable>
      </AnimatedEntrance>

      <AnimatedEntrance delay={120}>
        <View style={styles.metrics}>
          {[
            ['Projects', `${projects.length}`],
            ['Pinned', `${pinnedItems.length}`],
            ['Urgent', `${urgentTasks.length}`],
          ].map(item => (
            <Card key={item[0]} style={styles.metricCard}>
              <Text style={styles.metricTitle}>{item[0]}</Text>
              <Text style={styles.metricValue}>{item[1]}</Text>
            </Card>
          ))}
        </View>
      </AnimatedEntrance>

      <Text style={styles.sectionTitle}>Pinned workspace</Text>
      {pinnedItems.length === 0 ? (
        <Card>
          <Text style={styles.emptyCopy}>
            Pin workspace entries to keep your most important work visible here.
          </Text>
        </Card>
      ) : (
        pinnedItems.map(item => (
          <Card key={item.id} style={styles.blockCard}>
            <View style={styles.blockRow}>
              <Chip active={item.status === 'Ready'}>{item.status}</Chip>
              <Chip>{item.priority}</Chip>
            </View>
            <Text style={styles.blockTitle}>{item.title}</Text>
            <Text style={styles.blockBody}>{item.summary}</Text>
          </Card>
        ))
      )}

      <Text style={styles.sectionTitle}>Urgent tasks</Text>
      {urgentTasks.length === 0 ? (
        <Card>
          <Text style={styles.emptyCopy}>No urgent tasks right now.</Text>
        </Card>
      ) : (
        urgentTasks.map(item => (
          <Card key={item.id} style={styles.blockCard}>
            <Text style={styles.blockTitle}>{item.title}</Text>
            <Text style={styles.blockMeta}>
              {item.slot} · {item.priority}
            </Text>
            <Text style={styles.blockBody}>{item.note || 'No note added yet.'}</Text>
          </Card>
        ))
      )}

      <Text style={styles.sectionTitle}>Recent brief history</Text>
      {insightHistory.slice(0, 2).map(item => (
        <Card key={item.id} style={styles.blockCard}>
          <Text style={styles.blockTitle}>{item.title}</Text>
          <Text style={styles.blockMeta}>{item.createdAt}</Text>
          <Text style={styles.blockBody}>{item.summary}</Text>
        </Card>
      ))}
    </Screen>
  );
}

const styles = StyleSheet.create({
  badge: {
    color: colors.yellow,
    fontWeight: '800',
    letterSpacing: 1.8,
    fontSize: 11,
    marginBottom: 8,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
  },
  flex: {flex: 1, paddingRight: 10},
  hero: {
    height: 220,
    borderRadius: 24,
    overflow: 'hidden',
    padding: 18,
    marginTop: 20,
  },
  overlay: {
    ...StyleSheet.absoluteFill,
    backgroundColor: 'rgba(18,5,26,.42)',
  },
  heroSpacer: {flex: 1},
  heroTitle: {
    color: '#fff',
    fontFamily: 'Georgia',
    fontSize: 27,
    fontWeight: '700',
  },
  heroBody: {color: '#fff5f8', marginTop: 8, lineHeight: 21},
  metrics: {flexDirection: 'row', gap: 10, marginTop: 18},
  metricCard: {flex: 1, minHeight: 96},
  metricTitle: {color: colors.muted, fontSize: 12, fontWeight: '700'},
  metricValue: {
    color: colors.text,
    fontFamily: 'Georgia',
    fontSize: 22,
    fontWeight: '700',
    marginTop: 10,
  },
  sectionTitle: {
    color: colors.text,
    fontFamily: 'Georgia',
    fontSize: 20,
    fontWeight: '700',
    marginTop: 24,
    marginBottom: 12,
  },
  emptyCopy: {color: colors.muted, lineHeight: 20},
  blockCard: {marginBottom: 12},
  blockRow: {flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center'},
  blockTitle: {
    color: colors.text,
    fontFamily: 'Georgia',
    fontSize: 19,
    fontWeight: '700',
    marginTop: 12,
  },
  blockMeta: {color: colors.yellow, marginTop: 6, fontWeight: '700'},
  blockBody: {color: colors.muted, marginTop: 10, lineHeight: 20},
});
