import { memo } from "react";
import { Undo2, Redo2 } from "lucide-react";
import { Group, GBtn } from "./ToolbarPrimitives";

interface UndoRedoGroupProps {
  onUndo: () => void;
  onRedo: () => void;
  canUndo: boolean;
  canRedo: boolean;
}

export const UndoRedoGroup = memo(
  ({ onUndo, onRedo, canUndo, canRedo }: UndoRedoGroupProps) => (
    <Group>
      <GBtn onClick={onUndo} title="Undo (Ctrl+Z)" disabled={!canUndo}>
        <Undo2 size={12} />
        Undo
      </GBtn>
      <GBtn onClick={onRedo} title="Redo (Ctrl+Y)" disabled={!canRedo}>
        <Redo2 size={12} />
        Redo
      </GBtn>
    </Group>
  ),
);
UndoRedoGroup.displayName = "UndoRedoGroup";