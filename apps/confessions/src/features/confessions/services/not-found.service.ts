import type { NotFoundExcuse } from '../types';

export const NOT_FOUND_EXCUSES: readonly NotFoundExcuse[] = [
  {
    id: 'deleted-draft',
    code: '404-NHAP',
    statusLabel: 'Đã xoá nháp',
    badgeVariant: 'secondary',
    message:
      'Tác giả trang này đã ngồi gõ suốt 45 phút lúc 1 giờ sáng, đọc lại 3 lần thấy hơi sến nên bấm Ctrl+A xoá sạch không còn dấu vết.'
  },
  {
    id: 'wrong-hallway',
    code: '404-LAC',
    statusLabel: 'Đi lạc hành lang',
    badgeVariant: 'info',
    message:
      'Có vẻ bạn vừa rẽ nhầm cầu thang. Góc này không có confession nào đâu, chỉ có một bức tường và chút ngại ngùng nhẹ.'
  },
  {
    id: 'cat-keyboard',
    code: '404-MEO',
    statusLabel: 'Bị mèo đè phím',
    badgeVariant: 'warning',
    message:
      '99% là bạn gõ nhầm đường link, 1% còn lại là con mèo vừa đi ngang qua bàn phím và tự ý nhấn Enter.'
  },
  {
    id: 'under-100-chars',
    code: '404-NGAN',
    statusLabel: 'Chưa đủ 100 ký tự',
    badgeVariant: 'violet',
    message:
      'Trang này bị giữ lại ngoài cổng vì viết chưa tới 100 ký tự, lại còn định đòi xem danh tính người gửi.'
  },
  {
    id: 'canteen-break',
    code: '404-TRON',
    statusLabel: 'Đang trốn ra chơi',
    badgeVariant: 'warning',
    message:
      'Trang bạn tìm vừa xin ra ngoài từ đầu tiết 2 tới giờ vẫn chưa thấy quay lại. Nghi là đang đứng xếp hàng ở căn tin.'
  },
  {
    id: 'extreme-incognito',
    code: '404-AN',
    statusLabel: 'Tàng hình tuyệt đối',
    badgeVariant: 'info',
    message:
      'Chế độ ẩn danh hoạt động hơi quá tay: giấu kỹ tới mức chính cái trang cũng không tự tìm thấy mình trên bản đồ.'
  },
  {
    id: 'wifi-drop',
    code: '404-MANG',
    statusLabel: 'Rớt mạng phút 89',
    badgeVariant: 'secondary',
    message:
      'Đường dẫn này từng rất có tiềm năng tồn tại, nhưng đúng lúc bấm lưu thì Wi-Fi tụt xuống còn đúng một vạch.'
  },
  {
    id: 'no-backdoor',
    code: '404-KIN',
    statusLabel: 'Không có cửa hậu',
    badgeVariant: 'violet',
    message:
      'Nếu bạn đang đi tìm trang xem ai là người viết confession cho mình… chia buồn là trang đó chưa từng tồn tại đâu nha.'
  }
];

const CONTEXTUAL_EXCUSES: ReadonlyArray<{ match: RegExp; excuse: NotFoundExcuse }> = [
  {
    match: /^\/(?:404|not-found)(?:\/|$)/,
    excuse: {
      id: 'meta-404',
      code: '404-TEST',
      statusLabel: 'Chơi hệ tự kiểm tra',
      badgeVariant: 'violet',
      message:
        'Tự gõ thẳng đường dẫn này để kiểm tra xem tụi mình có làm trang 404 tử tế không đúng không? Nè, chấm 10 điểm hài hước chưa?'
    }
  },
  {
    match: /^\/(?:admin|dashboard|staff|mod|login|signin|quantri|duyet)(?:\/|$)/,
    excuse: {
      id: 'sneaky-admin',
      code: '404-GATE',
      statusLabel: 'Đứng ngoài cổng',
      badgeVariant: 'warning',
      message:
        'Tính ghé hậu trường xem ai là chủ nhân confession hả? Tiếc quá, ở đây giữ bí mật hơi bị kỹ, cửa này không mở đâu.'
    }
  },
  {
    match: /^\/(?:crush|ny|nguoi-yeu|to-tinh|love|tim-nguoi)(?:\/|$)/,
    excuse: {
      id: 'crush-missing',
      code: '404-LOVE',
      statusLabel: 'Chờ tín hiệu',
      badgeVariant: 'info',
      message:
        'Biết là đang hóng tin crush lắm, nhưng trang riêng kiểu này tụi mình cũng bó tay. Về trang chủ viết confession bày tỏ đi nè.'
    }
  },
  {
    match: /^\/(?:\.env|\.git|wp-admin|wp-login|phpmyadmin|config)(?:\/|\.|$)/,
    excuse: {
      id: 'hacker-lost',
      code: '404-SCAN',
      statusLabel: 'Nhầm hệ mặt trời',
      badgeVariant: 'warning',
      message:
        'Ê bạn hacker mũ trắng ơi, ở đây không có mật khẩu hay tệp bí mật nào đâu, chỉ có tâm sự tuổi học trò thôi. Quay xe nhé!'
    }
  }
];

const MAX_DISPLAY_PATH = 48;

export function formatMissingPath(pathname: string): string {
  const cleaned = pathname.replace(/[\u0000-\u001f\u007f]/g, '').trim();
  const normalized = cleaned.startsWith('/') ? cleaned : `/${cleaned}`;
  if (normalized.length <= MAX_DISPLAY_PATH) return normalized;
  return `${normalized.slice(0, MAX_DISPLAY_PATH - 1)}…`;
}

export function resolveInitialNotFoundExcuse(pathname: string): NotFoundExcuse {
  const normalized = pathname.trim().toLowerCase();
  const matched = CONTEXTUAL_EXCUSES.find((entry) => entry.match.test(normalized));
  return matched ? matched.excuse : NOT_FOUND_EXCUSES[0]!;
}

export function nextNotFoundExcuse(currentId: string): NotFoundExcuse {
  const currentIndex = NOT_FOUND_EXCUSES.findIndex((item) => item.id === currentId);
  if (currentIndex === -1) return NOT_FOUND_EXCUSES[0]!;
  return NOT_FOUND_EXCUSES[(currentIndex + 1) % NOT_FOUND_EXCUSES.length]!;
}

export function notFoundCounterNote(clickCount: number): string {
  if (clickCount <= 0) return 'Chưa ưng lý do này? Đổi thử câu khác xem.';
  if (clickCount <= 2) return 'Vẫn chưa thuyết phục hả? Thử thêm cái nữa nè.';
  if (clickCount <= 5) return 'Bấm hơi nhiều rồi đó, trang vẫn không tự mọc ra đâu nha.';
  if (clickCount <= 8) return 'Nể sự kiên trì thật sự. Nhưng nút về trang chủ ngay bên dưới kìa.';
  return 'Hết văn để bịa rồi bạn ơi, quay về viết confession thật đi!';
}

export function notFoundPokeReaction(pokeCount: number): string {
  if (pokeCount <= 0) return '';
  if (pokeCount === 1) return 'Ú òa! Không có gì giấu trong phong bì đâu.';
  if (pokeCount === 2) return 'Ấn nữa cũng không ra trang cũ đâu nè.';
  if (pokeCount === 3) return 'Chọc hoài chiếc phong bì chóng mặt rồi đó!';
  return 'Thôi tha cho chiếc phong bì, về trang chủ nha.';
}
