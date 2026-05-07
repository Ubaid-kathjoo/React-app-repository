export type TextVariant = "h1" | "h2" | "h3" | "body" | "caption" | "label";
export type ChartType = "bar" | "line" | "pie" | "donut" | "area" | "scatter";
export type TextAlign = "left" | "center" | "right";
export type FontWeight = "normal" | "medium" | "bold";
export type HistoryEntry = { pages: Page[]; selectedBlockId: string | null };
export type UserRole = "superadmin" | "tenant_admin" | "normal_user";
export type PanelMode = "design" | "data";
export type TemplateType = "pdf" | "ppt" | "powerbi";

export type BlockType =
  | "text"
  | "image"
  | "chart"
  | "table"
  | "divider"
  | "metric";

export type PageSizeKey =
  | "a4"
  | "a3"
  | "a5"
  | "letter"
  | "legal"
  | "ppt_16_9"
  | "ppt_4_3"
  | "ppt_widescreen"
  | "pbi_standard"
  | "pbi_wide"
  | "pbi_tall";

export type Block =
  | TextBlock
  | ImageBlock
  | ChartBlock
  | TableBlock
  | DividerBlock
  | MetricBlock;

export interface BlockStyle {
  backgroundColor?: string;
  borderColor?: string;
  borderWidth?: number;
  borderRadius?: number;
  opacity?: number;
  shadow?: boolean;
}

export interface BaseBlock {
  id: string;
  type: BlockType;
  x: number;
  y: number;
  w: number;
  h: number;
  style?: BlockStyle;
  locked?: boolean;
  zIndex?: number;
}

export interface TextBlockData {
  variant: TextVariant;
  content: string;
  align: TextAlign;
  fontSize: number;
  fontWeight: FontWeight;
  color: string;
  backgroundColor: string;
  lineHeight: number;
}

export interface ImageBlockData {
  src: string;
  alt: string;
  caption?: string;
  objectFit: "cover" | "contain" | "fill";
  borderRadius: number;
  borderColor: string;
  borderWidth: number;
}

export interface ChartDataset {
  label: string;
  values: number[];
  color: string;
}

export interface ChartBlockData {
  chartType: ChartType;
  title: string;
  labels: string[];
  datasets: ChartDataset[];
  showLegend: boolean;
  showGrid: boolean;
  showValues: boolean;
  backgroundColor: string;
  axisColor: string;
  titleColor: string;
  borderRadius: number;
  borderColor: string;
  borderWidth: number;
}

export interface TableColumn {
  key: string;
  label: string;
  align: TextAlign;
}

export interface TableBlockData {
  columns: TableColumn[];
  rows: Record<string, string>[];
  headerBg: string;
  headerTextColor: string;
  stripedRows: boolean;
  stripedColor: string;
  borderColor: string;
  fontSize: number;
  rowTextColor: string;
  rowBg: string;
}

export interface DividerBlockData {
  orientation: "horizontal" | "vertical";
  color: string;
  thickness: number;
  style: "solid" | "dashed" | "dotted";
}

export interface MetricBlockData {
  label: string;
  value: string;
  change: string;
  changeType: "positive" | "negative" | "neutral";
  accentColor: string;
  textColor: string;
  bgColor: string;
  labelColor: string;
  borderColor: string;
  borderRadius: number;
}

export interface TextBlock extends BaseBlock {
  type: "text";
  data: TextBlockData;
}
export interface ImageBlock extends BaseBlock {
  type: "image";
  data: ImageBlockData;
}
export interface ChartBlock extends BaseBlock {
  type: "chart";
  data: ChartBlockData;
}
export interface TableBlock extends BaseBlock {
  type: "table";
  data: TableBlockData;
}
export interface DividerBlock extends BaseBlock {
  type: "divider";
  data: DividerBlockData;
}
export interface MetricBlock extends BaseBlock {
  type: "metric";
  data: MetricBlockData;
}

export interface PageSettings {
  backgroundColor: string;
}

export interface Page {
  id: string;
  name: string;
  blocks: Block[];
  settings: PageSettings;
}

export interface TemplateTheme {
  primary: string;
  secondary: string;
  accent: string;
  background: string;
  surface: string;
  text: string;
  textMuted: string;
  border: string;
}

export interface TemplateSchema {
  id: string;
  name: string;
  version: string;
  templateType: TemplateType;
  pageSizeKey: PageSizeKey;
  category: "sales" | "finance" | "marketing" | "report" | "custom";
  theme: TemplateTheme;
  pages: Page[];
  createdAt: string;
  updatedAt: string;
}

export interface PageSizeConfig {
  key: PageSizeKey;
  label: string;
  width: number;
  height: number;
  icon: string;
}

export interface TemplateStore {
  schema: TemplateSchema;
  currentPageIndex: number;
  selectedBlockId: string | null;
  clipboard: Block | null;
  history: HistoryEntry[];
  historyIndex: number;
  showJson: boolean;
  showTemplateGallery: boolean;
  zoom: number;

  savedTemplates: TemplateSchema[];
  userRole: UserRole;
  setUserRole: (role: UserRole) => void;
  panelMode: PanelMode;
  setPanelMode: (mode: PanelMode) => void;
  changePageSize: (key: PageSizeKey) => void;
  currentPageSize: () => PageSizeConfig;
  saveCurrentAsTemplate: (
    name: string,
    category: TemplateSchema["category"],
  ) => void;
  deleteSavedTemplate: (id: string) => void;

  currentPage: () => Page;
  selectedBlock: () => Block | undefined;

  loadTemplate: (schema: TemplateSchema) => void;
  loadFromJson: (json: string) => TemplateSchema | Error;
  updateTemplateName: (name: string) => void;
  updateTheme: (theme: Partial<TemplateTheme>) => void;

  addPage: () => void;
  deletePage: (pageId: string) => void;
  renamePage: (pageId: string, name: string) => void;
  setCurrentPage: (index: number) => void;
  updatePageSettings: (pageId: string, settings: Partial<PageSettings>) => void;

  addBlock: (type: Block["type"]) => void;
  updateBlock: (id: string, patch: Partial<Block>) => void;
  updateBlockData: (id: string, dataPatch: Record<string, unknown>) => void;
  updateBlockStyle: (id: string, stylePatch: Partial<BlockStyle>) => void;
  deleteBlock: (id: string) => void;
  duplicateBlock: (id: string) => void;
  selectBlock: (id: string | null) => void;
  moveBlock: (id: string, x: number, y: number) => void;
  resizeBlock: (id: string, w: number, h: number) => void;
  copyBlock: (id: string) => void;
  pasteBlock: () => void;
  bringForward: (id: string) => void;
  sendBackward: (id: string) => void;

  pushHistory: () => void;
  undo: () => void;
  redo: () => void;

  setShowJson: (v: boolean) => void;
  setShowTemplateGallery: (v: boolean) => void;
  setZoom: (z: number) => void;

  canvasDimensions: () => { width: number; height: number };
}
