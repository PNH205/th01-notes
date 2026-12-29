import { useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import ConfirmDialog from '../components/ConfirmDialog';
import IconButton from '../components/IconButton';
import { DANGER, INK, formatDate } from '../theme';

export default function NoteDetailScreen({ note, onBack, onEdit, onDelete }) {
  const [asking, setAsking] = useState(false);

  return (
    <View style={styles.screen}>
      <View style={styles.bar}>
        <IconButton icon="arrow-back" label="Quay lại" onPress={onBack} />
        <View style={styles.right}>
          <IconButton icon="pencil" label="Sửa ghi chú" onPress={onEdit} />
          <IconButton icon="trash" label="Xóa ghi chú" color={DANGER} onPress={() => setAsking(true)} />
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.body}>
        <Text style={styles.title} accessibilityRole="header">{note.title}</Text>
        <Text style={styles.date}>Cập nhật {formatDate(note.updatedAt)}</Text>
        <Text style={styles.content} selectable>{note.content}</Text>
      </ScrollView>

      <ConfirmDialog
        visible={asking}
        title="Xóa ghi chú?"
        message={`"${note.title}" sẽ bị xóa và không khôi phục được.`}
        onCancel={() => setAsking(false)}
        onConfirm={onDelete}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, paddingHorizontal: 18 },
  bar: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 12 },
  right: { flexDirection: 'row', gap: 10 },
  body: { paddingTop: 12, paddingBottom: 40 },
  title: { fontSize: 32, lineHeight: 39, fontWeight: '800', letterSpacing: -0.5, color: INK },
  date: { marginTop: 10, fontSize: 14, color: INK },
  content: { marginTop: 22, fontSize: 18, lineHeight: 29, color: INK },
});
