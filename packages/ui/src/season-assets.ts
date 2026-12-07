import womensDayBrand from './assets/womens-day/rose-pin.svg?url';
import womensDayGarland from './assets/womens-day/ribbon-garland.svg?url';
import womensDayBranch from './assets/womens-day/tulip-sprig.svg?url';
import graduationBrand from './assets/graduation/grad-cap.svg?url';
import graduationGarland from './assets/graduation/phuong-garland.svg?url';
import graduationBranch from './assets/graduation/phuong-sprig.svg?url';
import summerBrand from './assets/summer/sunglasses.svg?url';
import summerGarland from './assets/summer/bunting.svg?url';
import summerBranch from './assets/summer/kite.svg?url';
import examBrand from './assets/exam/headband.svg?url';
import examGarland from './assets/exam/note-garland.svg?url';
import examBranch from './assets/exam/pencil.svg?url';
import backToSchoolBrand from './assets/back-to-school/balloons.svg?url';
import backToSchoolGarland from './assets/back-to-school/balloon-garland.svg?url';
import backToSchoolBranch from './assets/back-to-school/scarf-pencil.svg?url';
import teachersDayBrand from './assets/teachers-day/red-pen-flower.svg?url';
import teachersDayGarland from './assets/teachers-day/card-garland.svg?url';
import teachersDayBranch from './assets/teachers-day/carnation-stem.svg?url';
import vietnamBrand from './assets/vietnam/mini-flag.svg?url';
import vietnamGarland from './assets/vietnam/flag-bunting.svg?url';
import vietnamBranch from './assets/vietnam/lotus-stem.svg?url';

export type SeasonAssetTheme =
  | 'womens-day'
  | 'graduation'
  | 'summer'
  | 'exam'
  | 'back-to-school'
  | 'teachers-day'
  | 'vietnam';

/** Small shared pieces for the season presets (8/3, graduation, summer, exam, back to school, 20/11, Việt Nam): a brand accent (90×68), a header garland (400×60) and a horizontal sprig (200×90). */
export const seasonAssets: Record<SeasonAssetTheme, { brand: string; garland: string; branch: string }> = {
  'womens-day': { brand: womensDayBrand, garland: womensDayGarland, branch: womensDayBranch },
  graduation: { brand: graduationBrand, garland: graduationGarland, branch: graduationBranch },
  summer: { brand: summerBrand, garland: summerGarland, branch: summerBranch },
  exam: { brand: examBrand, garland: examGarland, branch: examBranch },
  'back-to-school': { brand: backToSchoolBrand, garland: backToSchoolGarland, branch: backToSchoolBranch },
  'teachers-day': { brand: teachersDayBrand, garland: teachersDayGarland, branch: teachersDayBranch },
  vietnam: { brand: vietnamBrand, garland: vietnamGarland, branch: vietnamBranch }
};
