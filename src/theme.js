import { createContext, useContext } from 'react';

// Tên phông chữ, được nạp trong App.js. Mỗi độ đậm là một phông riêng
export const FONT = {
  heading: 'BricolageGrotesque_800ExtraBold',
  body: 'BeVietnamPro_400Regular',
  bold: 'BeVietnamPro_600SemiBold',
};

// Chữ trên nền màu của ghi chú, giống nhau ở cả hai chế độ
export const INK = '#15161B';
export const DANGER = '#B3261E';

export const LIGHT = { dark: false, page: '#EFF1F6', surface: '#FFFFFF', text: INK, soft: '#555A68' };
export const DARK = { dark: true, page: '#111217', surface: '#22242D', text: '#F5F6FA', soft: '#B0B5C3' };

const ThemeContext = createContext(LIGHT);
export const ThemeProvider = ThemeContext.Provider;
export const useTheme = () => useContext(ThemeContext);

// Mỗi nhãn có một màu và một biểu tượng
export const LABELS = [
  { key: 'study', name: 'Học tập', color: '#FFD84D', icon: 'book' },
  { key: 'work', name: 'Công việc', color: '#93C9FF', icon: 'briefcase' },
  { key: 'personal', name: 'Cá nhân', color: '#8EE6B8', icon: 'person' },
  { key: 'idea', name: 'Ý tưởng', color: '#CDB5FF', icon: 'bulb' },
  { key: 'other', name: 'Khác', color: '#FFAB8F', icon: 'bookmark' },
];
export const getLabel = (key) => LABELS.find((label) => label.key === key);

export const TITLE_MAX = 80;
export const CONTENT_MAX = 2000;

export const formatDate = (time) => {
  const d = new Date(time);
  const two = (n) => String(n).padStart(2, '0');
  const clock = `${two(d.getHours())}:${two(d.getMinutes())}`;
  const isToday = d.toDateString() === new Date().toDateString();
  return isToday ? `Hôm nay, ${clock}` : `${d.getDate()}/${d.getMonth() + 1}/${d.getFullYear()}, ${clock}`;
};
