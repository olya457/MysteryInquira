import React, {useState} from 'react';
import {
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import {Screen} from '../../components/Screen';
import {Card, Chip, GradientButton, Subtitle, Title} from '../../components/ui';
import {useLibrary} from '../../state/LibraryContext';
import {colors} from '../../theme/colors';

const monthFormatter = new Intl.DateTimeFormat('en-US', {
  month: 'short',
  day: 'numeric',
  weekday: 'short',
});

const dateOptions = Array.from({length: 14}, (_, index) => {
  const date = new Date('2026-07-31T12:00:00');
  date.setDate(date.getDate() + index);
  return index === 0 ? 'Today' : index === 1 ? 'Tomorrow' : monthFormatter.format(date);
});

const timeOptions = Array.from({length: 28}, (_, index) => {
  const hour = 8 + Math.floor(index / 2);
  const minute = index % 2 === 0 ? '00' : '30';
  return `${hour.toString().padStart(2, '0')}:${minute}`;
});

export function PlannerFocusScreen() {
  const {addPlannerTask, plannerTasks, projects, togglePlannerTask} = useLibrary();
  const [title, setTitle] = useState('');
  const [note, setNote] = useState('');
  const [selectedDate, setSelectedDate] = useState('Today');
  const [selectedTime, setSelectedTime] = useState('09:00');
  const [picker, setPicker] = useState<null | 'date' | 'time'>(null);

  const slot = `${selectedDate} · ${selectedTime}`;
  const completed = plannerTasks.filter(item => item.completed).length;
  const active = plannerTasks.length - completed;
  const highPriority = plannerTasks.filter(item => item.priority === 'High' && !item.completed).length;

  const submit = async () => {
    if (!title.trim()) {
      return;
    }
    await addPlannerTask(title.trim(), slot, {
      note: note.trim(),
      priority: 'High',
      projectId: projects[0]?.id,
    });
    setTitle('');
    setNote('');
    setSelectedDate('Today');
    setSelectedTime('09:00');
  };

  return (
    <Screen>
      <Title>Focus Planner</Title>
      <Subtitle>
        Plan real work blocks with timing, notes, and priority instead of challenge-style interactions.
      </Subtitle>
      <View style={styles.metrics}>
        <Card style={styles.metricCard}>
          <Text style={styles.metricNumber}>{active}</Text>
          <Text style={styles.metricLabel}>Active</Text>
        </Card>
        <Card style={styles.metricCard}>
          <Text style={styles.metricNumber}>{completed}</Text>
          <Text style={styles.metricLabel}>Completed</Text>
        </Card>
        <Card style={styles.metricCard}>
          <Text style={styles.metricNumber}>{highPriority}</Text>
          <Text style={styles.metricLabel}>High priority</Text>
        </Card>
      </View>

      <Card style={styles.formCard}>
        <TextInput
          value={title}
          onChangeText={setTitle}
          placeholder="Add a focus task"
          placeholderTextColor={colors.muted}
          style={styles.input}
        />
        <TextInput
          value={note}
          onChangeText={setNote}
          placeholder="Add a short note"
          placeholderTextColor={colors.muted}
          style={[styles.input, styles.noteInput]}
          multiline
        />
        <View style={styles.row}>
          <Pressable onPress={() => setPicker('date')} style={[styles.input, styles.selector]}>
            <Text style={styles.selectorLabel}>Date</Text>
            <Text style={styles.selectorValue}>{selectedDate}</Text>
          </Pressable>
          <Pressable onPress={() => setPicker('time')} style={[styles.input, styles.selector]}>
            <Text style={styles.selectorLabel}>Time</Text>
            <Text style={styles.selectorValue}>{selectedTime}</Text>
          </Pressable>
        </View>
        <GradientButton label="Add to planner" onPress={submit} disabled={!title.trim()} />
      </Card>

      {plannerTasks.map(task => (
        <Pressable key={task.id} onPress={() => togglePlannerTask(task.id)}>
          <Card style={[styles.taskCard, task.completed && styles.taskDone]}>
            <View style={styles.taskRow}>
              <View style={styles.taskCopy}>
                <Text style={styles.taskTitle}>{task.title}</Text>
                <Text style={styles.taskMeta}>
                  {task.slot} · {task.priority}
                </Text>
                {task.note ? <Text style={styles.taskNote}>{task.note}</Text> : null}
              </View>
              <Chip active={task.completed}>{task.completed ? 'Done' : 'Open'}</Chip>
            </View>
          </Card>
        </Pressable>
      ))}

      <PickerSheet
        visible={picker !== null}
        title={picker === 'date' ? 'Select date' : 'Select time'}
        options={picker === 'date' ? dateOptions : timeOptions}
        selected={picker === 'date' ? selectedDate : selectedTime}
        onClose={() => setPicker(null)}
        onSelect={value => {
          if (picker === 'date') {
            setSelectedDate(value);
          } else {
            setSelectedTime(value);
          }
          setPicker(null);
        }}
      />
    </Screen>
  );
}

function PickerSheet({
  visible,
  title,
  options,
  selected,
  onClose,
  onSelect,
}: {
  visible: boolean;
  title: string;
  options: string[];
  selected: string;
  onClose: () => void;
  onSelect: (value: string) => void;
}) {
  return (
    <Modal visible={visible} transparent animationType="fade" statusBarTranslucent onRequestClose={onClose}>
      <Pressable style={styles.overlay} onPress={onClose}>
        <Pressable style={styles.sheet} onPress={() => {}}>
          <Text style={styles.sheetTitle}>{title}</Text>
          <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.sheetList}>
            {options.map(option => (
              <Pressable
                key={option}
                onPress={() => onSelect(option)}
                style={[styles.sheetItem, option === selected && styles.sheetItemActive]}>
                <Text style={[styles.sheetItemText, option === selected && styles.sheetItemTextActive]}>
                  {option}
                </Text>
              </Pressable>
            ))}
          </ScrollView>
        </Pressable>
      </Pressable>
    </Modal>
  );
}

