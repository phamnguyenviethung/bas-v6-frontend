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

export type SeasonAssetTheme = 'womens-day' | 'graduation' | 'summer' | 'exam';

/** Small shared pieces for the 8/3, graduation, summer and exam presets: a brand accent (90×68), a header garland (400×60) and a horizontal sprig (200×90). */
export const seasonAssets: Record<SeasonAssetTheme, { brand: string; garland: string; branch: string }> = {
  'womens-day': { brand: womensDayBrand, garland: womensDayGarland, branch: womensDayBranch },
  graduation: { brand: graduationBrand, garland: graduationGarland, branch: graduationBranch },
  summer: { brand: summerBrand, garland: summerGarland, branch: summerBranch },
  exam: { brand: examBrand, garland: examGarland, branch: examBranch }
};
