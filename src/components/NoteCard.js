import { Pressable, StyleSheet, Text, View } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { FONT, INK, formatDate, getLabel } from '../theme';

// Ghi chú đã ghim hiện thành thẻ lớn
export default function NoteCard({ note, onPress }) {
  const label = getLabel(note.label);
  const large = note.pinned;
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={`Mở ghi chú ${note.title}`}
      style={({ pressed }) => [styles.card, large && styles.cardLarge, { backgroundColor: label.color }, pressed && styles.pressed]}
    >
      <View style={styles.top}>
        <View style={styles.label}>
          <Ionicons name={label.icon} size={16} color={INK} />
          <Text style={styles.labelText}>{label.name}</Text>
        </View>
        {large && <Ionicons name="pin" size={20} color={INK} />}
      </View>
      <Text style={[styles.title, large && styles.titleLarge]} numberOfLines={3}>{note.title}</Text>
      <Text style={[styles.content, large && styles.contentLarge]} numberOfLines={large ? 3 : 6}>{note.content}</Text>
      <Text style={styles.date}>{formatDate(note.updatedAt)}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: { padding: 17, borderRadius: 28 },
  cardLarge: { padding: 22, borderRadius: 34 },
  pressed: { transform: [{ scale: 0.97 }] },
  top: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  label: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  labelText: { fontFamily: FONT.bold, fontSize: 13, color: INK },
  title: { marginTop: 14, fontFamily: FONT.heading, fontSize: 20, lineHeight: 26, color: INK },
  titleLarge: { marginTop: 22, fontSize: 31, lineHeight: 38 },
  content: { marginTop: 6, fontFamily: FONT.body, fontSize: 14.5, lineHeight: 22, color: INK },
  contentLarge: { fontSize: 16, lineHeight: 25 },
  date: { marginTop: 16, fontFamily: FONT.body, fontSize: 12.5, color: INK },
});
