export interface Product {
    id: string;
    createdAt: string;
    name: string;
    image: string;
    brand: string;
    category: string;
    price: number;
    oldPrice: number;
    description: string;
    rating: number;
    stock: number;
    isNew: boolean;
    isBestSeller: boolean;
    isOnSale: boolean;
    specifications: {
        processor?: string;
        storage?: string;
        display?: string;
        chip?: string;
        caseSize?: string;
        connectivity?: string;
        type?: string;
        noiseCancellation?: string;
        connection?: string;
    };
}