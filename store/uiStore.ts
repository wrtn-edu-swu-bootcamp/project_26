/**
 * UI 상태 관리 (Zustand)
 */

import { create } from 'zustand';

// 토스트 타입
export type ToastType = 'success' | 'error' | 'warning' | 'info';

export interface Toast {
  id: string;
  type: ToastType;
  message: string;
  duration?: number;
}

// 모달 타입
export type ModalType = 
  | 'bulk-paste'      // 일괄 입력 모달
  | 'help-guide'      // 도움말 가이드
  | 'share'           // 공유 모달
  | 'video-detail'    // 영상 상세
  | null;

interface UIState {
  // 토스트
  toasts: Toast[];
  addToast: (toast: Omit<Toast, 'id'>) => void;
  removeToast: (id: string) => void;
  clearToasts: () => void;

  // 모달
  activeModal: ModalType;
  modalData: unknown;
  openModal: (type: ModalType, data?: unknown) => void;
  closeModal: () => void;

  // 로딩 상태
  isGlobalLoading: boolean;
  loadingMessage: string;
  setGlobalLoading: (isLoading: boolean, message?: string) => void;

  // 사이드바 (모바일)
  isSidebarOpen: boolean;
  toggleSidebar: () => void;
  closeSidebar: () => void;
}

// 유니크 ID 생성
const generateId = () => Math.random().toString(36).substring(2, 9);

export const useUIStore = create<UIState>((set, get) => ({
  // 토스트 상태 및 액션
  toasts: [],
  
  addToast: (toast) => {
    const id = generateId();
    const newToast: Toast = {
      id,
      duration: 3000,
      ...toast,
    };
    
    set((state) => ({
      toasts: [...state.toasts, newToast],
    }));

    // 자동 제거
    if (newToast.duration && newToast.duration > 0) {
      setTimeout(() => {
        get().removeToast(id);
      }, newToast.duration);
    }
  },

  removeToast: (id) => {
    set((state) => ({
      toasts: state.toasts.filter((t) => t.id !== id),
    }));
  },

  clearToasts: () => {
    set({ toasts: [] });
  },

  // 모달 상태 및 액션
  activeModal: null,
  modalData: null,

  openModal: (type, data = null) => {
    set({ activeModal: type, modalData: data });
  },

  closeModal: () => {
    set({ activeModal: null, modalData: null });
  },

  // 글로벌 로딩 상태
  isGlobalLoading: false,
  loadingMessage: '',

  setGlobalLoading: (isLoading, message = '') => {
    set({ isGlobalLoading: isLoading, loadingMessage: message });
  },

  // 사이드바 상태
  isSidebarOpen: false,

  toggleSidebar: () => {
    set((state) => ({ isSidebarOpen: !state.isSidebarOpen }));
  },

  closeSidebar: () => {
    set({ isSidebarOpen: false });
  },
}));

// 편의 훅
export const useToasts = () => useUIStore((state) => state.toasts);
export const useActiveModal = () => useUIStore((state) => state.activeModal);
export const useModalData = () => useUIStore((state) => state.modalData);
export const useGlobalLoading = () => useUIStore((state) => ({
  isLoading: state.isGlobalLoading,
  message: state.loadingMessage,
}));

// 토스트 헬퍼 함수
export const toast = {
  success: (message: string) => useUIStore.getState().addToast({ type: 'success', message }),
  error: (message: string) => useUIStore.getState().addToast({ type: 'error', message }),
  warning: (message: string) => useUIStore.getState().addToast({ type: 'warning', message }),
  info: (message: string) => useUIStore.getState().addToast({ type: 'info', message }),
};
