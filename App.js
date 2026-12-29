// TH01 - Ứng dụng ghi chú
// Sinh viên: Phạm Ngọc Hiếu - MSSV: CDCNTT18B12 - Lớp: CDCNTT18B
import { useEffect, useState } from 'react';
import { BackHandler, StyleSheet, View, useColorScheme } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { useFonts } from 'expo-font';
import { BeVietnamPro_400Regular } from '@expo-google-fonts/be-vietnam-pro/400Regular';
import { BeVietnamPro_600SemiBold } from '@expo-google-fonts/be-vietnam-pro/600SemiBold';
import { BricolageGrotesque_800ExtraBold } from '@expo-google-fonts/bricolage-grotesque/800ExtraBold';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import NoteDetailScreen from './src/screens/NoteDetailScreen';
import NoteFormScreen from './src/screens/NoteFormScreen';
import NotesListScreen from './src/screens/NotesListScreen';
import { DARK, LIGHT, ThemeProvider, getLabel } from './src/theme';

const HOUR = 3600 * 1000;
const SAMPLE_NOTES = [
  { id: 1, title: 'Học React Native', content: 'Ôn lại component, props và state. Viết thử một màn hình có danh sách.', label: 'study', pinned: true, updatedAt: Date.now() - HOUR },
  { id: 2, title: 'Mua đồ', content: 'Sổ tay\nBút xanh\nSạc điện thoại', label: 'personal', pinned: false, updatedAt: Date.now() - 2 * HOUR },
  { id: 3, title: 'Lịch nộp bài', content: 'Nộp TH01 trước, sau đó làm TH02 và TH03.', label: 'work', pinned: false, updatedAt: Date.now() - 24 * HOUR },
  { id: 4, title: 'Ứng dụng muốn làm', content: 'Quản lý chi tiêu, có biểu đồ theo tháng.', label: 'idea', pinned: false, updatedAt: Date.now() - 30 * HOUR },
];

export default function App() {
  const [fontsLoaded, fontError] = useFonts({
    BeVietnamPro_400Regular,
    BeVietnamPro_600SemiBold,
    BricolageGrotesque_800ExtraBold,
  });
  const systemScheme = useColorScheme();
  const [chosenDark, setChosenDark] = useState(null); // null là theo cài đặt của máy
  const theme = (chosenDark ?? systemScheme === 'dark') ? DARK : LIGHT;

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
    const saved = { pinned: false, ...note, ...data, id, updatedAt: Date.now() };
    // Ghi chú vừa lưu nằm đầu danh sách
    setNotes((old) => [saved, ...old.filter((n) => n.id !== id)]);
    if (note) goDetail(id);
    else goList();
  };

  const togglePin = () => {
    setNotes((old) => old.map((n) => (n.id === note.id ? { ...n, pinned: !n.pinned } : n)));
  };

  const deleteNote = () => {
    setNotes((old) => old.filter((n) => n.id !== note.id));
    goList();
  };

  // Phông chữ lỗi thì vẫn chạy với phông của máy
  if (!fontsLoaded && !fontError) return null;

  const onPaper = screen.name !== 'list';
  const background = screen.name === 'detail' && note ? getLabel(note.label).color : theme.page;

  return (
    <SafeAreaProvider>
      <ThemeProvider value={theme}>
        <StatusBar style={theme.dark && !onPaper ? 'light' : 'dark'} />
        {screen.name === 'form' ? (
          <NoteFormScreen note={note} onSave={saveNote} onCancel={goBack} />
        ) : (
          <SafeAreaView style={[styles.app, { backgroundColor: background }]}>
            <View style={styles.frame}>
              {screen.name === 'list' && (
                <NotesListScreen
                  notes={notes}
                  onSelectNote={goDetail}
                  onAddNote={() => setScreen({ name: 'form', noteId: null })}
                  onToggleTheme={() => setChosenDark(!theme.dark)}
                />
              )}
              {screen.name === 'detail' && note && (
                <NoteDetailScreen
                  note={note}
                  onBack={goList}
                  onEdit={() => setScreen({ name: 'form', noteId: note.id })}
                  onDelete={deleteNote}
                  onTogglePin={togglePin}
                />
              )}
            </View>
          </SafeAreaView>
        )}
      </ThemeProvider>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  app: { flex: 1, alignItems: 'center' },
  // Trên máy tính, nội dung nằm giữa và không quá rộng
  frame: { flex: 1, width: '100%', maxWidth: 560 },
});
