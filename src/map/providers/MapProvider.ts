export type MarkerType =
  | "default"
  | "launch"
  | "target";

export interface MapProvider {
  // Haritayı başlatır
  initialize(
    container: HTMLElement
  ): Promise<void>;

  // Haritayı kapatır ve kaynakları temizler
  destroy(): void;

  // Harita konumunu değiştirir
  setCenter(
    latitude: number,
    longitude: number
  ): void;

  // Yakınlaştırma seviyesini değiştirir
  setZoom(
    zoom: number
  ): void;

  // Belirtilen konuma animasyonlu geçiş yapar
  flyTo(
    latitude: number,
    longitude: number
  ): void;

  // Haritada bir sonraki konum seçimini bekler
  pickLocation(): Promise<{
    latitude: number;
    longitude: number;
  }>;

  // Marker işlemleri
  addMarker(
    id: string,
    latitude: number,
    longitude: number,
    type?: MarkerType
  ): void;

  removeMarker(
    id: string
  ): void;

  // Harita tıklama olayı
  onMapClick(
    callback: (
      latitude: number,
      longitude: number
    ) => void
  ): void;

  // Altlık harita değiştirme
  setStyle(
    styleId: string
  ): void;

  // Aktif altlık haritayı öğrenme
  getCurrentStyle(): string;

  // Kullanılabilir altlık haritaları listeleme
  getAvailableStyles(): {
    id: string;
    name: string;
  }[];
}