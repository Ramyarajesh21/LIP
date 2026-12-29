const base = '/assets/images/Program/healthcare-professionals/';
const lifeStagesBase = `${base}Life-stages/`;

const photo = (file, label, width, height, position = 'center') => ({
  file,
  src: `${base}${encodeURIComponent(file)}`,
  label,
  width,
  height,
  aspectRatio: `${width} / ${height}`,
  position,
});

const lifeStagePhoto = (file, label, width, height, position) => ({
  ...photo(file, label, width, height, position),
  src: `${lifeStagesBase}${encodeURIComponent(file)}`,
});

// Keep every public image URL tied to an approved asset in this folder.
export const healthcareAssets = {
  hero: photo('Health hero.webp', 'Healthcare team in a professional clinical setting', 980, 671, 'center 42%'),
  healthyFamilies: photo('healthy people helath families.webp', 'Indian family together across generations', 728, 558, 'center 48%'),
  vision: photo('vision for healthcare.webp', 'Healthcare professional sharing guidance with a community', 1500, 999, 'center 45%'),
  prevention: photo('preventive health education.webp', 'Clinician presenting preventive health information', 1024, 722, 'center 48%'),
  nutrition: photo('nutrition and healthy living.webp', 'Balanced meal with a variety of fresh foods', 1600, 900),
  mental: photo('mental and emotional welbeing.webp', 'A supportive conversation about wellbeing', 1024, 683),
  beforeParenthood: lifeStagePhoto('before parenthood.webp', 'Young Indian couple preparing for parenthood with a healthcare professional', 510, 520, 'center 34%'),
  pregnancy: lifeStagePhoto('pregnancy-early-life.webp', 'Indian couple supporting maternal wellbeing during pregnancy', 1122, 1402, 'center 31%'),
  earlyLife: lifeStagePhoto('Early Childhood.webp', 'Indian toddler playing during early childhood', 640, 640, 'center 36%'),
  schoolAge: lifeStagePhoto('School Age.webp', 'Indian schoolchildren in school uniform', 600, 600, 'center 34%'),
  adolescence: lifeStagePhoto('Adolescence.webp', 'Indian teenagers outdoors', 1776, 1328, 'center 34%'),
  adultWellbeing: lifeStagePhoto('youth-adulthood.webp', 'Young Indian adults learning together outdoors', 2048, 1365, 'center 34%'),
  olderAdulthood: lifeStagePhoto('Older Adulthood.webp', 'Elderly Indian couple together outdoors', 1920, 1080, 'center 36%'),
  team: photo('role of healthcare professionals.webp', 'Healthcare professionals discussing care together', 602, 401),
  heritage: photo('tradional knowledge.jpg', 'Tamil heritage carved into historic stone architecture', 1536, 1024),
  science: photo('modern science.webp', 'Scientist working with laboratory equipment', 1013, 768),
  community: photo('healthcare awareness.webp', 'Healthcare educator leading a community learning session', 1600, 900),
  partners: photo('knowledge partnership.webp', 'Healthcare professionals sharing knowledge around a table', 1408, 768),
  research: photo('research and imporvement.webp', 'Researcher working in a healthcare laboratory', 1024, 1024),
  outcomes: photo('what we hope to encourage.webp', 'Family sharing time across generations', 1024, 1024),
  closing: photo('partnership.webp', 'Healthcare team and community members meeting together', 1920, 1080),
};
