export interface Product {
    id: number;
    title: string;
    thumbnail: string;
    images: string[];
    price: number;
    discountPercentage: number;
    rating: number;
    brand?: string;
    stock?: number;
    category?: string;
    availabilityStatus?: string;
    reviews?: any[];
    shippingInformation?: string;
    warrantyInformation?: string;
    description?: string;
    weight?: number;
    dimensions?: {
        width: number;
        height: number;
        depth: number;
    };
}

export interface ProductListResponse {
    products: CartItem[];
    limit: number;
    skip: number;
    total: number;
}

export interface CartItem extends Product {
    quantity: number;
}