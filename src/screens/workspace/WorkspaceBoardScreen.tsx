import React, {useMemo, useState} from 'react';
import {Modal, Pressable, StyleSheet, Text, TextInput, View} from 'react-native';
import {Screen} from '../../components/Screen';
import {Card, Chip, GradientButton, Subtitle, Title} from '../../components/ui';
import {useLibrary} from '../../state/LibraryContext';
import {colors} from '../../theme/colors';

export function WorkspaceBoardScreen() {
  const {
    addWorkspaceEntry,
    projects,
    toggleWorkspacePinned,
    updateWorkspaceStatus,
    workspaceEntries,
  } = useLibrary();
  const [visible, setVisible] = useState(false);
  const [title, setTitle] = useState('');
  const [summary, setSummary] = useState('');
  const [owner, setOwner] = useState('');

  const pinnedEntries = useMemo(
    () => workspaceEntries.filter(item => item.pinned),
    [workspaceEntries],
  );

  const submit = async () => {
    if (!title.trim() || !summary.trim()) {
      return;
    }
    await addWorkspaceEntry({
      title: title.trim(),
      summary: summary.trim(),
      owner: owner.trim() || 'Research team',
      status: 'Draft',
      priority: 'Medium',
      pinned: false,
      dueLabel: 'Next',
      projectId: projects[0]?.id ?? 'project-hospitality',
    });
    setTitle('');
    setSummary('');
    setOwner('');
    setVisible(false);
  };

  return (
    <Screen>
      <Title>Workspace Board</Title>
      <Subtitle>
        Organize briefs by priority, keep pinned work visible, and move items toward review.
      </Subtitle>
      <View style={styles.metrics}>
        <Card style={styles.metricCard}>
          <Text style={styles.metricValue}>{projects.length}</Text>
          <Text style={styles.metricLabel}>Projects</Text>
        </Card>
        <Card style={styles.metricCard}>
          <Text style={styles.metricValue}>{pinnedEntries.length}</Text>
          <Text style={styles.metricLabel}>Pinned</Text>
        </Card>
      </View>
      <GradientButton label="Create workspace entry" onPress={() => setVisible(true)} />

      {workspaceEntries.map(entry => (
        <Card key={entry.id} style={styles.card}>
          <View style={styles.row}>
            <Chip active={entry.status === 'Ready'}>{entry.status}</Chip>
            <View style={styles.rightActions}>
              <Chip>{entry.priority}</Chip>
              <Pressable onPress={() => toggleWorkspacePinned(entry.id)}>
                <Chip active={entry.pinned}>{entry.pinned ? 'Pinned' : 'Pin'}</Chip>
              </Pressable>
            </View>
          </View>
          <Text style={styles.title}>{entry.title}</Text>
          <Text style={styles.body}>{entry.summary}</Text>
          <View style={styles.metaRow}>
            <Text style={styles.owner}>Owner · {entry.owner}</Text>
            <Text style={styles.owner}>Due · {entry.dueLabel}</Text>
          </View>
          <Pressable onPress={() => updateWorkspaceStatus(entry.id)}>
            <Text style={styles.advance}>Advance status</Text>
          </Pressable>
        </Card>
      ))}

      <Modal visible={visible} transparent animationType="fade" onRequestClose={() => setVisible(false)}>
        <View style={styles.overlay}>
          <View style={styles.sheet}>
            <Text style={styles.sheetTitle}>New workspace entry</Text>
            <TextInput
              value={title}
              onChangeText={setTitle}
              placeholder="Entry title"
              placeholderTextColor={colors.muted}
              style={styles.input}
            />
            <TextInput
              value={summary}
              onChangeText={setSummary}
              placeholder="Summary"
              placeholderTextColor={colors.muted}
              style={[styles.input, styles.largeInput]}
              multiline
            />
            <TextInput
              value={owner}
              onChangeText={setOwner}
              placeholder="Owner"
              placeholderTextColor={colors.muted}
              style={styles.input}
            />
            <GradientButton label="Save entry" onPress={submit} />
            <Pressable onPress={() => setVisible(false)}>
              <Text style={styles.cancel}>Cancel</Text>
            </Pressable>
          </View>
        </View>
      </Modal>
    </Screen>
  );
}

const styles = StyleSheet.create({
  metrics: {flexDirection: 'row', gap: 10, marginTop: 18, marginBottom: 14},
  metricCard: {flex: 1, minHeight: 82},
  metricValue: {
    color: colors.pink,
    fontFamily: 'Georgia',
    fontSize: 24,
    fontWeight: '700',
  },
  metricLabel: {color: colors.muted, marginTop: 8},
  card: {marginTop: 14},
  row: {flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center'},
  rightActions: {flexDirection: 'row', gap: 8},
  title: {
    color: colors.text,
    fontFamily: 'Georgia',
    fontSize: 20,
    fontWeight: '700',
    marginTop: 12,
  },
  body: {color: colors.muted, lineHeight: 21, marginTop: 10},
  metaRow: {flexDirection: 'row', justifyContent: 'space-between', marginTop: 14},
  owner: {color: colors.yellow, fontWeight: '700'},
  advance: {color: colors.pink, fontWeight: '800', marginTop: 14},
  overlay: {
    flex: 1,
    justifyContent: 'center',
    backgroundColor: colors.overlay,
    paddingHorizontal: 20,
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
    fontSize: 22,
    fontWeight: '700',
    marginBottom: 18,
  },
  input: {
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 14,
    color: colors.text,
    padding: 14,
    marginBottom: 12,
  },
  largeInput: {height: 110, textAlignVertical: 'top'},
  cancel: {color: colors.muted, textAlign: 'center', padding: 14},
});
