"use client";

import { create } from "zustand";
import { temporal } from "zundo";

export type ElementType = "text" | "image" | "icon" | "shape";

export interface SlideElement {
  id: string;
  type: ElementType;
  x: number;
  y: number;
  width: number;
  height: number;
  rotation: number;
  opacity: number;
  locked: boolean;
  zIndex: number;
  content?: string;
  src?: string;
  fontSize?: number;
  fontWeight?: string;
  fontFamily?: string;
  color?: string;
  textAlign?: string;
  fill?: string;
  borderRadius?: number;
  shapeType?: "rectangle" | "circle" | "line";
}

export interface Slide {
  id: string;
  layout: string;
  background: string;
  elements: SlideElement[];
  thumbnail?: string;
}

export interface DeckState {
  deckName: string;
  slides: Slide[];
  activeSlideId: string | null;
  activeElementId: string | null;
  zoom: number;
  isSaved: boolean;
  isSaving: boolean;

  setDeckName: (name: string) => void;
  addSlide: (afterId?: string) => void;
  removeSlide: (id: string) => void;
  duplicateSlide: (id: string) => void;
  reorderSlides: (from: number, to: number) => void;
  setActiveSlide: (id: string) => void;
  setActiveElement: (id: string | null) => void;
  updateSlide: (id: string, patch: Partial<Slide>) => void;
  addElement: (slideId: string, element: Omit<SlideElement, "id">) => void;
  updateElement: (slideId: string, elementId: string, patch: Partial<SlideElement>) => void;
  removeElement: (slideId: string, elementId: string) => void;
  setZoom: (zoom: number) => void;
  markSaved: () => void;
  markSaving: () => void;
  loadTemplate: (slides: Slide[], name?: string) => void;
}

const defaultSlide = (): Slide => ({
  id: crypto.randomUUID(),
  layout: "blank",
  background: "#0A0A0A",
  elements: [],
});

export const useDeckStore = create<DeckState>()((set, get) => ({
  deckName: "Untitled Deck",
  slides: [defaultSlide()],
  activeSlideId: null,
  activeElementId: null,
  zoom: 75,
  isSaved: true,
  isSaving: false,

  setDeckName: (name) => set({ deckName: name, isSaved: false }),

  addSlide: (afterId) => {
    const slide = defaultSlide();
    set((s) => {
      const slides = [...s.slides];
      if (afterId) {
        const idx = slides.findIndex((sl) => sl.id === afterId);
        slides.splice(idx + 1, 0, slide);
      } else {
        slides.push(slide);
      }
      return { slides, activeSlideId: slide.id, isSaved: false };
    });
  },

  removeSlide: (id) =>
    set((s) => {
      if (s.slides.length <= 1) return s;
      const slides = s.slides.filter((sl) => sl.id !== id);
      const activeSlideId =
        s.activeSlideId === id ? (slides[0]?.id ?? null) : s.activeSlideId;
      return { slides, activeSlideId, isSaved: false };
    }),

  duplicateSlide: (id) =>
    set((s) => {
      const src = s.slides.find((sl) => sl.id === id);
      if (!src) return s;
      const copy: Slide = { ...src, id: crypto.randomUUID(), elements: src.elements.map((el) => ({ ...el, id: crypto.randomUUID() })) };
      const slides = [...s.slides];
      const idx = slides.findIndex((sl) => sl.id === id);
      slides.splice(idx + 1, 0, copy);
      return { slides, activeSlideId: copy.id, isSaved: false };
    }),

  reorderSlides: (from, to) =>
    set((s) => {
      const slides = [...s.slides];
      const [moved] = slides.splice(from, 1);
      slides.splice(to, 0, moved);
      return { slides, isSaved: false };
    }),

  setActiveSlide: (id) => set({ activeSlideId: id, activeElementId: null }),

  setActiveElement: (id) => set({ activeElementId: id }),

  updateSlide: (id, patch) =>
    set((s) => ({
      slides: s.slides.map((sl) => (sl.id === id ? { ...sl, ...patch } : sl)),
      isSaved: false,
    })),

  addElement: (slideId, element) =>
    set((s) => {
      const el: SlideElement = { ...element, id: crypto.randomUUID() };
      return {
        slides: s.slides.map((sl) =>
          sl.id === slideId ? { ...sl, elements: [...sl.elements, el] } : sl
        ),
        activeElementId: el.id,
        isSaved: false,
      };
    }),

  updateElement: (slideId, elementId, patch) =>
    set((s) => ({
      slides: s.slides.map((sl) =>
        sl.id === slideId
          ? { ...sl, elements: sl.elements.map((el) => (el.id === elementId ? { ...el, ...patch } : el)) }
          : sl
      ),
      isSaved: false,
    })),

  removeElement: (slideId, elementId) =>
    set((s) => ({
      slides: s.slides.map((sl) =>
        sl.id === slideId ? { ...sl, elements: sl.elements.filter((el) => el.id !== elementId) } : sl
      ),
      activeElementId: null,
      isSaved: false,
    })),

  setZoom: (zoom) => set({ zoom }),

  markSaved: () => set({ isSaved: true, isSaving: false }),
  markSaving: () => set({ isSaving: true }),

  loadTemplate: (slides, name) => {
    const mapped = slides.map((sl) => ({ ...sl, id: crypto.randomUUID() }));
    set({ slides: mapped, activeSlideId: mapped[0]?.id ?? null, deckName: name ?? "New Deck", isSaved: false });
  },
}));
