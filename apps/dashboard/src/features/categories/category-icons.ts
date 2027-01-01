import {
  IconAlertTriangle,
  IconAward,
  IconBackpack,
  IconBallFootball,
  IconBell,
  IconBolt,
  IconBookmark,
  IconBook,
  IconBulb,
  IconCalendar,
  IconCamera,
  IconCertificate,
  IconChalkboard,
  IconClock,
  IconCoffee,
  IconCompass,
  IconConfetti,
  IconDeviceGamepad2,
  IconEyeOff,
  IconFlag,
  IconFlame,
  IconFriends,
  IconGift,
  IconHash,
  IconHeart,
  IconHeartHandshake,
  IconHelp,
  IconInfoCircle,
  IconLock,
  IconMapPin,
  IconMessageCircle,
  IconMessages,
  IconMicrophone,
  IconMoodSad,
  IconMoodSmile,
  IconMoodWink,
  IconMusic,
  IconNotebook,
  IconPalette,
  IconPencil,
  IconPhoto,
  IconPlanet,
  IconSchool,
  IconSearch,
  IconShield,
  IconSparkles,
  IconSpeakerphone,
  IconStar,
  IconTag,
  IconTags,
  IconThumbUp,
  IconTrophy,
  IconUsers
} from '@tabler/icons-react';

export type CategoryIconComponent = typeof IconTag;

export type CategoryIconGroupId = 'emotion' | 'study' | 'life' | 'info' | 'label';

export interface CategoryIconEntry {
  key: string;
  label: string;
  group: CategoryIconGroupId;
  keywords: string;
  icon: CategoryIconComponent;
}

export const CATEGORY_ICON_GROUPS: readonly { id: CategoryIconGroupId; label: string }[] = [
  { id: 'emotion', label: 'Cảm xúc & Tình cảm' },
  { id: 'study', label: 'Học tập & Trường lớp' },
  { id: 'life', label: 'Đời sống & Hoạt động' },
  { id: 'info', label: 'Hỏi đáp & Thông tin' },
  { id: 'label', label: 'Nhãn & Lưu ý' }
] as const;

