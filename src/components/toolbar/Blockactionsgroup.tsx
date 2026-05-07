import { memo } from "react";
import { Copy, CopyPlus, Trash2, BringToFront, SendToBack } from "lucide-react";
import { Group, GBtn, Sep } from "./ToolbarPrimitives";

interface BlockActionsGroupProps {
  blockId: string;
  onCopy: (id: string) => void;
  onDuplicate: (id: string) => void;
  onDelete: (id: string) => void;
  onBringForward: (id: string) => void;
  onSendBackward: (id: string) => void;
}

export const BlockActionsGroup = memo(
  ({
    blockId,
    onCopy,
    onDuplicate,
    onDelete,
    onBringForward,
    onSendBackward,
  }: BlockActionsGroupProps) => (
    <>
      <Sep />
      <Group>
        <GBtn onClick={() => onCopy(blockId)} title="Copy (Ctrl+C)">
          <Copy size={12} />
          Copy
        </GBtn>
        <GBtn onClick={() => onDuplicate(blockId)} title="Duplicate (Ctrl+D)">
          <CopyPlus size={12} />
          Dup
        </GBtn>
        <GBtn onClick={() => onDelete(blockId)} title="Delete (Del)" danger>
          <Trash2 size={12} />
          Delete
        </GBtn>
      </Group>

      <Sep />

      <Group>
        <GBtn onClick={() => onBringForward(blockId)} title="Bring Forward">
          <BringToFront size={12} />
          Forward
        </GBtn>
        <GBtn onClick={() => onSendBackward(blockId)} title="Send Backward">
          <SendToBack size={12} />
          Backward
        </GBtn>
      </Group>
    </>
  ),
);
BlockActionsGroup.displayName = "BlockActionsGroup";
