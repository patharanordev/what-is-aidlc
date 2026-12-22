/** A stage edge point in container coordinates. */
export interface Anchor {
  id: string;
  x: number;
  y: number;
}

export interface ArrowRouterOptions {
  /** Distance from the phase edge to the first vertical lane. */
  gutter: number;
  /** Extra offset per additional target so lanes do not overlap. */
  spacing: number;
  /** Half height of a self loop. */
  loop: number;
}

/** Builds SVG paths for rework arrows that run in the right gutter, never across cards. */
export class ArrowRouter {
  constructor(private readonly options: ArrowRouterOptions) {}

  route(from: Anchor, targets: readonly Anchor[]): string[] {
    return targets.map((to, index) => (to.id === from.id ? this.selfLoop(from) : this.elbow(from, to, index)));
  }

  /** Out to the lane, along it, and back in; ends 2px off the edge so the arrowhead shows. */
  private elbow(from: Anchor, to: Anchor, index: number): string {
    const lane = from.x + this.options.gutter + index * this.options.spacing;
    return `M${from.x} ${from.y} H${lane} V${to.y} H${to.x + 2}`;
  }

  private selfLoop(at: Anchor): string {
    const { gutter, loop } = this.options;
    const lane = at.x + gutter + 6;
    return `M${at.x} ${at.y - loop} H${lane} V${at.y + loop} H${at.x + 2}`;
  }
}
