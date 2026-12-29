import { Modal, Pressable, StyleSheet, Text, View } from 'react-native';
import { DANGER, INK, INK_SOFT } from '../theme';

// Hộp thoại xác nhận, dùng được trên cả điện thoại và trình duyệt
export default function ConfirmDialog({ visible, title, message, onCancel, onConfirm }) {
  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onCancel}>
      <View style={styles.overlay}>
        <View style={styles.box} accessibilityViewIsModal>
          <Text style={styles.title}>{title}</Text>
          <Text style={styles.message}>{message}</Text>
          <View style={styles.actions}>
            <Pressable accessibilityRole="button" style={styles.cancel} onPress={onCancel}>
              <Text style={styles.cancelText}>Giữ lại</Text>
            </Pressable>
            <Pressable accessibilityRole="button" style={styles.confirm} onPress={onConfirm}>
              <Text style={styles.confirmText}>Xóa</Text>
            </Pressable>
          </View>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
    backgroundColor: 'rgba(27, 29, 35, 0.55)',
  },
  box: { width: '100%', maxWidth: 380, padding: 24, borderRadius: 24, backgroundColor: '#FFFFFF' },
  title: { fontSize: 21, fontWeight: '800', color: INK },
  message: { marginTop: 8, fontSize: 16, lineHeight: 23, color: INK_SOFT },
  actions: { flexDirection: 'row', gap: 12, marginTop: 24 },
  cancel: { flex: 1, padding: 14, borderRadius: 14, alignItems: 'center', backgroundColor: '#E8EBF0' },
  cancelText: { fontSize: 16, fontWeight: '700', color: INK },
  confirm: { flex: 1, padding: 14, borderRadius: 14, alignItems: 'center', backgroundColor: DANGER },
  confirmText: { fontSize: 16, fontWeight: '700', color: '#FFFFFF' },
});
