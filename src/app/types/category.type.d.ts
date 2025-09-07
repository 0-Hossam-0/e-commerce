export interface Category {
    name: string;
    subcategories: {
        name: string;
        isDeleted: boolean;
    }[];
    isDeleted: boolean;
}