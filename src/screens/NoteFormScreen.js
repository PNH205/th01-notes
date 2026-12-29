import { useState } from 'react';
import { KeyboardAvoidingView, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import IconButton from '../components/IconButton';
import LabelPicker from '../components/LabelPicker';
import { CONTENT_MAX, DANGER, FONT, INK, LABELS, TITLE_MAX, getLabel } from '../theme';

// Màu chữ gợi ý, đủ đậm để đọc trên mọi màu nhãn
const HINT = 'rgba(21, 22, 27, 0.72)';

// note có giá trị là sửa, null là tạo mới
export default function NoteFormScreen({ note, onSave, onCancel }) {
  const [title, setTitle] = useState(note?.title ?? '');
  const [content, setContent] = useState(note?.content ?? '');
  const [label, setLabel] = useState(note?.label ?? LABELS[0].key);
  const [errors, setErrors] = useState({});

  const save = () => {
    const found = {};
    if (!title.trim()) found.title = 'Vui lòng nhập tiêu đề';
    if (!content.trim()) found.content = 'Vui lòng nhập nội dung';
    setErrors(found);
    if (Object.keys(found).length === 0) {
      onSave({ title: title.trim(), content: content.trim(), label });
    }
  };

  return (
    <SafeAreaView style={[styles.paper, { backgroundColor: getLabel(label).color }]}>
      <KeyboardAvoidingView style={styles.screen} behavior="padding">
        <View style={styles.bar}>
          <IconButton icon="close" label="Hủy" onPress={onCancel} />
          <Text style={styles.heading} accessibilityRole="header">{note ? 'Sửa ghi chú' : 'Ghi chú mới'}</Text>
          <Pressable accessibilityRole="button" style={({ pressed }) => [styles.save, pressed && styles.pressed]} onPress={save}>
            <Text style={styles.saveText}>Lưu</Text>
          </Pressable>
        </View>

        <LabelPicker
          options={LABELS}
          value={label}
          onChange={setLabel}
          active={{ background: INK, text: '#FFFFFF' }}
          idle={{ background: 'rgba(255, 255, 255, 0.55)', text: INK }}
        />

        <ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={styles.body} showsVerticalScrollIndicator={false}>
          <TextInput
            style={styles.title}
            value={title}
            onChangeText={(text) => { setTitle(text); setErrors({ ...errors, title: '' }); }}
            maxLength={TITLE_MAX}
            placeholder="Tiêu đề"
            placeholderTextColor={HINT}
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
            placeholderTextColor={HINT}
            accessibilityLabel="Nội dung"
          />
          {!!errors.content && <Text style={styles.error} accessibilityRole="alert">{errors.content}</Text>}
        </ScrollView>

        <Text style={styles.count}>{content.length}/{CONTENT_MAX} ký tự</Text>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  // Màu nhãn phủ kín màn hình, nội dung vẫn nằm giữa trên máy tính
  paper: { flex: 1, width: '100%', alignItems: 'center' },
  screen: { flex: 1, width: '100%', maxWidth: 560, paddingHorizontal: 20 },
  bar: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 14 },
  heading: { fontFamily: FONT.bold, fontSize: 17, color: INK },
  save: { height: 48, justifyContent: 'center', paddingHorizontal: 24, borderRadius: 24, backgroundColor: INK },
  saveText: { fontFamily: FONT.bold, fontSize: 16, color: '#FFFFFF' },
  pressed: { transform: [{ scale: 0.95 }] },
  body: { flexGrow: 1, paddingTop: 22 },
  title: { paddingVertical: 6, fontFamily: FONT.heading, fontSize: 30, color: INK, outlineWidth: 0, outlineStyle: 'solid' },
  content: { minHeight: 260, paddingVertical: 10, fontFamily: FONT.body, fontSize: 18, lineHeight: 30, color: INK, outlineWidth: 0, outlineStyle: 'solid' },
  error: {
    alignSelf: 'flex-start',
    marginVertical: 6,
    paddingVertical: 7,
    paddingHorizontal: 14,
    borderRadius: 14,
    overflow: 'hidden',
    fontFamily: FONT.bold,
    fontSize: 14,
    color: DANGER,
    backgroundColor: '#FFFFFF',
  },
  count: { paddingVertical: 14, fontFamily: FONT.body, fontSize: 13, textAlign: 'right', color: INK },
});
