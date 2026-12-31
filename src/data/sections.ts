/*
 * Các phần trên trang; số thứ tự lấy từ đây.
 * nav: tên hiện trên menu, để '' nếu không muốn có trong menu.
 */
export const SECTIONS = [
  { id: 'about', title: { vi: 'Giới thiệu', en: 'About' }, nav: { vi: 'Giới thiệu', en: 'About' }, color: '' },
  { id: 'projects', title: { vi: 'Dự án đang làm', en: 'Current projects' }, nav: { vi: 'Dự án', en: 'Projects' }, color: 'cyan' },
  { id: 'done', title: { vi: 'Dự án đã làm', en: 'Past projects' }, nav: '', color: 'red' },
  { id: 'skills', title: { vi: 'Kỹ năng', en: 'Skills' }, nav: { vi: 'Kỹ năng', en: 'Skills' }, color: '' },
  { id: 'work', title: { vi: 'Kinh nghiệm', en: 'Experience' }, nav: { vi: 'Kinh nghiệm', en: 'Experience' }, color: '' },
  { id: 'scores', title: 'High score', nav: '', color: 'amber' },
  { id: 'education', title: { vi: 'Học vấn', en: 'Education' }, nav: '', color: '' },
  { id: 'interests', title: { vi: 'Sở thích', en: 'Interests' }, nav: { vi: 'Sở thích', en: 'Interests' }, color: 'amber' },
  { id: 'contact', title: { vi: 'Liên hệ', en: 'Contact' }, nav: { vi: 'Liên hệ', en: 'Contact' }, color: 'contact' },
] as const;

export type SectionId = (typeof SECTIONS)[number]['id'];
