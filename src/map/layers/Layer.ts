export interface Layer {
  readonly id: string;

  initialize(): void;

  destroy(): void;

  show(): void;

  hide(): void;
}