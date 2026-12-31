/*
 * TOÀN BỘ THÔNG TIN CÁ NHÂN NẰM Ở ĐÂY.
 * Sửa file này là trang web tự cập nhật; phần AI sau này cũng đọc từ đây.
 *
 * Mục nào có `sample: true` là dữ liệu mẫu và sẽ hiện nhãn "MẪU" trên trang.
 * Điền thông tin thật xong thì xoá dòng `sample: true`.
 * Mọi thứ trong file này đều công khai với người xem web, đừng ghi thông tin riêng tư.
 *
 * Hai ngôn ngữ: viết "chữ" nếu dùng chung, hoặc { vi: "tiếng Việt", en: "English" } nếu khác nhau.
 */
import type { Localized, Text } from "@/lib/localize";

export type IconName = "game" | "music" | "book" | "flag";
export type ArtName = "web" | "ai" | "security";
type Sample = { sample?: boolean };
type EntryData = Sample & {
    time: Text;
    title: Text;
    place: Text;
    text: Text;
    tags?: Text[];
    color?: string;
};
type ProjectBase = Sample & {
    title: Text;
    sub: Text; // một dòng ngắn dưới tên
    color: string;
    art: ArtName; // hình vẽ thay thế khi chưa có ảnh
    image?: string; // ảnh chụp màn hình, ví dụ '/projects/ten-anh.webp' (đặt trong public/projects)
    link: string;
};
type NowProjectData = ProjectBase & {
    badge?: Text; // ví dụ 'LIVE'
    text: Text;
    tags: Text[];
    mobileImage?: string; // ảnh dọc, hiện trong khung điện thoại
};
type Score = Sample & {
    title: Text;
    text: Text;
    result: Text;
    link?: string;
    badges?: Text[]; // chỉ hiện ở mục đầu tiên (khung vàng)
};

export type SocialName =
    | "facebook"
    | "x"
    | "telegram"
    | "instagram"
    | "threads"
    | "github";
export type Social = { network: SocialName; url: string };

export type ProfileData = {
    name: { first: string; last: string };
    role: Text;
    tagline: string;
    avatar: string;
    about: Text[];
    facts: (Sample & { label: Text; value: Text })[];
    work: EntryData[];
    education: EntryData[];
    nowProjects: NowProjectData[];
    doneProjects: ProjectBase[];
    scores: Score[];
    skills: (Sample & { group: Text; items: Text[] })[];
    interests: (Sample & { icon: IconName; title: Text; text: Text })[];
    contact: { email: string; socials: Social[] };
};

// Kiểu dữ liệu sau khi đã chọn ngôn ngữ, dùng trong các component
export type Entry = Localized<EntryData>;
export type NowProject = Localized<NowProjectData>;

