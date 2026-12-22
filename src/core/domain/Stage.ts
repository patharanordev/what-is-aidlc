import { LocalizedText, type LocalizedTextProps } from "@/core/i18n";
import { isPhaseId, type PhaseId, type Role, type StageId } from "./types";

export interface StageProps {
  id: StageId;
  name: string;
  /** When the stage runs (profiles, brownfield, per unit …). */
  condition: LocalizedTextProps;
  documents: readonly string[];
  lead: string;
  support: string;
  /** What the human side does at this stage. */
  humanDuty: LocalizedTextProps;
  roles: readonly Role[];
  note?: LocalizedTextProps;
}

const ID_PATTERN = /^(\d+)\.(\d+)$/;

/** A single lifecycle step: its documents, agents and human duties. */
export class Stage {
  readonly id: StageId;
  readonly phaseId: PhaseId;
  readonly name: string;
  readonly condition: LocalizedText;
  readonly documents: readonly string[];
  readonly lead: string;
  readonly support: string;
  readonly humanDuty: LocalizedText;
  readonly roles: ReadonlySet<Role>;
  readonly note: LocalizedText | undefined;
  private readonly lowerDocuments: readonly string[];

  constructor(props: StageProps) {
    this.id = props.id;
    this.phaseId = Stage.phaseOf(props.id);
    this.name = props.name;
    this.condition = new LocalizedText(props.condition);
    this.documents = [...props.documents];
    this.lead = props.lead;
    this.support = props.support;
    this.humanDuty = new LocalizedText(props.humanDuty);
    this.roles = new Set(props.roles);
    this.note = props.note ? new LocalizedText(props.note) : undefined;
    this.lowerDocuments = this.documents.map((d) => d.toLowerCase());
  }

  /** Phase 0 stages run in every profile. */
  get isInitialization(): boolean {
    return this.phaseId === 0;
  }

  involvesAny(roles: ReadonlySet<Role>): boolean {
    for (const role of roles) if (this.roles.has(role)) return true;
    return false;
  }

  /** Documents whose name contains the query (case-insensitive). */
  matchingDocuments(query: string): string[] {
    const needle = query.trim().toLowerCase();
    if (!needle) return [];
    return this.documents.filter((_, i) => this.lowerDocuments[i]!.includes(needle));
  }

  /** Splits "2.10" into [2, 10]; throws on malformed ids. */
  static parseId(id: StageId): [number, number] {
    const match = ID_PATTERN.exec(id);
    if (!match) throw new SyntaxError(`Invalid stage id "${id}"`);
    return [Number(match[1]), Number(match[2])];
  }

  /** Phase of a stage id, e.g. 2 for "2.10"; throws when the phase does not exist. */
  static phaseOf(id: StageId): PhaseId {
    const [phase] = Stage.parseId(id);
    if (!isPhaseId(phase)) throw new RangeError(`Stage ${id}: unknown phase ${phase}`);
    return phase;
  }

  /** Numeric order: 2.9 comes before 2.10. */
  static compare(a: Stage, b: Stage): number {
    const [pa, na] = Stage.parseId(a.id);
    const [pb, nb] = Stage.parseId(b.id);
    return pa - pb || na - nb;
  }
}