export const CATEGORY_ICONS: readonly CategoryIconEntry[] = [
  { key: 'heart', label: 'Trái tim', group: 'emotion', keywords: 'tinh cam crush yeu thuong', icon: IconHeart },
  {
    key: 'heart-handshake',
    label: 'Gắn kết',
    group: 'emotion',
    keywords: 'dong cam chia se ban be',
    icon: IconHeartHandshake
  },
  { key: 'mood-smile', label: 'Vui vẻ', group: 'emotion', keywords: 'cuoi hanh phuc hai huoc', icon: IconMoodSmile },
  { key: 'mood-wink', label: 'Tinh nghịch', group: 'emotion', keywords: 'nhay mat troll hai', icon: IconMoodWink },
  { key: 'mood-sad', label: 'Tâm sự', group: 'emotion', keywords: 'buon khoc ap luc tam trang', icon: IconMoodSad },
  { key: 'flame', label: 'Nổi bật', group: 'emotion', keywords: 'hot drama nhiet huyet', icon: IconFlame },
  { key: 'sparkles', label: 'Lấp lánh', group: 'emotion', keywords: 'khen ngoi cam on dac biet', icon: IconSparkles },
  { key: 'star', label: 'Ngôi sao', group: 'emotion', keywords: 'than tuong danh gia noi bat', icon: IconStar },
  { key: 'confetti', label: 'Sự kiện', group: 'emotion', keywords: 'chuc mung le hoi ki niem', icon: IconConfetti },
  { key: 'thumb-up', label: 'Ủng hộ', group: 'emotion', keywords: 'like dong tinh khen', icon: IconThumbUp },

  { key: 'school', label: 'Trường học', group: 'study', keywords: 'truong lop giao vien bas', icon: IconSchool },
  { key: 'book', label: 'Sách vở', group: 'study', keywords: 'hoc tap mon hoc tai lieu', icon: IconBook },
  { key: 'notebook', label: 'Ghi chú', group: 'study', keywords: 'so tay on thi bai tap', icon: IconNotebook },
  { key: 'pencil', label: 'Bút viết', group: 'study', keywords: 'viet bai thi cu kiem tra', icon: IconPencil },
  { key: 'bulb', label: 'Ý tưởng', group: 'study', keywords: 'sang tao gop y kinh nghiem', icon: IconBulb },
  { key: 'trophy', label: 'Thành tích', group: 'study', keywords: 'giai thuong cuoc thi vinh danh', icon: IconTrophy },
  { key: 'award', label: 'Danh hiệu', group: 'study', keywords: 'huy chuong khen thuong', icon: IconAward },
  { key: 'certificate', label: 'Chứng nhận', group: 'study', keywords: 'bang khen tot nghiep', icon: IconCertificate },
  { key: 'backpack', label: 'Học sinh', group: 'study', keywords: 'balo cap sach tuu truong', icon: IconBackpack },
  { key: 'chalkboard', label: 'Lớp học', group: 'study', keywords: 'bang giang day thay co', icon: IconChalkboard },

  { key: 'users', label: 'Tập thể', group: 'life', keywords: 'nhom clb lop ban be', icon: IconUsers },
  { key: 'friends', label: 'Bạn bè', group: 'life', keywords: 'tinh ban dong doi', icon: IconFriends },
  { key: 'message-circle', label: 'Nhắn gửi', group: 'life', keywords: 'chat tro chuyen hoi', icon: IconMessageCircle },
  { key: 'messages', label: 'Thảo luận', group: 'life', keywords: 'binh luan ban luan', icon: IconMessages },
  { key: 'coffee', label: 'Đời sống', group: 'life', keywords: 'thu gian cafe hang ngay', icon: IconCoffee },
  { key: 'music', label: 'Âm nhạc', group: 'life', keywords: 'bai hat van nghe concert', icon: IconMusic },
  { key: 'ball-football', label: 'Thể thao', group: 'life', keywords: 'bong da van dong hoi thao', icon: IconBallFootball },
  { key: 'camera', label: 'Khoảnh khắc', group: 'life', keywords: 'chup anh ky yeu', icon: IconCamera },
  { key: 'photo', label: 'Hình ảnh', group: 'life', keywords: 'anh meme ki niem', icon: IconPhoto },
  { key: 'palette', label: 'Nghệ thuật', group: 'life', keywords: 've thiet ke sang tac', icon: IconPalette },
  { key: 'microphone', label: 'Podcast', group: 'life', keywords: 'mc radio phat thanh', icon: IconMicrophone },
  { key: 'device-gamepad-2', label: 'Giải trí', group: 'life', keywords: 'game choi tro choi', icon: IconDeviceGamepad2 },

  { key: 'help', label: 'Hỏi đáp', group: 'info', keywords: 'thac mac cau hoi faq', icon: IconHelp },
  { key: 'search', label: 'Tìm kiếm', group: 'info', keywords: 'tim nguoi tim do that lac', icon: IconSearch },
  { key: 'map-pin', label: 'Địa điểm', group: 'info', keywords: 'vi tri phong hoc cang tin', icon: IconMapPin },
  { key: 'bell', label: 'Thông báo', group: 'info', keywords: 'tin tuc cap nhat nhac nho', icon: IconBell },
  { key: 'speakerphone', label: 'Loa phát', group: 'info', keywords: 'tuyen truyen keu goi', icon: IconSpeakerphone },
  { key: 'calendar', label: 'Lịch trình', group: 'info', keywords: 'ngay thang thoi khoa bieu', icon: IconCalendar },
  { key: 'clock', label: 'Thời gian', group: 'info', keywords: 'gio giac deadline', icon: IconClock },
  { key: 'compass', label: 'Định hướng', group: 'info', keywords: 'huong nghiep dai hoc chon nganh', icon: IconCompass },
  { key: 'gift', label: 'Quà tặng', group: 'info', keywords: 'sinh nhat bat ngo tri an', icon: IconGift },
  { key: 'planet', label: 'Vũ trụ', group: 'info', keywords: 'ngoai le linh tinh khac', icon: IconPlanet },

  { key: 'tag', label: 'Nhãn', group: 'label', keywords: 'mac dinh tag danh muc', icon: IconTag },
  { key: 'tags', label: 'Nhiều nhãn', group: 'label', keywords: 'phan loai chu de', icon: IconTags },
  { key: 'hash', label: 'Hashtag', group: 'label', keywords: 'tu khoa xu huong', icon: IconHash },
  { key: 'bookmark', label: 'Đánh dấu', group: 'label', keywords: 'luu y quan trong', icon: IconBookmark },
  { key: 'bolt', label: 'Khẩn cấp', group: 'label', keywords: 'nhanh gap luu y', icon: IconBolt },
  { key: 'alert-triangle', label: 'Cảnh báo', group: 'label', keywords: 'nhay cam chu y bao cao', icon: IconAlertTriangle },
  { key: 'shield', label: 'Bảo mật', group: 'label', keywords: 'an toan noi quy quy dinh', icon: IconShield },
  { key: 'flag', label: 'Gắn cờ', group: 'label', keywords: 'kiem duyet bao xau', icon: IconFlag },
  { key: 'eye-off', label: 'Ẩn danh', group: 'label', keywords: 'rieng tu bi mat', icon: IconEyeOff },
  { key: 'lock', label: 'Riêng tư', group: 'label', keywords: 'gioi han bao mat', icon: IconLock },
  { key: 'info-circle', label: 'Thông tin', group: 'label', keywords: 'chi tiet huong dan', icon: IconInfoCircle }
] as const;

const iconLookup = new Map<string, CategoryIconEntry>(CATEGORY_ICONS.map((entry) => [entry.key, entry]));

export function getCategoryIconEntry(key?: string | null): CategoryIconEntry | undefined {
  return key ? iconLookup.get(key) : undefined;
}

export function getCategoryIcon(key?: string | null): CategoryIconComponent {
  return (key ? iconLookup.get(key)?.icon : undefined) ?? IconTag;
}

function normalizeSearchText(value: string): string {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/Đ/g, 'd')
    .toLowerCase()
    .trim();
}

export function searchCategoryIcons(query: string): readonly CategoryIconEntry[] {
  const normalized = normalizeSearchText(query);
  if (!normalized) return CATEGORY_ICONS;
  return CATEGORY_ICONS.filter((entry) => {
    const haystack = `${entry.key} ${normalizeSearchText(entry.label)} ${entry.keywords}`;
    return haystack.includes(normalized);
  });
}
