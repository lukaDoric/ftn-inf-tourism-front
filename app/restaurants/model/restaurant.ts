export interface Restaurant {
  id?: number;
  name: string;
  description: string;
  capacity: number;
  imageUrl?: string;
  imageUrls?: string[];
  latitude: number;
  longitude: number;
  status?: string;
  ownerId: number;
}

const restaurants: Restaurant[] = [];