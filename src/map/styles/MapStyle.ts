export interface MapStyle {
  readonly id: string;

  readonly name: string;

  getStyle(): string;
}