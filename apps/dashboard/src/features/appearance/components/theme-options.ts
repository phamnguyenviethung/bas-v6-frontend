import {
  IconBalloon,
  IconChristmasTree,
  IconFlag,
  IconFlower,
  IconHeart,
  IconLeaf,
  IconPencil,
  IconSchool,
  IconSparkles,
  IconSun,
  IconBook,
  type Icon
} from '@tabler/icons-react';
import { THEME_IDS, themePresets, type ThemeId } from '@/shared/theme/types';

const themeIcons: Record<ThemeId, Icon> = {
  default: IconLeaf,
  xmas: IconChristmasTree,
  'new-year': IconSparkles,
  tet: IconFlower,
  'womens-day': IconHeart,
  graduation: IconSchool,
  summer: IconSun,
  exam: IconPencil,
  'back-to-school': IconBalloon,
  'teachers-day': IconBook,
  vietnam: IconFlag
};

export interface ThemeOption {
  id: ThemeId;
  name: string;
  ariaLabel: string;
  Icon: Icon;
}

export const themeOptions: ReadonlyArray<ThemeOption> = THEME_IDS.map((id) => ({
  id,
  name: themePresets[id].name,
  ariaLabel: `Theme ${themePresets[id].name}`,
  Icon: themeIcons[id]
}));

const groupOf: Record<ThemeId, 'base' | 'holiday' | 'school'> = {
  default: 'base',
  xmas: 'holiday',
  'new-year': 'holiday',
  tet: 'holiday',
  'womens-day': 'holiday',
  graduation: 'school',
  summer: 'school',
  exam: 'school',
  'back-to-school': 'school',
  'teachers-day': 'school',
  vietnam: 'holiday'
};
const groupLabels = { base: 'Cơ bản', holiday: 'Lễ hội', school: 'Năm học' } as const;

/** Presets grouped for the theme picker, in display order. */
export const themeGroups = (Object.keys(groupLabels) as Array<keyof typeof groupLabels>).map((key) => ({
  key,
  label: groupLabels[key],
  options: themeOptions.filter((option) => groupOf[option.id] === key)
}));
