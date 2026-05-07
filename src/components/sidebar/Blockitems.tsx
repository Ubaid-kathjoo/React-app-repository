import { Type, Image, BarChart2, Table, Activity, Minus } from "lucide-react";
import type { BlockType } from "../../types/template";
import type { BlockColor } from "./Sidebartheme";
import { BLOCK_COLORS } from "./Sidebartheme";

export type BlockItem = {
  type: BlockType;
  label: string;
  icon: React.ReactNode;
} & BlockColor;

const ICON_SIZE = 14;

export const BLOCK_ITEMS: BlockItem[] = [
  {
    type: "text",
    label: "Text Box",
    icon: <Type size={ICON_SIZE} />,
    ...BLOCK_COLORS.text,
  },
  {
    type: "image",
    label: "Image",
    icon: <Image size={ICON_SIZE} />,
    ...BLOCK_COLORS.image,
  },
  {
    type: "chart",
    label: "Chart",
    icon: <BarChart2 size={ICON_SIZE} />,
    ...BLOCK_COLORS.chart,
  },
  {
    type: "table",
    label: "Table",
    icon: <Table size={ICON_SIZE} />,
    ...BLOCK_COLORS.table,
  },
  {
    type: "metric",
    label: "Metric Card",
    icon: <Activity size={ICON_SIZE} />,
    ...BLOCK_COLORS.metric,
  },
  {
    type: "divider",
    label: "Divider",
    icon: <Minus size={ICON_SIZE} />,
    ...BLOCK_COLORS.divider,
  },
];
