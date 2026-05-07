import { memo } from "react";
import { Clipboard } from "lucide-react";
import { Group, GBtn, Sep } from "./ToolbarPrimitives";

interface PasteGroupProps {
  onPaste: () => void;
}

export const PasteGroup = memo(({ onPaste }: PasteGroupProps) => (
  <>
    <Sep />
    <Group>
      <GBtn onClick={onPaste} title="Paste (Ctrl+V)">
        <Clipboard size={12} />
        Paste
      </GBtn>
    </Group>
  </>
));
PasteGroup.displayName = "PasteGroup";
