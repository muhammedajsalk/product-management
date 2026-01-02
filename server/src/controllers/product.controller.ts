import { Request, Response, NextFunction } from 'express';
import * as productService from '../services/product.service';
import { createProductSchema, updateProductSchema } from '../validations/product.validation';

export const create = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { error } = createProductSchema.validate(req.body);
        if (error) return res.status(400).json({ message: error.details[0].message });

        const imageUrl = req.file ? `/uploads/${req.file.filename}` : '';
        const product = await productService.createProduct({ ...req.body, imageUrl });
        res.status(201).json(product);
    } catch (err) {
        next(err);
    }
};

export const getAll = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const page = parseInt(req.query.page as string) || 1;
        const limit = parseInt(req.query.limit as string) || 10;
        const search = req.query.search as string;
        const category = req.query.category as string;
        const minPrice = req.query.minPrice ? parseFloat(req.query.minPrice as string) : undefined;
        const maxPrice = req.query.maxPrice ? parseFloat(req.query.maxPrice as string) : undefined;
        const sortBy = req.query.sortBy as string;
        const sortOrder = (req.query.sortOrder as 'asc' | 'desc') || 'desc';

        const result = await productService.getProducts(page, limit, search, category, minPrice, maxPrice, sortBy, sortOrder);
        res.json(result);
    } catch (err) {
        next(err);
    }
};

export const getOne = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const product = await productService.getProductById(req.params.id);
        if (!product) return res.status(404).json({ message: 'Product not found' });
        res.json(product);
    } catch (err) {
        next(err);
    }
};

export const update = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { error } = updateProductSchema.validate(req.body);
        if (error) return res.status(400).json({ message: error.details[0].message });

        const updateData = { ...req.body };
        if (req.file) {
            updateData.imageUrl = `/uploads/${req.file.filename}`;
        }

        const product = await productService.updateProduct(req.params.id, updateData);
        if (!product) return res.status(404).json({ message: 'Product not found' });
        res.json(product);
    } catch (err) {
        next(err);
    }
};

export const remove = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const product = await productService.deleteProduct(req.params.id);
        if (!product) return res.status(404).json({ message: 'Product not found' });
        res.json({ message: 'Product deleted successfully' });
    } catch (err) {
        next(err);
    }
};
