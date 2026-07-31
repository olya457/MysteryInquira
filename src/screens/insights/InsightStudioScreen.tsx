import React, {useMemo, useState} from 'react';
import {
  Modal,
  Pressable,
  Share,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import {Screen} from '../../components/Screen';
import {Card, Chip, Subtitle, Title} from '../../components/ui';
import {storyLibrary} from '../../data/storyLibrary';
import {useLibrary} from '../../state/LibraryContext';
import {colors} from '../../theme/colors';

type InsightDraft = {
  headline: string;
  summary: string;
  nextStep: string;
  sourceIds: string[];
};

const briefProfiles: Record<
  string,
  {
    headlineSuffix: string;
    summaryLead: string;
    nextStepLead: string;
  }
> = {
  ritual: {
    headlineSuffix: 'Ritual system brief',
    summaryLead:
      'This pattern is strongest when the user experience becomes easy to repeat and easy to remember.',
    nextStepLead:
      'Design one repeatable ritual and test it in a live customer-facing moment.',
  },
  workspace: {
    headlineSuffix: 'Workspace behavior brief',
    summaryLead:
      'The strongest opportunity here is to reduce friction around focus, staying time, and practical comfort.',
    nextStepLead:
      'Map one workflow obstacle and redesign it into a smoother working environment.',
  },
  culture: {
    headlineSuffix: 'Cultural positioning brief',
    summaryLead:
      'The value comes from linking the offer to a recognizable place, identity, or social ritual.',
    nextStepLead:
      'Translate the cultural cue into one visible product, service, or brand decision.',
  },
  branding: {
    headlineSuffix: 'Brand signal brief',
    summaryLead:
      'The pattern here is strong brand recall through one flagship cue that customers can instantly recognize.',
    nextStepLead:
      'Choose one brand signal to standardize across packaging, copy, or service touchpoints.',
  },
  menus: {
    headlineSuffix: 'Menu strategy brief',
    summaryLead:
      'The clearest insight is that fewer, stronger hero offers often outperform broad but forgettable choice sets.',
    nextStepLead:
      'Identify one offer to promote as the clear lead item and simplify surrounding choices.',
  },
  heritage: {
    headlineSuffix: 'Heritage value brief',
    summaryLead:
      'The strongest commercial advantage here comes from turning history into present-day credibility.',
    nextStepLead:
      'Extract one heritage story and connect it to a current product or experience proof point.',
  },
  packaging: {
    headlineSuffix: 'Packaging effectiveness brief',
    summaryLead:
      'The pattern is strongest when packaging protects quality while also communicating meaning at a glance.',
    nextStepLead:
      'Audit one packaging moment and improve both protection and clarity in the same revision.',
  },
};

function createDraft(sourceIds: string[], activeTag: string): InsightDraft {
  const stories = storyLibrary.filter(item => sourceIds.includes(item.id));
  const selectedStories = stories.length ? stories : storyLibrary.slice(0, 2);
  const lead = selectedStories[0];
  const second = selectedStories[1] ?? selectedStories[0];
  const focusLabel = activeTag === 'All' ? lead.tags[0] : activeTag;
  const profile = briefProfiles[focusLabel] ?? {
    headlineSuffix: `${focusLabel[0].toUpperCase()}${focusLabel.slice(1)} brief`,
    summaryLead:
      'The strongest pattern here is a repeatable operational choice that can be made more visible and more intentional.',
    nextStepLead:
      'Turn the insight into one assigned experiment with a concrete owner and deadline.',
  };

  return {
    headline: profile.headlineSuffix,
    summary: `${profile.summaryLead} ${lead.takeaway} Pair it with ${second.category.toLowerCase()} cues from ${second.city} so the final direction feels specific rather than generic.`,
    nextStep: `${profile.nextStepLead} Start with ${lead.city} as the reference model and review progress before Friday, August 7, 2026.`,
    sourceIds: selectedStories.map(item => item.id),
  };
}

export function InsightStudioScreen() {
  const {
    addPlannerTask,
    addWorkspaceEntry,
    plannerTasks,
    projects,
    saveInsightHistory,
    workspaceEntries,
  } = useLibrary();
  const [activeTag, setActiveTag] = useState('All');
  const [selectedSourceIds, setSelectedSourceIds] = useState<string[]>([]);
  const [draft, setDraft] = useState<InsightDraft | null>(null);
  const [title, setTitle] = useState('');
  const [owner, setOwner] = useState('');
  const [summary, setSummary] = useState('');
  const [nextStep, setNextStep] = useState('');
  const [detailId, setDetailId] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);

  const tags = useMemo(
    () => ['All', ...Array.from(new Set(storyLibrary.flatMap(item => item.tags))).slice(0, 6)],
    [],
  );

  const visibleStories = useMemo(() => {
    if (activeTag === 'All') {
      return storyLibrary.slice(0, 4);
    }
    return storyLibrary.filter(item => item.tags.includes(activeTag)).slice(0, 4);
  }, [activeTag]);

  const detailStory =
    storyLibrary.find(item => item.id === detailId) ?? null;

  const selectedCount = selectedSourceIds.length;
  const canGenerate = selectedSourceIds.length > 0;
  const generateHint = canGenerate
    ? `Ready to generate from ${selectedSourceIds.length} selected source${selectedSourceIds.length > 1 ? 's' : ''}.`
    : 'Select at least 1 source to generate a brief.';

  const toggleSource = (id: string) => {
    setSelectedSourceIds(current =>
      current.includes(id)
        ? current.filter(item => item !== id)
        : [...current, id],
    );
  };

  const autoPick = () => {
    const next = visibleStories.slice(0, 2).map(item => item.id);
    setSelectedSourceIds(next);
    setMessage('Picked 2 sources');
  };

  const generate = () => {
    const nextDraft = createDraft(selectedSourceIds, activeTag);
    setDraft(nextDraft);
    setTitle(nextDraft.headline);
    setSummary(nextDraft.summary);
    setNextStep(nextDraft.nextStep);
    saveInsightHistory({
      title: nextDraft.headline,
      summary: nextDraft.summary,
      createdAt: '2026-07-31',
      projectId: projects[0]?.id ?? 'project-hospitality',
    }).catch(error => {
      console.warn('Unable to save insight history', error);
    });
    setMessage('Brief generated');
  };

  const saveWorkspace = async () => {
    if (!draft) {
      return;
    }
    await addWorkspaceEntry({
      title: title.trim() || draft.headline,
      summary: summary.trim() || draft.summary,
      owner: owner.trim() || 'Insight Studio',
      status: 'Draft',
      priority: 'High',
      pinned: true,
      dueLabel: 'This week',
      projectId: projects[0]?.id ?? 'project-hospitality',
    });
    setMessage('Saved to Workspace');
  };

  const addTask = async () => {
    if (!draft) {
      return;
    }
    await addPlannerTask(title.trim() || draft.headline, 'Next focus block', {
      priority: 'High',
      projectId: projects[0]?.id,
      note: nextStep.trim() || draft.nextStep,
    });
    setMessage('Added to Planner');
  };

  const refreshBrief = () => {
    if (!draft) {
      generate();
      return;
    }
    const nextDraft = createDraft(selectedSourceIds, activeTag);
    setDraft(nextDraft);
    setTitle(nextDraft.headline);
    setSummary(nextDraft.summary);
    setNextStep(nextDraft.nextStep);
    setMessage('Brief refreshed');
  };

  const clearBrief = () => {
    setDraft(null);
    setTitle('');
    setOwner('');
    setSummary('');
    setNextStep('');
    setMessage('Brief cleared');
  };

  const shareBrief = async () => {
    if (!draft && !title.trim() && !summary.trim()) {
      return;
    }
    await Share.share({
      message: `${title || draft?.headline || 'Insight brief'}\n\n${summary || draft?.summary || ''}\n\nNext step: ${nextStep || draft?.nextStep || ''}`,
    });
    setMessage('Brief shared');
  };

  const selectedStories = storyLibrary.filter(item =>
    selectedSourceIds.includes(item.id),
  );

  return (
    <Screen>
      <Title>Insight Studio</Title>
      <Subtitle>
        Pick a focus, select sources, generate a short brief, and send it into your workflow.
      </Subtitle>

      <View style={styles.statsRow}>
        <Card style={styles.statCard}>
          <Text style={styles.statValue}>{selectedCount}</Text>
          <Text style={styles.statLabel}>Selected</Text>
        </Card>
        <Card style={styles.statCard}>
          <Text style={styles.statValue}>{workspaceEntries.length}</Text>
          <Text style={styles.statLabel}>Workspace</Text>
        </Card>
        <Card style={styles.statCard}>
          <Text style={styles.statValue}>{plannerTasks.length}</Text>
          <Text style={styles.statLabel}>Planner</Text>
        </Card>
      </View>

      <Card style={styles.startCard}>
        <Text style={styles.startTitle}>Start here</Text>
        <Text style={styles.startBody}>
          1. Choose a tag. 2. Select 1-2 sources. 3. Generate a brief.
        </Text>
        <View style={styles.startActions}>
          <Pressable onPress={autoPick} style={styles.secondaryAction}>
            <Text style={styles.secondaryActionText}>Auto-pick</Text>
          </Pressable>
          <Pressable
            accessibilityRole="button"
            disabled={!canGenerate}
            hitSlop={8}
            onPress={generate}
            style={({pressed}) => [
              styles.generateButton,
              !canGenerate && styles.generateButtonDisabled,
              pressed && styles.generateButtonPressed,
            ]}>
            <Text style={styles.generateButtonText}>Generate brief</Text>
          </Pressable>
        </View>
        <Text style={styles.generateHint}>{generateHint}</Text>
      </Card>

      <Text style={styles.sectionTitle}>Focus</Text>
      <View style={styles.tags}>
        {tags.map(tag => (
          <Pressable key={tag} onPress={() => setActiveTag(tag)}>
            <Chip active={activeTag === tag}>{tag}</Chip>
          </Pressable>
        ))}
      </View>

      <Text style={styles.sectionTitle}>Sources</Text>
      {visibleStories.map(story => {
        const selected = selectedSourceIds.includes(story.id);
        return (
          <Card key={story.id} style={[styles.sourceCard, selected && styles.sourceCardActive]}>
            <Text style={styles.sourceTitle}>{story.title}</Text>
            <Text style={styles.sourceMeta}>
              {story.category} · {story.city}
            </Text>
            <Text numberOfLines={2} style={styles.sourceBody}>
              {story.takeaway}
            </Text>
            <View style={styles.sourceActions}>
              <Pressable
                onPress={() => toggleSource(story.id)}
                style={[styles.sourceButton, selected && styles.sourceButtonActive]}>
                <Text
                  style={[
                    styles.sourceButtonText,
                    selected && styles.sourceButtonTextActive,
                  ]}>
                  {selected ? 'Selected' : 'Select'}
                </Text>
              </Pressable>
              <Pressable
                onPress={() => setDetailId(story.id)}
                style={styles.sourceButton}>
                <Text style={styles.sourceButtonText}>Details</Text>
              </Pressable>
            </View>
          </Card>
        );
      })}

      <Text style={styles.sectionTitle}>Brief</Text>
      <Card style={styles.briefCard}>
        <TextInput
          value={title}
          onChangeText={setTitle}
          placeholder="Brief title"
          placeholderTextColor={colors.muted}
          style={styles.input}
        />
        <TextInput
          value={owner}
          onChangeText={setOwner}
          placeholder="Owner"
          placeholderTextColor={colors.muted}
          style={styles.input}
        />
        <View style={styles.briefStatusRow}>
          <Chip active={Boolean(draft)}>{draft ? 'Ready' : 'Draft'}</Chip>
          <Text style={styles.briefStatusText}>
            {selectedStories.length
              ? `${selectedStories.length} sources linked`
              : 'No sources linked yet'}
          </Text>
        </View>
        <View style={styles.linkedSources}>
          {selectedStories.length ? (
            selectedStories.map(item => <Chip key={item.id}>{item.city}</Chip>)
          ) : (
            <Text style={styles.emptyHint}>Select sources to attach them here.</Text>
          )}
        </View>
        <Text style={styles.nextStepLabel}>Summary</Text>
        <TextInput
          value={summary}
          onChangeText={setSummary}
          multiline
          placeholder="Generated summary will appear here"
          placeholderTextColor={colors.muted}
          style={[styles.input, styles.multilineInput]}
        />
        <Text style={styles.nextStepLabel}>Next step</Text>
        <TextInput
          value={nextStep}
          onChangeText={setNextStep}
          multiline
          placeholder="Add the next concrete action"
          placeholderTextColor={colors.muted}
          style={[styles.input, styles.multilineSmallInput]}
        />
        {message ? <Text style={styles.message}>{message}</Text> : null}
        <View style={styles.metaActions}>
          <Pressable onPress={refreshBrief} style={styles.metaButton}>
            <Text style={styles.metaButtonText}>Refresh</Text>
          </Pressable>
          <Pressable onPress={shareBrief} style={styles.metaButton}>
            <Text style={styles.metaButtonText}>Share</Text>
          </Pressable>
          <Pressable onPress={clearBrief} style={styles.metaButton}>
            <Text style={styles.metaButtonText}>Clear</Text>
          </Pressable>
        </View>
        <View style={styles.briefActions}>
          <Pressable
            onPress={saveWorkspace}
            disabled={!draft && !summary.trim()}
            style={[styles.footerButton, !draft && styles.footerButtonDisabled]}>
            <Text style={styles.footerButtonText}>To Workspace</Text>
          </Pressable>
          <Pressable
            onPress={addTask}
            disabled={!draft && !title.trim()}
            style={[styles.footerButton, !draft && styles.footerButtonDisabled]}>
            <Text style={styles.footerButtonText}>To Planner</Text>
          </Pressable>
        </View>
      </Card>

      <Modal
        visible={detailStory !== null}
        transparent
        animationType="fade"
        statusBarTranslucent
        onRequestClose={() => setDetailId(null)}>
        <Pressable style={styles.overlay} onPress={() => setDetailId(null)}>
          <Pressable style={styles.sheet} onPress={() => {}}>
            {detailStory ? (
              <>
                <Text style={styles.sheetTitle}>{detailStory.title}</Text>
                <Text style={styles.sheetMeta}>
                  {detailStory.category} · {detailStory.city}, {detailStory.region}
                </Text>
                <Text style={styles.sheetBody}>{detailStory.synopsis}</Text>
                <Text style={styles.nextStepLabel}>Why it matters</Text>
                <Text style={styles.sheetBody}>{detailStory.takeaway}</Text>
              </>
            ) : null}
          </Pressable>
        </Pressable>
      </Modal>
    </Screen>
  );
}

