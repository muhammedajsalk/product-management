import React, { useState } from 'react';
import {
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    Paper,
    Button,
    IconButton,
    TextField,
    Pagination,
    Box,
    Typography,
    Stack,
} from '@mui/material';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import VisibilityIcon from '@mui/icons-material/Visibility';
import { useGetProductsQuery, useDeleteProductMutation } from '../features/api/apiSlice';
import ProductForm from './ProductForm';
import ProductViewModal from './ProductViewModal';

const ProductTable: React.FC = () => {
    const [page, setPage] = useState(1);
    const [limit] = useState(5);
    const [search, setSearch] = useState('');
    const [category, setCategory] = useState('');
    const [debounceSearch, setDebounceSearch] = useState('');
    const [debounceCategory, setDebounceCategory] = useState('');
    const [minPrice, setMinPrice] = useState('');
    const [maxPrice, setMaxPrice] = useState('');
    const [sortBy, setSortBy] = useState('createdAt');
    const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc');
    const [debounceMinPrice, setDebounceMinPrice] = useState('');
    const [debounceMaxPrice, setDebounceMaxPrice] = useState('');

    const [openForm, setOpenForm] = useState(false);
    const [selectedProduct, setSelectedProduct] = useState<any>(null);

    const [viewOpen, setViewOpen] = useState(false);
    const [viewProduct, setViewProduct] = useState<any>(null);

    React.useEffect(() => {
        const handler = setTimeout(() => {
            setDebounceSearch(search);
        }, 500);
        return () => clearTimeout(handler);
    }, [search]);

    React.useEffect(() => {
        const handler = setTimeout(() => {
            setDebounceCategory(category);
        }, 500);
        return () => clearTimeout(handler);
    }, [category]);

    React.useEffect(() => {
        const handler = setTimeout(() => {
            setDebounceMinPrice(minPrice);
            setDebounceMaxPrice(maxPrice);
        }, 500);
        return () => clearTimeout(handler);
    }, [minPrice, maxPrice]);

    const { data, isLoading } = useGetProductsQuery({
        page,
        limit,
        search: debounceSearch,
        category: debounceCategory,
        minPrice: debounceMinPrice,
        maxPrice: debounceMaxPrice,
        sortBy,
        sortOrder,
    });
    const [deleteProduct] = useDeleteProductMutation();

    const handleEdit = (product: any) => {
        setSelectedProduct(product);
        setOpenForm(true);
    };

    const handleDelete = async (id: string) => {
        if (window.confirm('Are you sure you want to delete this product?')) {
            await deleteProduct(id);
        }
    };

    const handleView = (product: any) => {
        setViewProduct(product);
        setViewOpen(true);
    };

    const handleOpenAdd = () => {
        setSelectedProduct(null);
        setOpenForm(true);
    };

    const handleSortChange = (e: React.ChangeEvent<{ value: unknown }>) => {
        const value = e.target.value as string;
        if (value === 'newest') {
            setSortBy('createdAt');
            setSortOrder('desc');
        } else if (value === 'price_low_high') {
            setSortBy('price');
            setSortOrder('asc');
        } else if (value === 'price_high_low') {
            setSortBy('price');
            setSortOrder('desc');
        }
    };

    return (
        <Box p={3}>
            <Box display="flex" justifyContent="space-between" mb={2}>
                <Typography variant="h4">Product Management</Typography>
                <Button variant="contained" onClick={handleOpenAdd}>
                    Add Product
                </Button>
            </Box>

            <Stack spacing={2} mb={2}>
                <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
                    <TextField
                        label="Search by Name/Description"
                        variant="outlined"
                        fullWidth
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />
                    <TextField
                        label="Filter by Category"
                        variant="outlined"
                        fullWidth
                        value={category}
                        onChange={(e) => setCategory(e.target.value)}
                    />
                </Stack>
                <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
                    <TextField
                        label="Min Price"
                        variant="outlined"
                        type="number"
                        fullWidth
                        value={minPrice}
                        onChange={(e) => setMinPrice(e.target.value)}
                    />
                    <TextField
                        label="Max Price"
                        variant="outlined"
                        type="number"
                        fullWidth
                        value={maxPrice}
                        onChange={(e) => setMaxPrice(e.target.value)}
                    />
                    <TextField
                        select
                        label="Sort By"
                        value={sortBy === 'createdAt' ? 'newest' : sortOrder === 'asc' ? 'price_low_high' : 'price_high_low'}
                        onChange={handleSortChange}
                        SelectProps={{
                            native: true,
                        }}
                        variant="outlined"
                        fullWidth
                    >
                        <option value="newest">Newest First</option>
                        <option value="price_low_high">Price: Low to High</option>
                        <option value="price_high_low">Price: High to Low</option>
                    </TextField>
                </Stack>
            </Stack>

            <TableContainer component={Paper}>
                <Table>
                    <TableHead>
                        <TableRow>
                            <TableCell>Image</TableCell>
                            <TableCell>Name</TableCell>
                            <TableCell>Category</TableCell>
                            <TableCell>Price</TableCell>
                            <TableCell>Actions</TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {isLoading ? (
                            <TableRow>
                                <TableCell colSpan={5} align="center">
                                    Loading...
                                </TableCell>
                            </TableRow>
                        ) : (
                            data?.products.map((product: any) => (
                                <TableRow key={product._id}>
                                    <TableCell>
                                        {product.imageUrl && (
                                            <img
                                                src={`http://localhost:5000${product.imageUrl}`}
                                                alt={product.name}
                                                width="50"
                                                height="50"
                                                style={{ objectFit: 'cover' }}
                                            />
                                        )}
                                    </TableCell>
                                    <TableCell>{product.name}</TableCell>
                                    <TableCell>{product.category}</TableCell>
                                    <TableCell>${product.price}</TableCell>
                                    <TableCell>
                                        <IconButton onClick={() => handleView(product)} color="info">
                                            <VisibilityIcon />
                                        </IconButton>
                                        <IconButton onClick={() => handleEdit(product)} color="primary">
                                            <EditIcon />
                                        </IconButton>
                                        <IconButton onClick={() => handleDelete(product._id)} color="error">
                                            <DeleteIcon />
                                        </IconButton>
                                    </TableCell>
                                </TableRow>
                            ))
                        )}
                    </TableBody>
                </Table>
            </TableContainer>

            {data && (
                <Box display="flex" justifyContent="center" mt={2}>
                    <Pagination
                        count={data.pages}
                        page={page}
                        onChange={(_, value) => setPage(value)}
                        color="primary"
                    />
                </Box>
            )}

            <ProductForm
                open={openForm}
                onClose={() => setOpenForm(false)}
                record={selectedProduct}
            />

            <ProductViewModal
                open={viewOpen}
                onClose={() => setViewOpen(false)}
                product={viewProduct}
            />
        </Box>
    );
};

export default ProductTable;
