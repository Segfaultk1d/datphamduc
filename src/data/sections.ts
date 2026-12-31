/*
 * Các phần trên trang; số thứ tự lấy từ đây.
 * nav: tên hiện trên menu, để '' nếu không muốn có trong menu.
 */
export const SECTIONS = [
  { id: 'about', title: 'Giới thiệu', nav: 'Giới thiệu', color: '' },
  { id: 'projects', title: 'Dự án đang làm', nav: 'Dự án', color: 'cyan' },
  { id: 'done', title: 'Dự án đã làm', nav: '', color: 'red' },
  { id: 'skills', title: 'Kỹ năng', nav: 'Kỹ năng', color: '' },
  { id: 'work', title: 'Kinh nghiệm', nav: 'Kinh nghiệm', color: 'violet' },
  { id: 'scores', title: 'High score', nav: '', color: 'amber' },
  { id: 'education', title: 'Học vấn', nav: '', color: '' },
  { id: 'interests', title: 'Sở thích', nav: 'Sở thích', color: 'amber' },
  { id: 'contact', title: 'Liên hệ', nav: 'Liên hệ', color: 'contact' },
] as const;

export type SectionId = (typeof SECTIONS)[number]['id'];
