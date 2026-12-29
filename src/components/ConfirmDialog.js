import { Modal, Pressable, StyleSheet, Text, View } from 'react-native';
import { DANGER, FONT, useTheme } from '../theme';

// Hộp thoại xác nhận, dùng được trên cả điện thoại và trình duyệt
export default function ConfirmDialog({ visible, title, message, onCancel, onConfirm }) {
  const theme = useTheme();
  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onCancel}>
      <View style={styles.overlay}>
        <View style={[styles.box, { backgroundColor: theme.surface }]} accessibilityViewIsModal>
          <Text style={[styles.title, { color: theme.text }]}>{title}</Text>
          <Text style={[styles.message, { color: theme.soft }]}>{message}</Text>
          <View style={styles.actions}>
            <Pressable accessibilityRole="button" style={[styles.button, { backgroundColor: theme.page }]} onPress={onCancel}>
              <Text style={[styles.buttonText, { color: theme.text }]}>Giữ lại</Text>
            </Pressable>
            <Pressable accessibilityRole="button" style={[styles.button, styles.confirm]} onPress={onConfirm}>
              <Text style={[styles.buttonText, styles.confirmText]}>Xóa</Text>
            </Pressable>
          </View>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24, backgroundColor: 'rgba(10, 11, 15, 0.65)' },
  box: { width: '100%', maxWidth: 380, padding: 24, borderRadius: 30 },
  title: { fontFamily: FONT.heading, fontSize: 25, lineHeight: 32 },
  message: { marginTop: 8, fontFamily: FONT.body, fontSize: 16, lineHeight: 25 },
  actions: { flexDirection: 'row', gap: 12, marginTop: 24 },
  button: { flex: 1, padding: 15, borderRadius: 18, alignItems: 'center' },
  buttonText: { fontFamily: FONT.bold, fontSize: 16 },
  confirm: { backgroundColor: DANGER },
  confirmText: { color: '#FFFFFF' },
});
