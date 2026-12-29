export const loadFutureCivilization = () => import('./pages/GlobalVision/FutureCivilization.jsx');
export const loadGlobalMovement = () => import('./pages/GlobalVision/GlobalMovement.jsx');
export const loadHumanityPeace = () => import('./pages/GlobalVision/HumanityPeace.jsx');
export const loadEducationalProgrammes = () => import('./pages/LearningCentre/EducationalProgrammes.jsx');
export const loadLearningResources = () => import('./pages/LearningCentre/LearningResources.jsx');

const routeLoaders = {
  '/future-civilization': loadFutureCivilization,
  '/ta/future-civilization': loadFutureCivilization,
  '/global-vision/future-civilization': loadFutureCivilization,
  '/global-movement': loadGlobalMovement,
  '/ta/global-movement': loadGlobalMovement,
  '/global-vision/global-movement': loadGlobalMovement,
  '/humanity-global-peace': loadHumanityPeace,
  '/global-vision/humanity-global-peace': loadHumanityPeace,
  '/global-vision': loadHumanityPeace,
  '/learning-centre/educational-programmes': loadEducationalProgrammes,
  '/learning-centre': loadLearningResources,
  '/learning-centre/learning-resources': loadLearningResources,
  '/learning-centre-knowledge-library': loadLearningResources,
  '/ta/learning-centre-knowledge-library': loadLearningResources,
};

export function preloadRoute(path) {
  if (typeof path !== 'string') return;
  const pathname = path.split(/[?#]/, 1)[0].replace(/\/$/, '') || '/';
  routeLoaders[pathname]?.().catch(() => {});
}
