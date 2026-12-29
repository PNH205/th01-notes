import { useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import ConfirmDialog from '../components/ConfirmDialog';
import FadeIn from '../components/FadeIn';
import IconButton from '../components/IconButton';
import { DANGER, FONT, INK, formatDate, getLabel } from '../theme';

export default function NoteDetailScreen({ note, onBack, onEdit, onDelete, onTogglePin }) {
  const [asking, setAsking] = useState(false);
  const label = getLabel(note.label);

  return (
    <View style={styles.screen}>
      <View style={styles.bar}>
        <IconButton icon="arrow-back" label="Quay lại" onPress={onBack} />
        <View style={styles.actions}>
          <IconButton
            icon={note.pinned ? 'pin' : 'pin-outline'}
            label={note.pinned ? 'Bỏ ghim' : 'Ghim lên đầu'}
            color={note.pinned ? '#FFFFFF' : INK}
            background={note.pinned ? INK : undefined}
            onPress={onTogglePin}
          />
          <IconButton icon="pencil" label="Sửa ghi chú" onPress={onEdit} />
          <IconButton icon="trash" label="Xóa ghi chú" color={DANGER} onPress={() => setAsking(true)} />
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.body} showsVerticalScrollIndicator={false}>
        <FadeIn>
          <View style={styles.label}>
            <Ionicons name={label.icon} size={18} color={INK} />
            <Text style={styles.labelText}>{label.name}</Text>
          </View>
          <Text style={styles.title} accessibilityRole="header">{note.title}</Text>
          <Text style={styles.date}>Cập nhật {formatDate(note.updatedAt).replace('Hôm', 'hôm')}</Text>
          <Text style={styles.content} selectable>{note.content}</Text>
        </FadeIn>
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
  screen: { flex: 1, paddingHorizontal: 20 },
  bar: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 14 },
  actions: { flexDirection: 'row', gap: 10 },
  body: { paddingTop: 26, paddingBottom: 48 },
  label: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  labelText: { fontFamily: FONT.bold, fontSize: 16, color: INK },
  title: { marginTop: 14, fontFamily: FONT.heading, fontSize: 44, lineHeight: 52, letterSpacing: -0.5, color: INK },
  date: { marginTop: 14, fontFamily: FONT.body, fontSize: 14, color: INK },
  content: { marginTop: 28, fontFamily: FONT.body, fontSize: 18, lineHeight: 31, color: INK },
});
