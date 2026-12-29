import { useRef } from 'react';
import { Pressable, ScrollView, StyleSheet, Text } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { FONT } from '../theme';

// Hàng nhãn cuộn ngang. options: [{ key, name, icon }], active và idle là màu nền, màu chữ
export default function LabelPicker({ options, value, onChange, active, idle, style }) {
  const scroll = useRef(null);
  // Khi mở màn hình, cuộn tới nhãn đang chọn để không bị khuất
  const showSelected = (x) => scroll.current?.scrollTo({ x: Math.max(0, x - 20), animated: false });

  return (
    <ScrollView
      ref={scroll}
      horizontal
      showsHorizontalScrollIndicator={false}
      keyboardShouldPersistTaps="handled"
      style={[styles.scroll, style]}
      contentContainerStyle={styles.row}
    >
      {options.map(({ key, name, icon }) => {
        const selected = key === value;
        const color = selected ? active.text : idle.text;
        return (
          <Pressable
            key={String(key)}
            onLayout={selected ? (event) => showSelected(event.nativeEvent.layout.x) : undefined}
            onPress={() => onChange(key)}
            accessibilityRole="radio"
            accessibilityLabel={name}
            accessibilityState={{ checked: selected }}
            style={[styles.chip, { backgroundColor: selected ? active.background : idle.background }]}
          >
            <Ionicons name={selected ? icon : `${icon}-outline`} size={17} color={color} />
            <Text style={[styles.text, { color }]}>{name}</Text>
          </Pressable>
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  // Kéo ra sát mép màn hình để nhãn không bị cắt giữa chừng
  scroll: { flexGrow: 0, flexShrink: 0, marginHorizontal: -20 },
  row: { gap: 8, paddingHorizontal: 20 },
  chip: { flexDirection: 'row', alignItems: 'center', gap: 7, height: 44, paddingHorizontal: 16, borderRadius: 22 },
  text: { fontFamily: FONT.bold, fontSize: 15 },
});
