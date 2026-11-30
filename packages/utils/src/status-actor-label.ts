export function statusActorLabel(actor?: { kind: 'staff' | 'system' | 'unknown'; nickname: string | null }): string {
  if (actor?.kind === 'staff') return actor.nickname || 'Nhân viên';
  return actor?.kind === 'system' ? 'Hệ thống' : 'Không rõ';
}