const styles = StyleSheet.create({
  statsRow: {flexDirection: 'row', gap: 10, marginTop: 18},
  statCard: {flex: 1, minHeight: 82},
  statValue: {
    color: colors.pink,
    fontFamily: 'Georgia',
    fontSize: 23,
    fontWeight: '700',
  },
  statLabel: {color: colors.muted, marginTop: 8},
  startCard: {
    marginTop: 18,
    backgroundColor: '#3b2050',
    borderColor: '#733653',
  },
  startTitle: {
    color: colors.yellow,
    fontWeight: '800',
    letterSpacing: 1.3,
    fontSize: 11,
  },
  startBody: {
    color: colors.text,
    fontFamily: 'Georgia',
    fontSize: 26,
    fontWeight: '700',
    marginTop: 10,
    lineHeight: 34,
  },
  startActions: {flexDirection: 'row', gap: 10, marginTop: 16, alignItems: 'center'},
  secondaryAction: {
    minHeight: 50,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: colors.border,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 18,
    backgroundColor: '#241433',
  },
  secondaryActionText: {color: colors.text, fontWeight: '800'},
  generateButton: {
    flex: 1,
    minHeight: 52,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 18,
    backgroundColor: colors.pink,
  },
  generateButtonPressed: {
    opacity: 0.82,
  },
  generateButtonDisabled: {
    opacity: 0.45,
  },
  generateButtonText: {
    color: '#24102a',
    fontWeight: '800',
    fontSize: 15,
    textAlign: 'center',
    width: '100%',
  },
  generateHint: {
    color: colors.muted,
    marginTop: 12,
    lineHeight: 19,
  },
  sectionTitle: {
    color: colors.text,
    fontFamily: 'Georgia',
    fontSize: 20,
    fontWeight: '700',
    marginTop: 22,
    marginBottom: 12,
  },
  tags: {flexDirection: 'row', flexWrap: 'wrap', gap: 8},
  sourceCard: {marginBottom: 10},
  sourceCardActive: {
    borderColor: colors.pink,
    backgroundColor: '#3b2050',
  },
  sourceTitle: {
    color: colors.text,
    fontSize: 18,
    fontWeight: '700',
  },
  sourceMeta: {
    color: colors.yellow,
    marginTop: 6,
    fontSize: 12,
    fontWeight: '700',
  },
  sourceBody: {color: colors.muted, marginTop: 8, lineHeight: 20},
  sourceActions: {flexDirection: 'row', gap: 10, marginTop: 14},
  sourceButton: {
    flex: 1,
    minHeight: 44,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#241433',
  },
  sourceButtonActive: {
    backgroundColor: colors.pink,
    borderColor: colors.pink,
  },
  sourceButtonText: {color: colors.text, fontWeight: '800'},
  sourceButtonTextActive: {color: '#24102a'},
  briefCard: {marginTop: 4},
  input: {
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 14,
    color: colors.text,
    padding: 14,
    marginBottom: 12,
  },
  multilineInput: {
    minHeight: 130,
    textAlignVertical: 'top',
  },
  multilineSmallInput: {
    minHeight: 92,
    textAlignVertical: 'top',
  },
  briefStatusRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  briefStatusText: {color: colors.muted, fontWeight: '700'},
  linkedSources: {flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 12},
  emptyHint: {color: colors.muted},
  nextStepLabel: {
    color: colors.yellow,
    fontWeight: '800',
    fontSize: 11,
    letterSpacing: 1.2,
    marginTop: 4,
    marginBottom: 8,
  },
  message: {color: colors.green, fontWeight: '700', marginTop: 14},
  metaActions: {flexDirection: 'row', gap: 10, marginTop: 4, marginBottom: 10},
  metaButton: {
    flex: 1,
    minHeight: 42,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.border,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#241433',
  },
  metaButtonText: {
    color: colors.text,
    fontWeight: '700',
  },
  briefActions: {flexDirection: 'row', gap: 10, marginTop: 16},
  footerButton: {
    flex: 1,
    minHeight: 50,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: '#241433',
    justifyContent: 'center',
    alignItems: 'center',
  },
  footerButtonDisabled: {opacity: 0.4},
  footerButtonText: {color: colors.text, fontWeight: '800'},
  overlay: {
    flex: 1,
    justifyContent: 'flex-end',
    backgroundColor: colors.overlay,
    padding: 18,
  },
  sheet: {
    backgroundColor: '#190c27',
    borderRadius: 26,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 22,
  },
  sheetTitle: {
    color: colors.text,
    fontFamily: 'Georgia',
    fontSize: 24,
    fontWeight: '700',
  },
  sheetMeta: {
    color: colors.yellow,
    marginTop: 8,
    fontSize: 12,
    fontWeight: '700',
  },
  sheetBody: {color: colors.muted, marginTop: 12, lineHeight: 21},
});
