/**
 * Trạng thái thống nhất của website (zustand + localStorage).
 * Chỉ lưu dữ liệu trải nghiệm KHÔNG nhạy cảm: giỏ hàng, mascot, hộ chiếu, thiết kế Studio, cài đặt.
 * Thông tin người nhận trong checkout KHÔNG được lưu ở đây (chỉ nằm trong state tạm của trang checkout).
 */
import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';

export type MascotId = 'loc' | 'coc';
export type StampId = 'lang-nghe' | 'nghe-nhan' | 'trien-lam' | 'custom' | 'ba-nam' | 'mua-diy';
export const STAMP_IDS: StampId[] = ['lang-nghe', 'nghe-nhan', 'trien-lam', 'custom', 'ba-nam', 'mua-diy'];
export const WALL_IDS = ['goc-01', 'goc-02', 'goc-03', 'goc-04', 'goc-05', 'goc-06'];
export const YEARS = [2027, 2028, 2029];

export interface CartItem { key: string; productId: string; size: string; qty: number; }
export interface OrderLine { productId: string; size: string; qty: number; unitPrice: number; }
export interface DemoOrder { code: string; lines: OrderLine[]; total: number; payment: string; createdAt: number; }

/* ---------------- Hiệu ứng (không lưu) ---------------- */
export type CompletionActivity = 'stories' | 'journey' | 'exhibition' | 'studio' | 'street' | 'shop';
export type FxEvent =
  | { id: number; type: 'stamp'; stamp: StampId }
  | { id: number; type: 'complete'; activity: CompletionActivity; stamp?: StampId }
  | { id: number; type: 'year'; year: number }
  | { id: number; type: 'badge'; name: string };
interface FxState {
  queue: FxEvent[];
  push: (e: Omit<FxEvent, 'id'> & Record<string, unknown>) => void;
  pushComplete: (activity: CompletionActivity, stamp?: StampId) => void;
  shift: () => void;
}
let fxId = 1;
const STAMP_ACTIVITY: Record<StampId, CompletionActivity> = {
  'lang-nghe': 'stories',
  'nghe-nhan': 'stories',
  'ba-nam': 'journey',
  'trien-lam': 'exhibition',
  custom: 'studio',
  'mua-diy': 'shop',
};
export const useFx = create<FxState>((set) => ({
  queue: [],
  push: (e) => set((s) => ({ queue: [...s.queue, { ...(e as FxEvent), id: fxId++ }] })),
  pushComplete: (activity, stamp) =>
    set((s) => ({
      queue: s.queue.some((q) => q.type === 'complete' && q.activity === activity)
        ? s.queue
        : [...s.queue, { id: fxId++, type: 'complete', activity, stamp }],
    })),
  shift: () => set((s) => ({ queue: s.queue.slice(1) })),
}));

/* ---------------- Trạng thái chính (lưu localStorage) ---------------- */
interface AppState {
  soundOn: boolean;
  guideOn: boolean;
  reduceMotion: boolean;
  mascot: MascotId | null;
  stamps: Partial<Record<StampId, number>>;
  yearStamps: number[];
  wallsVisited: string[];
  storiesRead: number[];
  badges: string[];
  cart: CartItem[];
  lastOrder: DemoOrder | null;
  studioDesign: unknown | null;
  studioTutorialSeen: boolean;
  welcomed: boolean;

  toggleSound: () => void;
  setGuide: (v: boolean) => void;
  setReduceMotion: (v: boolean) => void;
  chooseMascot: (m: MascotId) => void;
  award: (s: StampId) => void;
  awardYear: (y: number) => void;
  visitWall: (id: string) => void;
  markStoryRead: (n: number) => void;
  addBadge: (b: string) => void;
  addToCart: (productId: string, size: string, qty: number) => void;
  setQty: (key: string, qty: number) => void;
  removeItem: (key: string) => void;
  clearCart: () => void;
  placeOrder: (o: DemoOrder) => void;
  saveStudio: (d: unknown) => void;
  setStudioTutorialSeen: () => void;
  setWelcomed: () => void;
  resetJourney: () => void;
}

export const useApp = create<AppState>()(
  persist(
    (set, get) => ({
      soundOn: true,
      guideOn: true,
      reduceMotion: false,
      mascot: null,
      stamps: {},
      yearStamps: [],
      wallsVisited: [],
      storiesRead: [],
      badges: [],
      cart: [],
      lastOrder: null,
      studioDesign: null,
      studioTutorialSeen: false,
      welcomed: false,

      toggleSound: () => set((s) => ({ soundOn: !s.soundOn })),
      setGuide: (v) => set({ guideOn: v }),
      setReduceMotion: (v) => set({ reduceMotion: v }),
      chooseMascot: (m) => set({ mascot: m }),
      award: (st) => {
        if (get().stamps[st]) return;
        set((s) => ({ stamps: { ...s.stamps, [st]: Date.now() } }));
        useFx.getState().pushComplete(STAMP_ACTIVITY[st], st);
      },
      awardYear: (y) => {
        if (get().yearStamps.includes(y)) return;
        const next = [...get().yearStamps, y].sort();
        set({ yearStamps: next });
        if (YEARS.every((yy) => next.includes(yy))) {
          get().award('ba-nam');
        } else {
          useFx.getState().push({ type: 'year', year: y });
        }
      },
      visitWall: (id) => {
        if (get().wallsVisited.includes(id)) return;
        const next = [...get().wallsVisited, id];
        set({ wallsVisited: next });
        if (WALL_IDS.every((w) => next.includes(w))) get().award('trien-lam');
      },
      markStoryRead: (n) => {
        if (!get().storiesRead.includes(n)) set((s) => ({ storiesRead: [...s.storiesRead, n] }));
      },
      addBadge: (b) => {
        if (get().badges.includes(b)) return;
        set((s) => ({ badges: [...s.badges, b] }));
        useFx.getState().push({ type: 'badge', name: b });
      },
      addToCart: (productId, size, qty) => set((s) => {
        const key = `${productId}__${size}`;
        const ex = s.cart.find((c) => c.key === key);
        if (ex) return { cart: s.cart.map((c) => (c.key === key ? { ...c, qty: Math.min(99, c.qty + qty) } : c)) };
        return { cart: [...s.cart, { key, productId, size, qty: Math.min(99, qty) }] };
      }),
      setQty: (key, qty) => set((s) => ({ cart: qty <= 0 ? s.cart.filter((c) => c.key !== key) : s.cart.map((c) => (c.key === key ? { ...c, qty: Math.min(99, qty) } : c)) })),
      removeItem: (key) => set((s) => ({ cart: s.cart.filter((c) => c.key !== key) })),
      clearCart: () => set({ cart: [] }),
      placeOrder: (o) => { set({ lastOrder: o, cart: [] }); get().award('mua-diy'); },
      saveStudio: (d) => set({ studioDesign: d }),
      setStudioTutorialSeen: () => set({ studioTutorialSeen: true }),
      setWelcomed: () => set({ welcomed: true }),
      resetJourney: () => set({ stamps: {}, yearStamps: [], wallsVisited: [], storiesRead: [], badges: [] }),
    }),
    {
      name: 'moc-giai-ky-v1',
      storage: createJSONStorage(() => localStorage),
      version: 1,
    },
  ),
);

export const cartCount = (cart: CartItem[]) => cart.reduce((n, c) => n + c.qty, 0);
export const stampCount = (stamps: Partial<Record<StampId, number>>) => STAMP_IDS.filter((s) => stamps[s]).length;
