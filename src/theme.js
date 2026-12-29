// Màu và kích thước dùng chung
export const INK = '#1B1D23';
export const INK_SOFT = '#4C505B';
export const PAGE = '#F2F4F7';
export const DANGER = '#B3261E';

// Màu giấy ghi chú, người dùng chọn khi tạo hoặc sửa
export const NOTE_COLORS = [
  { value: '#FFDC5E', name: 'Vàng' },
  { value: '#96E3BC', name: 'Xanh lá' },
  { value: '#9BCFFF', name: 'Xanh dương' },
  { value: '#FFAA91', name: 'Cam' },
  { value: '#D3C0FF', name: 'Tím' },
];

export const TITLE_MAX = 80;
export const CONTENT_MAX = 2000;

export const formatDate = (time) => {
  const d = new Date(time);
  const two = (n) => String(n).padStart(2, '0');
  return `${two(d.getDate())}/${two(d.getMonth() + 1)}/${d.getFullYear()}, ${two(d.getHours())}:${two(d.getMinutes())}`;
};
