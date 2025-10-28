import { create } from 'zustand';

export const useStageStore = create((set) => ({
  stage: null,
  setStage: (stage) => set(() => ({ stage: stage })),
  car: null,
  setCar: (car) => set(() => ({ car: car })),
  group: null,
  setGroup: (group) => set(() => ({ group: group })),
}));
