export interface MapStyle {
  readonly id: string;

  readonly name: string;

  /**
   * MapLibre Style URL
   */
  getStyle(): string;
}