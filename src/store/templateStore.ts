import { create } from "zustand";
import { immer } from "zustand/middleware/immer";
import {
  TemplateSchema,
  Block,
  TemplateStore,
  UserRole,
  PanelMode,
  HistoryEntry,
} from "../types/template";
import {
  genId,
  genPageId,
  BLOCK_DEFAULTS,
  CANVAS_DIMENSIONS,
  getPageSizeConfig,
} from "../utils/templateDefaults";

const SAVED_TEMPLATES_KEY = "tb_saved_templates";

const loadSavedFromStorage = (): TemplateSchema[] => {
  try {
    const raw = localStorage.getItem(SAVED_TEMPLATES_KEY);
    return raw ? (JSON.parse(raw) as TemplateSchema[]) : [];
  } catch {
    return [];
  }
};

const persistSaved = (templates: TemplateSchema[]) => {
  try {
    localStorage.setItem(SAVED_TEMPLATES_KEY, JSON.stringify(templates));
  } catch {}
};

const clone = <T>(v: T): T => {
  if (v === undefined) return v;
  return JSON.parse(JSON.stringify(v));
};

export const useTemplateStore = create<TemplateStore>()(
  immer((set, get) => ({
    // schema: clone(PRESET_TEMPLATES[0]),
    schema: null as unknown as TemplateSchema,
    currentPageIndex: 0,
    selectedBlockId: null,
    clipboard: null,
    history: [],
    historyIndex: -1,
    showJson: false,
    showTemplateGallery: false,
    zoom: 1,
    savedTemplates: loadSavedFromStorage(),
    userRole: "superadmin" as UserRole,
    setUserRole: (role) =>
      set((state) => {
        state.userRole = role;
      }),
    panelMode: "design" as PanelMode,
    setPanelMode: (mode) =>
      set((state) => {
        state.panelMode = mode;
      }),
    changePageSize: (key) =>
      set((state) => {
        state.schema.pageSizeKey = key;
        state.schema.updatedAt = new Date().toISOString();
      }),

    currentPageSize: () => {
      const { schema } = get();
      return getPageSizeConfig(schema.templateType, schema.pageSizeKey);
    },

    canvasDimensions: () => {
      const type = get().schema?.templateType ?? "pdf";
      return {
        width: CANVAS_DIMENSIONS[type].width,
        height: CANVAS_DIMENSIONS[type].height,
      };
    },
    saveCurrentAsTemplate: (name, category) => {
      const current = get().schema;
      const saved: TemplateSchema = {
        ...clone(current),
        id: `user_${Date.now()}`,
        name: name.trim() || current.name,
        category,
        updatedAt: new Date().toISOString(),
        createdAt: new Date().toISOString(),
      };
      set((state) => {
        state.savedTemplates.push(saved);
        persistSaved(state.savedTemplates as TemplateSchema[]);
      });
      return saved;
    },

    deleteSavedTemplate: (id) => {
      set((state) => {
        state.savedTemplates = state.savedTemplates.filter((t) => t.id !== id);
        persistSaved(state.savedTemplates as TemplateSchema[]);
      });
    },

    // currentPage: () => get().schema.pages[get().currentPageIndex],
    currentPage: () => {
      const { schema, currentPageIndex } = get();
      return schema?.pages?.[currentPageIndex] ?? schema?.pages?.[0];
    },
    selectedBlock: () => {
      const id = get().selectedBlockId;
      if (!id) return undefined;
      return get()
        .currentPage()
        ?.blocks.find((b) => b.id === id);
    },

    loadTemplate: (schema) =>
      set((state) => {
        state.schema = clone(schema);
        state.currentPageIndex = 0;
        state.selectedBlockId = null;
        state.history = [];
        state.historyIndex = -1;
      }),

    loadFromJson: (json) => {
      try {
        const parsed = JSON.parse(json) as TemplateSchema;
        if (!parsed.pages || !Array.isArray(parsed.pages))
          throw new Error("Invalid template: missing pages array");
        if (!parsed.theme) throw new Error("Invalid template: missing theme");
        const schema: TemplateSchema = {
          ...parsed,
          id: parsed.id || genId(),
          version: parsed.version || "1.0",
          category: parsed.category || "custom",
          createdAt: parsed.createdAt || new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        };
        set((state) => {
          state.schema = clone(schema);
          state.currentPageIndex = 0;
          state.selectedBlockId = null;
          state.history = [];
          state.historyIndex = -1;
        });
        return schema;
      } catch (e) {
        return e instanceof Error ? e : new Error(String(e));
      }
    },

    updateTemplateName: (name) =>
      set((state) => {
        state.schema.name = name;
      }),
    updateTheme: (patch) =>
      set((state) => {
        Object.assign(state.schema.theme, patch);
      }),

    addPage: () => {
      get().pushHistory();
      set((state) => {
        const n = state.schema.pages.length + 1;
        state.schema.pages.push({
          id: genPageId(),
          name: `Page ${n}`,
          blocks: [],
          settings: { backgroundColor: "#ffffff" },
        });
        state.currentPageIndex = state.schema.pages.length - 1;
        state.selectedBlockId = null;
      });
    },

    deletePage: (pageId) => {
      get().pushHistory();
      set((state) => {
        if (state.schema.pages.length <= 1) return;
        const idx = state.schema.pages.findIndex((p) => p.id === pageId);
        if (idx === -1) return;
        state.schema.pages.splice(idx, 1);
        state.currentPageIndex = Math.min(
          state.currentPageIndex,
          state.schema.pages.length - 1,
        );
        state.selectedBlockId = null;
      });
    },

    renamePage: (pageId, name) =>
      set((state) => {
        const p = state.schema.pages.find((p) => p.id === pageId);
        if (p) p.name = name;
      }),

    setCurrentPage: (index) =>
      set((state) => {
        state.currentPageIndex = index;
        state.selectedBlockId = null;
      }),

    updatePageSettings: (pageId, settings) =>
      set((state) => {
        const p = state.schema.pages.find((p) => p.id === pageId);
        if (p) p.settings = { ...p.settings, ...settings };
      }),

    addBlock: (type) => {
      get().pushHistory();
      const def = BLOCK_DEFAULTS[type];
      const page = get().currentPage();
      const id = genId();
      const newBlock = {
        id,
        type,
        style: {},
        x: Math.round((794 - def.w) / 2),
        y: Math.max(
          60,
          page.blocks.reduce((m, b) => Math.max(m, b.y + b.h), 0) + 20,
        ),
        w: def.w,
        h: def.h,
        data: clone(def.data),
        zIndex: page.blocks.length,
      } as Block;
      set((state) => {
        state.schema.pages[state.currentPageIndex].blocks.push(newBlock);
        state.selectedBlockId = id;
      });
    },

    updateBlock: (id, patch) =>
      set((state) => {
        const page = state.schema.pages[state.currentPageIndex];
        const idx = page.blocks.findIndex((b) => b.id === id);
        if (idx !== -1) Object.assign(page.blocks[idx], patch);
      }),

    updateBlockData: (id, dataPatch) =>
      set((state) => {
        const block = state.schema.pages[state.currentPageIndex].blocks.find(
          (b) => b.id === id,
        );
        if (block) Object.assign(block.data, dataPatch);
      }),

    updateBlockStyle: (id, stylePatch) =>
      set((state) => {
        const block = state.schema.pages[state.currentPageIndex].blocks.find(
          (b) => b.id === id,
        );
        if (block) block.style = { ...(block.style ?? {}), ...stylePatch };
      }),

    deleteBlock: (id) => {
      get().pushHistory();
      set((state) => {
        const page = state.schema.pages[state.currentPageIndex];
        page.blocks = page.blocks.filter((b) => b.id !== id);
        if (state.selectedBlockId === id) state.selectedBlockId = null;
      });
    },

    duplicateBlock: (id) => {
      get().pushHistory();
      set((state) => {
        const page = state.schema.pages[state.currentPageIndex];
        const block = page.blocks.find((b) => b.id === id);
        if (!block) return;
        const nb = clone(block);
        nb.id = genId();
        nb.x += 20;
        nb.y += 20;
        page.blocks.push(nb);
        state.selectedBlockId = nb.id;
      });
    },

    selectBlock: (id) =>
      set((state) => {
        state.selectedBlockId = id;
      }),

    moveBlock: (id, x, y) =>
      set((state) => {
        const block = state.schema.pages[state.currentPageIndex].blocks.find(
          (b) => b.id === id,
        );
        if (block) {
          block.x = Math.max(0, Math.round(x));
          block.y = Math.max(0, Math.round(y));
        }
      }),

    resizeBlock: (id, w, h) =>
      set((state) => {
        const block = state.schema.pages[state.currentPageIndex].blocks.find(
          (b) => b.id === id,
        );
        if (block) {
          block.w = Math.max(60, Math.round(w));
          block.h = Math.max(30, Math.round(h));
        }
      }),

    copyBlock: (id) =>
      set((state) => {
        const block = state.schema.pages[state.currentPageIndex].blocks.find(
          (b) => b.id === id,
        );
        if (block) state.clipboard = clone(block);
      }),

    pasteBlock: () => {
      const cb = get().clipboard;
      if (!cb) return;
      get().pushHistory();
      set((state) => {
        const nb = clone(cb);
        nb.id = genId();
        nb.x += 20;
        nb.y += 20;
        state.schema.pages[state.currentPageIndex].blocks.push(nb);
        state.selectedBlockId = nb.id;
      });
    },

    bringForward: (id) =>
      set((state) => {
        const block = state.schema.pages[state.currentPageIndex].blocks.find(
          (b) => b.id === id,
        );
        if (block) block.zIndex = (block.zIndex ?? 0) + 1;
      }),

    sendBackward: (id) =>
      set((state) => {
        const block = state.schema.pages[state.currentPageIndex].blocks.find(
          (b) => b.id === id,
        );
        if (block) block.zIndex = Math.max(0, (block.zIndex ?? 0) - 1);
      }),

    pushHistory: () =>
      set((state) => {
        const entry: HistoryEntry = {
          pages: clone(state.schema.pages),
          selectedBlockId: state.selectedBlockId,
        };
        state.history = state.history.slice(0, state.historyIndex + 1);
        state.history.push(entry);
        if (state.history.length > 50) state.history.shift();
        state.historyIndex = state.history.length - 1;
      }),

    undo: () =>
      set((state) => {
        if (state.historyIndex <= 0) return;
        state.historyIndex -= 1;
        const entry = state.history[state.historyIndex];
        state.schema.pages = clone(entry.pages);
        state.selectedBlockId = entry.selectedBlockId;
      }),

    redo: () =>
      set((state) => {
        if (state.historyIndex >= state.history.length - 1) return;
        state.historyIndex += 1;
        const entry = state.history[state.historyIndex];
        state.schema.pages = clone(entry.pages);
        state.selectedBlockId = entry.selectedBlockId;
      }),

    setShowJson: (v) =>
      set((state) => {
        state.showJson = v;
      }),
    setShowTemplateGallery: (v) =>
      set((state) => {
        state.showTemplateGallery = v;
      }),
    setZoom: (z) =>
      set((state) => {
        state.zoom = z;
      }),
  })),
);
