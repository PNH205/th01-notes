// TH01 - Ứng dụng ghi chú
// Sinh viên: Phạm Ngọc Hiếu - MSSV: CDCNTT18B12 - Lớp: CDCNTT18B
import { useEffect, useState } from 'react';
import { BackHandler, StyleSheet, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import NoteDetailScreen from './src/screens/NoteDetailScreen';
import NoteFormScreen from './src/screens/NoteFormScreen';
import NotesListScreen from './src/screens/NotesListScreen';
import { NOTE_COLORS, PAGE } from './src/theme';

const SAMPLE_NOTES = [
  { id: 1, title: 'Học React Native', content: 'Ôn lại component, props và state. Viết thử một màn hình có danh sách.', color: NOTE_COLORS[0].value, updatedAt: Date.now() - 3600e3 },
  { id: 2, title: 'Mua đồ', content: 'Sổ tay\nBút xanh\nSạc điện thoại', color: NOTE_COLORS[1].value, updatedAt: Date.now() - 7200e3 },
  { id: 3, title: 'Lịch nộp bài', content: 'Nộp TH01 trước, sau đó làm TH02 và TH03.', color: NOTE_COLORS[2].value, updatedAt: Date.now() - 86400e3 },
];

export default function App() {
  const [notes, setNotes] = useState(SAMPLE_NOTES);
  // name: list | detail | form
  const [screen, setScreen] = useState({ name: 'list', noteId: null });
  const note = notes.find((n) => n.id === screen.noteId) ?? null;

  const goList = () => setScreen({ name: 'list', noteId: null });
  const goDetail = (noteId) => setScreen({ name: 'detail', noteId });
  // Rời biểu mẫu: đang sửa thì về chi tiết, đang tạo mới thì về danh sách
  const goBack = () => (screen.name === 'form' && note ? goDetail(note.id) : goList());

  // Nút quay lại của Android
  useEffect(() => {
    const sub = BackHandler.addEventListener('hardwareBackPress', () => {
      if (screen.name === 'list') return false;
      goBack();
      return true;
    });
    return () => sub.remove();
  });

  const saveNote = (data) => {
    const id = note?.id ?? Date.now();
    const saved = { ...data, id, updatedAt: Date.now() };
    // Ghi chú vừa lưu nằm đầu danh sách
    setNotes((old) => [saved, ...old.filter((n) => n.id !== id)]);
    if (note) goDetail(id);
    else goList();
  };

  const deleteNote = () => {
    setNotes((old) => old.filter((n) => n.id !== note.id));
    goList();
  };

  const background = screen.name === 'detail' && note ? note.color : PAGE;

  return (
    <SafeAreaProvider>
      <StatusBar style="dark" />
      <SafeAreaView style={[styles.app, { backgroundColor: background }]}>
        <View style={styles.frame}>
          {screen.name === 'list' && (
            <NotesListScreen
              notes={notes}
              onSelectNote={goDetail}
              onAddNote={() => setScreen({ name: 'form', noteId: null })}
            />
          )}
          {screen.name === 'detail' && note && (
            <NoteDetailScreen
              note={note}
              onBack={goList}
              onEdit={() => setScreen({ name: 'form', noteId: note.id })}
              onDelete={deleteNote}
            />
          )}
          {screen.name === 'form' && <NoteFormScreen note={note} onSave={saveNote} onCancel={goBack} />}
        </View>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  app: { flex: 1, alignItems: 'center' },
  // Trên máy tính, nội dung nằm giữa và không quá rộng
  frame: { flex: 1, width: '100%', maxWidth: 520 },
});
