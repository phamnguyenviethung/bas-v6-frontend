import redFlag from './assets/reactions/red-flag.svg?url';
import greenFlag from './assets/reactions/green-flag.svg?url';
import yellowFlag from './assets/reactions/yellow-flag.svg?url';
import love from './assets/reactions/love.svg?url';
import angry from './assets/reactions/angry.svg?url';
import type { ReactionCode } from './reactions';

export const reactionIcons: Record<ReactionCode, string> = {
  red_flag: redFlag,
  green_flag: greenFlag,
  yellow_flag: yellowFlag,
  love,
  angry
};
