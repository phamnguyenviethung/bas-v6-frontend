import like from './assets/reactions/like.svg?url';
import love from './assets/reactions/love.svg?url';
import haha from './assets/reactions/haha.svg?url';
import wow from './assets/reactions/wow.svg?url';
import sad from './assets/reactions/sad.svg?url';
import angry from './assets/reactions/angry.svg?url';
import type { ReactionCode } from './reactions';

export const reactionIcons: Record<ReactionCode, string> = { like, love, haha, wow, sad, angry };
