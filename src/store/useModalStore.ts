import { create } from 'zustand';

type ModalType = 
  | 'startFree' 
  | 'consult' 
  | 'demo' 
  | 'docs' 
  | 'pipelineStudio' 
  | 'comingSoon' 
  | null;

interface ModalState {
  activeModal: ModalType;
  comingSoonMessage: string;
  openModal: (type: ModalType, message?: string) => void;
  closeModal: () => void;
}

export const useModalStore = create<ModalState>((set) => ({
  activeModal: null,
  comingSoonMessage: '',
  openModal: (type, message = '') => set({ activeModal: type, comingSoonMessage: message }),
  closeModal: () => set({ activeModal: null, comingSoonMessage: '' }),
}));