const styles = StyleSheet.create({
  metrics: {flexDirection: 'row', gap: 10, marginTop: 18},
  metricCard: {flex: 1, minHeight: 90},
  metricNumber: {
    color: colors.pink,
    fontFamily: 'Georgia',
    fontSize: 24,
    fontWeight: '700',
  },
  metricLabel: {color: colors.muted, marginTop: 8},
  formCard: {marginTop: 16},
  row: {flexDirection: 'row', gap: 10},
  input: {
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 14,
    color: colors.text,
    padding: 14,
    marginBottom: 12,
  },
  noteInput: {minHeight: 84, textAlignVertical: 'top'},
  selector: {flex: 1},
  selectorLabel: {
    color: colors.muted,
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 1.2,
    textTransform: 'uppercase',
    marginBottom: 6,
  },
  selectorValue: {color: colors.text, fontSize: 16, fontWeight: '700'},
  taskCard: {marginTop: 12},
  taskDone: {borderColor: colors.green},
  taskRow: {flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center'},
  taskCopy: {flex: 1, paddingRight: 12},
  taskTitle: {color: colors.text, fontSize: 17, fontWeight: '700'},
  taskMeta: {color: colors.muted, marginTop: 6},
  taskNote: {color: colors.yellow, marginTop: 8, lineHeight: 19},
  overlay: {
    flex: 1,
    justifyContent: 'flex-end',
    backgroundColor: colors.overlay,
    padding: 18,
  },
  sheet: {
    maxHeight: '62%',
    backgroundColor: '#190c27',
    borderRadius: 26,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 20,
  },
  sheetTitle: {
    color: colors.text,
    fontFamily: 'Georgia',
    fontSize: 22,
    fontWeight: '700',
    marginBottom: 16,
  },
  sheetList: {paddingBottom: 8},
  sheetItem: {
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 14,
    marginBottom: 8,
    backgroundColor: '#241433',
  },
  sheetItemActive: {backgroundColor: colors.pink},
  sheetItemText: {color: colors.text, fontSize: 16, fontWeight: '600'},
  sheetItemTextActive: {color: '#24102a'},
});
