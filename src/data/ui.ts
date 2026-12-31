import type { Text } from '@/lib/localize';

/* Chữ trên nút và nhãn của giao diện. Nội dung cá nhân nằm ở profile.ts. */
export const ui = {
  skip: { vi: 'Tới nội dung chính', en: 'Skip to main content' },
  toTop: { vi: 'Về đầu trang', en: 'Back to top' },
  mainNav: { vi: 'Chính', en: 'Main' },
  menu: 'Menu',
  close: { vi: 'Đóng', en: 'Close' },
  sound: { vi: 'Âm thanh', en: 'Sound' },
  motion: { vi: 'Chuyển động', en: 'Motion' },
  seeProjects: { vi: 'Xem dự án', en: 'See projects' },
  contactMe: { vi: 'Liên hệ', en: 'Contact' },
  hint: { vi: 'Bấm vào nền để tạo sóng xung kích.', en: 'Click the background to send a shockwave.' },
  sample: { vi: 'MẪU', en: 'SAMPLE' },
  photoOf: { vi: 'Ảnh của', en: 'Photo of' },
  hoodArt: { vi: 'Hình neon một người đội mũ trùm', en: 'Neon drawing of a hooded figure' },
  screenshotOf: { vi: 'Ảnh chụp', en: 'Screenshot of' },
  onPhone: { vi: 'trên điện thoại', en: 'on a phone' },
  viewProject: { vi: 'Xem dự án', en: 'View project' },
  currentProjects: { vi: 'Dự án đang làm', en: 'Current projects' },
  newerJob: { vi: 'Công việc mới hơn', en: 'Newer job' },
  olderJob: { vi: 'Công việc trước đó', en: 'Earlier job' },
  contactIntro: {
    vi: 'Có dự án, câu hỏi hay chỉ muốn chào một tiếng, cứ viết cho mình.',
    en: 'Have a project, a question, or just want to say hi? Drop me a line.',
  },
  copyEmail: { vi: 'Chép email', en: 'Copy email' },
  copied: { vi: 'Đã chép email.', en: 'Email copied.' },
  copyFailed: {
    vi: 'Trình duyệt không cho chép, bạn hãy chọn email ở trên.',
    en: 'Your browser blocked copying. Please select the email above.',
  },
} satisfies Record<string, Text>;
