/** Mascot hướng dẫn theo ngữ cảnh + dải lụa chuyển trang (trạng thái tạm, không lưu) */
import { create } from 'zustand';
import { useNavigate } from 'react-router-dom';
import { useCallback } from 'react';
import { useApp } from './store';
import { sfx } from '../lib/sound';

export type Speaker = 'loc' | 'coc' | 'both';
export interface GuideMessage {
  mascot: Speaker;
  text: string;
  /** CTA xác nhận: chuyển trang (kèm dải lụa) hoặc hành động tuỳ ý */
  confirm?: { label: string; to?: string; action?: () => void };
  skip?: { label: string; to?: string };
  autoHide?: number;
}
interface GuideState {
  msg: GuideMessage | null;
  stamp: number;
  greeted: Record<string, boolean>;
  silk: boolean;
  show: (m: GuideMessage) => void;
  hide: () => void;
  markGreeted: (path: string) => void;
  setSilk: (v: boolean) => void;
}
export const useGuide = create<GuideState>((set) => ({
  msg: null,
  stamp: 0,
  greeted: {},
  silk: false,
  show: (m) => set((s) => ({ msg: m, stamp: s.stamp + 1 })),
  hide: () => set({ msg: null }),
  markGreeted: (p) => set((s) => ({ greeted: { ...s.greeted, [p]: true } })),
  setSilk: (v) => set({ silk: v }),
}));

const reduced = () => useApp.getState().reduceMotion || window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Chuyển trang với dải lụa turquoise lướt qua màn hình */
export function useSilkNavigate() {
  const navigate = useNavigate();
  return useCallback((to: string) => {
    if (reduced()) { navigate(to); return; }
    const g = useGuide.getState();
    if (g.silk) return;
    g.setSilk(true);
    setTimeout(() => { navigate(to); window.scrollTo({ top: 0, behavior: 'auto' }); }, 480);
    setTimeout(() => useGuide.getState().setSilk(false), 1100);
  }, [navigate]);
}

/**
 * Điều hướng có mascot dẫn đường: mascot nhảy ra → bong bóng thoại → CTA xác nhận/bỏ qua → dải lụa → trang mới.
 * Nếu người dùng tắt lời thoại hướng dẫn, chỉ chạy dải lụa.
 */
export function useGuidedNav() {
  const silkGo = useSilkNavigate();
  const navigate = useNavigate();
  return useCallback((to: string, mascot: Speaker, text: string, confirmLabel = 'Đi thôi!') => {
    const { guideOn } = useApp.getState();
    if (!guideOn) { silkGo(to); return; }
    sfx.pop();
    useGuide.getState().show({
      mascot, text,
      confirm: { label: confirmLabel, action: () => { useGuide.getState().markGreeted(to); useGuide.getState().hide(); sfx.clack(); silkGo(to); } },
      skip: { label: 'Bỏ qua', to },
    });
    void navigate;
  }, [silkGo, navigate]);
}
