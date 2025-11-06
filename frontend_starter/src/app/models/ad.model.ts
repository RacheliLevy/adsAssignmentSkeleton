export interface Ad {
  id?: string;
  title: string;
  description?: string;
  price?: number;
  latitude?: number | null;
  longitude?: number | null;
}
