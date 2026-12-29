import { useState } from 'react';
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import FadeIn from '../components/FadeIn';
import IconButton from '../components/IconButton';
import LabelPicker from '../components/LabelPicker';
import NoteCard from '../components/NoteCard';
import SearchBox from '../components/SearchBox';
import { FONT, LABELS, useTheme } from '../theme';

const FILTERS = [{ key: null, name: 'Tất cả', icon: 'albums' }, ...LABELS];

// Bỏ dấu và chữ hoa để "hoc" tìm được "Học"
const normalize = (text) =>
  text.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/gi, 'd').toLowerCase();

// Chia ghi chú vào hai cột, luôn thêm vào cột đang ngắn hơn
const splitColumns = (notes) => {
  const columns = [{ notes: [], height: 0 }, { notes: [], height: 0 }];
  for (const note of notes) {
    const column = columns[0].height <= columns[1].height ? columns[0] : columns[1];
    column.notes.push(note);
    column.height += 130 + Math.min(note.content.length, 120) + note.title.length;
  }
  return columns.map((column) => column.notes);
};

export default function NotesListScreen({ notes, onSelectNote, onAddNote, onToggleTheme }) {
  const theme = useTheme();
  const [keyword, setKeyword] = useState('');
  const [label, setLabel] = useState(null); // null là tất cả

  const key = normalize(keyword.trim());
  const visible = notes.filter(
    (n) => (label === null || n.label === label) && normalize(`${n.title} ${n.content}`).includes(key)
  );
  const pinned = visible.filter((n) => n.pinned);
  const columns = splitColumns(visible.filter((n) => !n.pinned));

  const renderNote = (note, index) => (
    <FadeIn key={note.id} delay={Math.min(index, 6) * 45}>
      <NoteCard note={note} onPress={() => onSelectNote(note.id)} />
    </FadeIn>
  );

  const header = (
    <View style={styles.header}>
      <View style={styles.titleRow}>
        <Text style={[styles.heading, { color: theme.text }]} accessibilityRole="header">Ghi chú</Text>
        <IconButton
          icon={theme.dark ? 'sunny' : 'moon'}
          label={theme.dark ? 'Chuyển sang nền sáng' : 'Chuyển sang nền tối'}
          color={theme.text}
          background={theme.surface}
          onPress={onToggleTheme}
        />
      </View>
      <SearchBox value={keyword} onChangeText={setKeyword} placeholder="Tìm trong ghi chú" />
      <LabelPicker
        options={FILTERS}
        value={label}
        onChange={setLabel}
        active={{ background: theme.text, text: theme.page }}
        idle={{ background: theme.surface, text: theme.text }}
      />
      {pinned.map(renderNote)}
      {visible.length === 0 && (
        <View style={styles.empty}>
          <Ionicons name={notes.length ? 'search' : 'document-text'} size={52} color={theme.text} />
          <Text style={[styles.emptyText, { color: theme.soft }]}>
            {notes.length ? 'Không có ghi chú phù hợp.' : 'Chưa có ghi chú. Bấm dấu cộng để viết ghi chú đầu tiên.'}
          </Text>
        </View>
      )}
    </View>
  );

  return (
    <View style={styles.screen}>
      <FlatList
        data={columns}
        numColumns={2}
        keyExtractor={(_, index) => String(index)}
        columnWrapperStyle={styles.columns}
        contentContainerStyle={styles.list}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={header}
        renderItem={({ item: column }) => <View style={styles.column}>{column.map(renderNote)}</View>}
      />

      <Pressable
        onPress={onAddNote}
        accessibilityRole="button"
        accessibilityLabel="Ghi chú mới"
        style={({ pressed }) => [styles.add, { backgroundColor: theme.text }, pressed && styles.pressed]}
      >
        <Ionicons name="add" size={34} color={theme.page} />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  list: { paddingHorizontal: 20, paddingBottom: 120 },
  header: { gap: 14, paddingBottom: 12 },
  titleRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingTop: 12 },
  heading: { fontFamily: FONT.heading, fontSize: 48, lineHeight: 60, letterSpacing: -1 },
  columns: { gap: 12, alignItems: 'flex-start' },
  column: { flex: 1, gap: 12 },
  empty: { alignItems: 'center', gap: 14, paddingTop: 56, paddingHorizontal: 24 },
  emptyText: { fontFamily: FONT.body, fontSize: 16, lineHeight: 25, textAlign: 'center' },
  add: {
    position: 'absolute',
    right: 20,
    bottom: 22,
    width: 66,
    height: 66,
    borderRadius: 33,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pressed: { transform: [{ scale: 0.96 }] },
});
