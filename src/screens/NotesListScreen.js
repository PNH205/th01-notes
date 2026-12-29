import { useState } from 'react';
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import NoteCard from '../components/NoteCard';
import SearchBox from '../components/SearchBox';
import { INK, INK_SOFT } from '../theme';

// Bỏ dấu và chữ hoa để "hoc" tìm được "Học"
const normalize = (text) =>
  text.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/gi, 'd').toLowerCase();

export default function NotesListScreen({ notes, onSelectNote, onAddNote }) {
  const [keyword, setKeyword] = useState('');
  const key = normalize(keyword.trim());
  const visible = notes.filter((n) => normalize(`${n.title} ${n.content}`).includes(key));

  // Chia hai cột lệch nhau: mỗi phần tử của FlatList là một cột
  const columns = [0, 1].map((side) => visible.filter((_, index) => index % 2 === side));

  return (
    <View style={styles.screen}>
      <Text style={styles.heading} accessibilityRole="header">Ghi chú</Text>
      <View style={styles.search}>
        <SearchBox value={keyword} onChangeText={setKeyword} placeholder="Tìm trong ghi chú" />
      </View>

      <FlatList
        data={columns}
        numColumns={2}
        keyExtractor={(_, index) => String(index)}
        columnWrapperStyle={styles.columns}
        contentContainerStyle={styles.list}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={
          visible.length === 0 ? (
            <Text style={styles.empty}>
              {notes.length ? 'Không có ghi chú phù hợp.' : 'Chưa có ghi chú. Bấm nút bên dưới để viết ghi chú đầu tiên.'}
            </Text>
          ) : null
        }
        renderItem={({ item: column }) => (
          <View style={styles.column}>
            {column.map((note) => (
              <NoteCard key={note.id} note={note} onPress={() => onSelectNote(note.id)} />
            ))}
          </View>
        )}
      />

      <Pressable
        onPress={onAddNote}
        accessibilityRole="button"
        accessibilityLabel="Ghi chú mới"
        style={({ pressed }) => [styles.add, pressed && styles.pressed]}
      >
        <Ionicons name="add" size={24} color="#FFFFFF" />
        <Text style={styles.addText}>Ghi chú mới</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, paddingHorizontal: 18 },
  heading: { marginTop: 14, fontSize: 40, fontWeight: '800', letterSpacing: -1, color: INK },
  search: { marginTop: 12, marginBottom: 6 },
  list: { paddingTop: 10, paddingBottom: 110 },
  columns: { gap: 12, alignItems: 'flex-start' },
  column: { flex: 1, gap: 12 },
  empty: { marginTop: 48, fontSize: 16, lineHeight: 24, textAlign: 'center', color: INK_SOFT },
  add: {
    position: 'absolute',
    bottom: 20,
    alignSelf: 'center',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingVertical: 15,
    paddingLeft: 18,
    paddingRight: 24,
    borderRadius: 30,
    backgroundColor: INK,
  },
  addText: { fontSize: 16, fontWeight: '700', color: '#FFFFFF' },
  pressed: { opacity: 0.8 },
});
