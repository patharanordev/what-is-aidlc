import { Handle, Position } from "@xyflow/react";
import type { HandleSide } from "../../model";

const SIDES: readonly [HandleSide, Position][] = [
  ["top", Position.Top],
  ["right", Position.Right],
  ["bottom", Position.Bottom],
  ["left", Position.Left],
];

/** Invisible source and target handles on every side, so any layout can route its edges. */
export function NodeHandles() {
  return (
    <>
      {SIDES.map(([id, position]) => (
        <span key={id}>
          <Handle id={id} type="source" position={position} isConnectable={false} className="!opacity-0 !pointer-events-none" />
          <Handle id={id} type="target" position={position} isConnectable={false} className="!opacity-0 !pointer-events-none" />
        </span>
      ))}
    </>
  );
}
