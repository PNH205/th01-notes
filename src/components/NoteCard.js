import { Pressable, StyleSheet, Text } from 'react-native';
import { INK, formatDate } from '../theme';

export default function NoteCard({ note, onPress }) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={`Mở ghi chú ${note.title}`}
      style={({ pressed }) => [styles.card, { backgroundColor: note.color }, pressed && styles.pressed]}
    >
      <Text style={styles.title} numberOfLines={3}>{note.title}</Text>
      <Text style={styles.content} numberOfLines={6}>{note.content}</Text>
      <Text style={styles.date}>{formatDate(note.updatedAt)}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: { padding: 16, borderRadius: 22 },
  pressed: { transform: [{ scale: 0.97 }] },
  title: { fontSize: 18, lineHeight: 23, fontWeight: '800', color: INK },
  content: { marginTop: 8, fontSize: 15, lineHeight: 21, color: INK },
  date: { marginTop: 14, fontSize: 12, color: INK },
});
