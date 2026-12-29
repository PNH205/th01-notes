import { useState } from 'react';
import { KeyboardAvoidingView, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import IconButton from '../components/IconButton';
import { CONTENT_MAX, DANGER, INK, INK_SOFT, NOTE_COLORS, TITLE_MAX } from '../theme';

// note có giá trị là sửa, null là tạo mới
export default function NoteFormScreen({ note, onSave, onCancel }) {
  const [title, setTitle] = useState(note?.title ?? '');
  const [content, setContent] = useState(note?.content ?? '');
  const [color, setColor] = useState(note?.color ?? NOTE_COLORS[0].value);
  const [errors, setErrors] = useState({});

  const save = () => {
    const found = {};
    if (!title.trim()) found.title = 'Vui lòng nhập tiêu đề';
    if (!content.trim()) found.content = 'Vui lòng nhập nội dung';
    setErrors(found);
    if (Object.keys(found).length === 0) {
      onSave({ title: title.trim(), content: content.trim(), color });
    }
  };

  return (
    <KeyboardAvoidingView style={styles.screen} behavior="padding">
      <View style={styles.bar}>
        <IconButton icon="close" label="Hủy" onPress={onCancel} />
        <Pressable accessibilityRole="button" style={styles.save} onPress={save}>
          <Text style={styles.saveText}>Lưu</Text>
        </Pressable>
      </View>

      <ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={styles.body}>
        <Text style={styles.heading} accessibilityRole="header">{note ? 'Sửa ghi chú' : 'Ghi chú mới'}</Text>

        <View style={styles.colors}>
          {NOTE_COLORS.map(({ value, name }) => (
            <Pressable
              key={value}
              onPress={() => setColor(value)}
              accessibilityRole="radio"
              accessibilityLabel={`Màu ${name}`}
              accessibilityState={{ checked: color === value }}
              style={[styles.color, { backgroundColor: value }, color === value && styles.colorActive]}
            >
              {color === value && <Ionicons name="checkmark" size={20} color={INK} />}
            </Pressable>
          ))}
        </View>

        <View style={[styles.paper, { backgroundColor: color }]}>
          <TextInput
            style={styles.title}
            value={title}
            onChangeText={(text) => { setTitle(text); setErrors({ ...errors, title: '' }); }}
            maxLength={TITLE_MAX}
            placeholder="Tiêu đề"
            placeholderTextColor="#5A5642"
            accessibilityLabel="Tiêu đề"
          />
          {!!errors.title && <Text style={styles.error} accessibilityRole="alert">{errors.title}</Text>}
          <TextInput
            style={styles.content}
            value={content}
            onChangeText={(text) => { setContent(text); setErrors({ ...errors, content: '' }); }}
            maxLength={CONTENT_MAX}
            multiline
            textAlignVertical="top"
            placeholder="Viết điều bạn muốn nhớ"
            placeholderTextColor="#5A5642"
            accessibilityLabel="Nội dung"
          />
          {!!errors.content && <Text style={styles.error} accessibilityRole="alert">{errors.content}</Text>}
        </View>
        <Text style={styles.count}>{content.length}/{CONTENT_MAX} ký tự</Text>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, paddingHorizontal: 18 },
  bar: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 12 },
  save: { paddingVertical: 12, paddingHorizontal: 26, borderRadius: 23, backgroundColor: INK },
  saveText: { fontSize: 16, fontWeight: '700', color: '#FFFFFF' },
  body: { paddingBottom: 40 },
  heading: { marginTop: 8, fontSize: 32, fontWeight: '800', letterSpacing: -0.5, color: INK },
  colors: { flexDirection: 'row', gap: 12, marginVertical: 18 },
  color: { width: 44, height: 44, borderRadius: 22, alignItems: 'center', justifyContent: 'center' },
  colorActive: { borderWidth: 3, borderColor: INK },
  paper: { padding: 18, borderRadius: 24 },
  title: { paddingVertical: 8, fontSize: 23, fontWeight: '800', color: INK, outlineWidth: 0, outlineStyle: 'solid' },
  content: { minHeight: 220, paddingVertical: 8, fontSize: 17, lineHeight: 26, color: INK, outlineWidth: 0, outlineStyle: 'solid' },
  error: {
    alignSelf: 'flex-start',
    marginVertical: 6,
    paddingVertical: 5,
    paddingHorizontal: 12,
    borderRadius: 10,
    overflow: 'hidden',
    fontSize: 14,
    fontWeight: '700',
    color: DANGER,
    backgroundColor: '#FFFFFF',
  },
  count: { marginTop: 10, fontSize: 13, textAlign: 'right', color: INK_SOFT },
});
