import Product from '../models/product.model';
import { IProduct } from '../interfaces/product.interface';

interface PaginationResult {
    products: IProduct[];
    total: number;
    page: number;
    pages: number;
}

export const createProduct = async (data: Partial<IProduct>): Promise<IProduct> => {
    return await Product.create(data);
};

export const getProducts = async (
    page: number,
    limit: number,
    search?: string,
    category?: string,
    minPrice?: number,
    maxPrice?: number,
    sortBy?: string,
    sortOrder: 'asc' | 'desc' = 'desc'
): Promise<PaginationResult> => {
    const query: any = {};

    if (search) {
        query.$or = [
            { name: { $regex: search, $options: 'i' } },
            { description: { $regex: search, $options: 'i' } }
        ];
    }

    if (category) {
        query.category = { $regex: category, $options: 'i' };
    }

    if (minPrice !== undefined || maxPrice !== undefined) {
        query.price = {};
        if (minPrice !== undefined) query.price.$gte = minPrice;
        if (maxPrice !== undefined) query.price.$lte = maxPrice;
    }

    const sort: any = {};
    if (sortBy) {
        sort[sortBy] = sortOrder === 'asc' ? 1 : -1;
    } else {
        sort.createdAt = -1;
    }

    const skip = (page - 1) * limit;
    const total = await Product.countDocuments(query);
    const products = await Product.find(query).skip(skip).limit(limit).sort(sort);

    return {
        products,
        total,
        page,
        pages: Math.ceil(total / limit),
    };
};

export const getProductById = async (id: string): Promise<IProduct | null> => {
    return await Product.findById(id);
};

export const updateProduct = async (id: string, data: Partial<IProduct>): Promise<IProduct | null> => {
    return await Product.findByIdAndUpdate(id, data, { new: true });
};

export const deleteProduct = async (id: string): Promise<IProduct | null> => {
    return await Product.findByIdAndDelete(id);
};
