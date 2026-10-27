export interface Product {
    id: number;
    title: string;
    thumbnail: string;
    price: number;
    discountPercentage: number;
    rating: number;
    brand?: string;
    stock?: number;
    category?: string;
    availabilityStatus?: string;
    reviews?: any[];
}

