/*
 * TOÀN BỘ THÔNG TIN CÁ NHÂN NẰM Ở ĐÂY.
 * Sửa file này là trang web tự cập nhật; phần AI sau này cũng đọc từ đây.
 *
 * Mục nào có `sample: true` là dữ liệu mẫu và sẽ hiện nhãn "MẪU" trên trang.
 * Điền thông tin thật xong thì xoá dòng `sample: true`.
 * Mọi thứ trong file này đều công khai với người xem web, đừng ghi thông tin riêng tư.
 */
export type IconName = "game" | "music" | "book" | "flag";
export type ArtName = "web" | "ai" | "security";
type Sample = { sample?: boolean };
export type Entry = Sample & {
    time: string;
    title: string;
    place: string;
    text: string;
    tags?: string[];
    color?: string;
};
type ProjectBase = Sample & {
    title: string;
    sub: string; // một dòng ngắn dưới tên
    color: string;
    art: ArtName; // hình vẽ thay thế khi chưa có ảnh
    image?: string; // ảnh chụp màn hình, ví dụ '/projects/ten-anh.webp' (đặt trong public/projects)
    link: string;
};
export type NowProject = ProjectBase & {
    badge?: string; // ví dụ 'LIVE'
    text: string;
    tags: string[];
    mobileImage?: string; // ảnh dọc, hiện trong khung điện thoại
};
export type Score = Sample & {
    title: string;
    text: string;
    result: string;
    link?: string;
    badges?: string[]; // chỉ hiện ở mục đầu tiên (khung vàng)
};

export type SocialName =
    | "facebook"
    | "x"
    | "telegram"
    | "instagram"
    | "threads"
    | "github";
export type Social = { network: SocialName; url: string };

export type Profile = {
    name: { first: string; last: string };
    role: string;
    tagline: string;
    avatar: string;
    about: string[];
    facts: (Sample & { label: string; value: string })[];
    work: Entry[];
    education: Entry[];
    nowProjects: NowProject[];
    doneProjects: ProjectBase[];
    scores: Score[];
    skills: (Sample & { group: string; items: string[] })[];
    interests: (Sample & { icon: IconName; title: string; text: string })[];
    contact: { email: string; socials: Social[] };
};

export const profile: Profile = {
    name: { first: "Phạm Đức", last: "Đạt" },
    role: "AI & Security",
    tagline: "Train the model. Break the system.", // chỉ dùng chữ không dấu (font pixel không có dấu)
    avatar: "", // ví dụ '/avatar.jpg' (file đặt trong thư mục public); để trống thì hiện hình neon

    about: [
        "Xin chào, mình là **Phạm Đức Đạt**. Mình theo đuổi công nghệ với hai hướng chính: **trí tuệ nhân tạo** và **bảo mật**.",
        "Mình thích tìm hiểu một hệ thống hoạt động ra sao, rồi tìm xem nó có thể hỏng ở đâu.",
    ],

    facts: [
        { label: "Định hướng", value: "AI, Security" },
        {
            label: "Học vấn",
            value: "University of Information Technology (Next year)",
            sample: false,
        },
        { label: "Nơi ở", value: "Thành phố Hồ Chí Minh", sample: false },
    ],

    // Mới nhất đặt trước. Có thể thêm tags: [...] và color: '#...' cho từng mục
    work: [
        {
            time: "4/2026 - nay",
            title: "AI Engineer",
            place: "Collaboration Better The World (CBTW)",
            text: "Mô tả ngắn việc bạn làm và kết quả nổi bật nhất.",
            sample: true,
        },
        {
            time: "6/2025 - 9/2025",
            title: "Intern",
            place: "Nab Innovation Center Vietnam (NAB)",
            text: "Bạn đã học được gì, đã đóng góp gì cho nhóm.",
            sample: true,
        },
    ],

    education: [
        {
            time: "2023 - 2026",
            title: "Công nghệ thông tin",
            place: "Passerelles Numériques Vietnam",
            text: "Chứng chỉ về AI hoặc bảo mật mà bạn có.",
            sample: false,
        },
        {
            time: "2018 - 2021",
            title: "Kĩ thuật điện tử - viễn thông",
            place: "Đại học bách khoa Đà Nẵng",
            text: "Chuyên ngành, GPA, đồ án hoặc giải thưởng.",
            sample: false,
        },
    ],

    // Dự án đang làm: mỗi dự án là một SLOT. art: 'web' | 'ai' | 'security'
    nowProjects: [
        {
            title: "Portfolio",
            sub: "Trang web này",
            badge: "ĐANG LÀM",
            color: "#20C20E",
            art: "web",
            image: "/projects/portfolio.webp",
            mobileImage: "/projects/portfolio-mobile.webp",
            text: "Chính là trang web này. Lưới nền là mô phỏng lò xo vẽ trực tiếp bằng canvas.",
            tags: ["Next.js", "React", "TypeScript"],
            link: "https://github.com/Segfaultk1d/datphamduc",
        },
        {
            title: "Dự án AI",
            sub: "Mô tả một dòng",
            color: "#3DE8FF",
            art: "ai",
            text: "Bài toán là gì, bạn dùng mô hình nào, kết quả ra sao.",
            tags: ["Công nghệ 1", "Công nghệ 2"],
            link: "",
            sample: true,
        },
        {
            title: "Dự án bảo mật",
            sub: "Mô tả một dòng",
            color: "#FF3D5A",
            art: "security",
            text: "Công cụ, bài viết CTF hoặc nghiên cứu lỗ hổng của bạn.",
            tags: ["Công nghệ 1", "Công nghệ 2"],
            link: "",
            sample: true,
        },
    ],

    // Dự án đã làm: mỗi dự án là một LV. Ảnh dài sẽ tự cuộn khi rê chuột vào.
    doneProjects: [
        {
            title: "Dự án 1",
            sub: "Vai trò, năm",
            color: "#20C20E",
            art: "ai",
            link: "",
            sample: true,
        },
        {
            title: "Dự án 2",
            sub: "Vai trò, năm",
            color: "#3DE8FF",
            art: "web",
            link: "",
            sample: true,
        },
        {
            title: "Dự án 3",
            sub: "Vai trò, năm",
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
            text: "Số bài đã giải theo độ khó.",
            result: "New high score!",
            badges: ["Easy --", "Medium --", "Hard --"],
            sample: true,
        },
        {
            title: "Giải CTF 1",
            text: "Tên đội, năm",
            result: "Hạng --",
            sample: true,
        },
        {
            title: "Giải CTF 2",
            text: "Tên đội, năm",
            result: "Hạng --",
            sample: true,
        },
        {
            title: "Bài CTF tâm đắc",
            text: "Thể loại, link write-up",
            result: "-- điểm",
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
        { group: "Công cụ", items: ["Linux", "Git", "Docker"], sample: true },
    ],

    // icon: 'game' | 'music' | 'book' | 'flag'
    interests: [
        {
            icon: "flag",
            title: "CTF",
            text: "Giải đố bảo mật cuối tuần.",
            sample: true,
        },
        {
            icon: "game",
            title: "Game",
            text: "Tựa game bạn thích nhất.",
            sample: true,
        },
        {
            icon: "music",
            title: "Âm nhạc",
            text: "Thể loại bạn hay nghe.",
            sample: true,
        },
        {
            icon: "book",
            title: "Đọc sách",
            text: "Cuốn sách bạn muốn giới thiệu.",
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