export const profile: ProfileData = {
    name: { first: "Phạm Đức", last: "Đạt" },
    role: "AI & Security",
    tagline: "Train the model. Break the system.", // chỉ dùng chữ không dấu (font pixel không có dấu)
    avatar: "", // ví dụ '/avatar.jpg' (file đặt trong thư mục public); để trống thì hiện hình neon

    about: [
        { vi: "Xin chào, mình là **Phạm Đức Đạt**. Mình theo đuổi công nghệ với hai hướng chính: **trí tuệ nhân tạo** và **bảo mật**.", en: "Hi, I'm **Phạm Đức Đạt**. I work in technology with two main interests: **artificial intelligence** and **security**." },
        { vi: "Mình thích tìm hiểu một hệ thống hoạt động ra sao, rồi tìm xem nó có thể hỏng ở đâu.", en: "I like figuring out how a system works, then finding where it can break." },
    ],

    facts: [
        { label: { vi: "Định hướng", en: "Focus" }, value: "AI, Security" },
        {
            label: { vi: "Học vấn", en: "Education" },
            value: "University of Information Technology (Next year)",
            sample: false,
        },
        { label: { vi: "Nơi ở", en: "Location" }, value: { vi: "Thành phố Hồ Chí Minh", en: "Ho Chi Minh City" }, sample: false },
    ],

    // Mới nhất đặt trước. Có thể thêm tags: [...] và color: '#...' cho từng mục
    work: [
        {
            time: { vi: "4/2026 - nay", en: "4/2026 - now" },
            title: "AI Engineer",
            place: "Collaboration Better The World (CBTW)",
            text: { vi: "Mô tả ngắn việc bạn làm và kết quả nổi bật nhất.", en: "A short description of what you do and your best result." },
            sample: true,
        },
        {
            time: "6/2025 - 9/2025",
            title: "Intern",
            place: "Nab Innovation Center Vietnam (NAB)",
            text: { vi: "Bạn đã học được gì, đã đóng góp gì cho nhóm.", en: "What you learned and what you contributed to the team." },
            sample: true,
        },
    ],

    education: [
        {
            time: "2023 - 2026",
            title: { vi: "Công nghệ thông tin", en: "Information Technology" },
            place: "Passerelles Numériques Vietnam",
            text: { vi: "Chứng chỉ về AI hoặc bảo mật mà bạn có.", en: "Your AI or security certificates." },
            sample: false,
        },
        {
            time: "2018 - 2021",
            title: { vi: "Kĩ thuật điện tử - viễn thông", en: "Electronics and Telecommunications Engineering" },
            place: { vi: "Đại học bách khoa Đà Nẵng", en: "Danang University of Science and Technology" },
            text: { vi: "Chuyên ngành, GPA, đồ án hoặc giải thưởng.", en: "Major, GPA, thesis or awards." },
            sample: false,
        },
    ],

    // Dự án đang làm: mỗi dự án là một SLOT. art: 'web' | 'ai' | 'security'
    nowProjects: [
        {
            title: "Portfolio",
            sub: { vi: "Trang web này", en: "This website" },
            badge: { vi: "ĐANG LÀM", en: "IN PROGRESS" },
            color: "#20C20E",
            art: "web",
            image: "/projects/portfolio.webp",
            mobileImage: "/projects/portfolio-mobile.webp",
            text: { vi: "Chính là trang web này. Lưới nền là mô phỏng lò xo vẽ trực tiếp bằng canvas.", en: "The site you are on. The background grid is a spring simulation drawn live on canvas." },
            tags: ["Next.js", "React", "TypeScript"],
            link: "https://github.com/Segfaultk1d/datphamduc",
        },
        {
            title: { vi: "Dự án AI", en: "AI project" },
            sub: { vi: "Mô tả một dòng", en: "One-line description" },
            color: "#3DE8FF",
            art: "ai",
            text: { vi: "Bài toán là gì, bạn dùng mô hình nào, kết quả ra sao.", en: "The problem, the model you used and how it turned out." },
            tags: [{ vi: "Công nghệ 1", en: "Technology 1" }, { vi: "Công nghệ 2", en: "Technology 2" }],
            link: "",
            sample: true,
        },
        {
            title: { vi: "Dự án bảo mật", en: "Security project" },
            sub: { vi: "Mô tả một dòng", en: "One-line description" },
            color: "#FF3D5A",
            art: "security",
            text: { vi: "Công cụ, bài viết CTF hoặc nghiên cứu lỗ hổng của bạn.", en: "Your tool, CTF write-up or vulnerability research." },
            tags: [{ vi: "Công nghệ 1", en: "Technology 1" }, { vi: "Công nghệ 2", en: "Technology 2" }],
            link: "",
            sample: true,
        },
    ],

    // Dự án đã làm: mỗi dự án là một LV. Ảnh dài sẽ tự cuộn khi rê chuột vào.
    doneProjects: [
        {
            title: { vi: "Dự án 1", en: "Project 1" },
            sub: { vi: "Vai trò, năm", en: "Role, year" },
            color: "#20C20E",
            art: "ai",
            link: "",
            sample: true,
        },
        {
            title: { vi: "Dự án 2", en: "Project 2" },
            sub: { vi: "Vai trò, năm", en: "Role, year" },
            color: "#3DE8FF",
            art: "web",
            link: "",
            sample: true,
        },
        {
            title: { vi: "Dự án 3", en: "Project 3" },
            sub: { vi: "Vai trò, năm", en: "Role, year" },
            color: "#FFC23D",
            art: "security",
            link: "",
            sample: true,
        },
    ],

    // Mục đầu tiên nằm trong khung vàng, các mục sau là 1UP, 2UP...
    scores: [
        {
            title: "LeetCode",
            text: { vi: "Số bài đã giải theo độ khó.", en: "Problems solved by difficulty." },
            result: "New high score!",
            badges: ["Easy --", "Medium --", "Hard --"],
            sample: true,
        },
        {
            title: { vi: "Giải CTF 1", en: "CTF event 1" },
            text: { vi: "Tên đội, năm", en: "Team name, year" },
            result: { vi: "Hạng --", en: "Rank --" },
            sample: true,
        },
        {
            title: { vi: "Giải CTF 2", en: "CTF event 2" },
            text: { vi: "Tên đội, năm", en: "Team name, year" },
            result: { vi: "Hạng --", en: "Rank --" },
            sample: true,
        },
        {
            title: { vi: "Bài CTF tâm đắc", en: "Favorite CTF challenge" },
            text: { vi: "Thể loại, link write-up", en: "Category, write-up link" },
            result: { vi: "-- điểm", en: "-- pts" },
            sample: true,
        },
    ],

    skills: [
        {
            group: "AI",
            items: ["Python", "Machine learning", "Deep learning", "LLM"],
            sample: true,
        },
        {
            group: "Security",
            items: ["Web security", "Reverse engineering", "CTF", "Network"],
            sample: true,
        },
        { group: { vi: "Công cụ", en: "Tools" }, items: ["Linux", "Git", "Docker"], sample: true },
    ],

    // icon: 'game' | 'music' | 'book' | 'flag'
    interests: [
        {
            icon: "flag",
            title: "CTF",
            text: { vi: "Giải đố bảo mật cuối tuần.", en: "Security puzzles on weekends." },
            sample: true,
        },
        {
            icon: "game",
            title: "Game",
            text: { vi: "Tựa game bạn thích nhất.", en: "Your favorite game." },
            sample: true,
        },
        {
            icon: "music",
            title: { vi: "Âm nhạc", en: "Music" },
            text: { vi: "Thể loại bạn hay nghe.", en: "The genre you listen to most." },
            sample: true,
        },
        {
            icon: "book",
            title: { vi: "Đọc sách", en: "Reading" },
            text: { vi: "Cuốn sách bạn muốn giới thiệu.", en: "A book you would recommend." },
            sample: true,
        },
    ],

    contact: {
        email: "pddat2602@gmail.com",
        // Điền link đầy đủ vào url. Để trống thì bản đăng lên mạng sẽ ẩn icon đó.
        socials: [
            {
                network: "facebook",
                url: "https://www.facebook.com/datpahm2602/",
            }, // https://facebook.com/ten-cua-ban
            {
                network: "x",
                url: "https://x.com/Segfaultk1d",
            }, // https://x.com/ten-cua-ban
            {
                network: "telegram",
                url: "https://t.me/datpahm2602",
            }, // https://t.me/ten-cua-ban
            {
                network: "instagram",
                url: "https://www.instagram.com/datpahm2503/",
            }, // https://instagram.com/ten-cua-ban
            {
                network: "threads",
                url: "https://www.threads.com/@datpahm2602",
            }, // https://www.threads.com/@ten-cua-ban
            {
                network: "github",
                url: "https://github.com/Segfaultk1d",
            },
        ],
    },
};
