import React, { useEffect } from 'react';
import { useForm, Controller } from 'react-hook-form';
import * as yup from 'yup';
import { yupResolver } from '@hookform/resolvers/yup';
import {
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    TextField,
    Button,
    Stack,
    Input,
} from '@mui/material';
import { useAddProductMutation, useUpdateProductMutation } from '../features/api/apiSlice';

const schema = yup.object().shape({
    name: yup.string().required('Name is required'),
    description: yup.string().required('Description is required'),
    price: yup.number().required('Price is required').positive(),
    category: yup.string().required('Category is required'),
});

interface ProductFormProps {
    open: boolean;
    onClose: () => void;
    record?: any;
}

const ProductForm: React.FC<ProductFormProps> = ({ open, onClose, record }) => {
    const [addProduct] = useAddProductMutation();
    const [updateProduct] = useUpdateProductMutation();

    const { control, handleSubmit, reset, setValue } = useForm({
        resolver: yupResolver(schema),
        defaultValues: {
            name: '',
            description: '',
            price: 0,
            category: '',
        },
    });

    const [imageFile, setImageFile] = React.useState<File | null>(null);

    useEffect(() => {
        if (record) {
            reset({
                name: record.name,
                description: record.description,
                price: record.price,
                category: record.category,
            });
        } else {
            reset({
                name: '',
                description: '',
                price: 0,
                category: '',
            });
        }
        setImageFile(null);
    }, [record, reset, open]);

    const onSubmit = async (data: any) => {
        const formData = new FormData();
        formData.append('name', data.name);
        formData.append('description', data.description);
        formData.append('price', data.price.toString());
        formData.append('category', data.category);
        if (imageFile) {
            formData.append('image', imageFile);
        }

        if (record) {
            await updateProduct({ id: record._id, formData });
        } else {
            await addProduct(formData);
        }
        onClose();
    };

    return (
        <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
            <DialogTitle>{record ? 'Edit Product' : 'Add Product'}</DialogTitle>
            <form onSubmit={handleSubmit(onSubmit)}>
                <DialogContent>
                    <Stack spacing={2}>
                        <Controller
                            name="name"
                            control={control}
                            render={({ field, fieldState }) => (
                                <TextField
                                    {...field}
                                    label="Name"
                                    error={!!fieldState.error}
                                    helperText={fieldState.error?.message}
                                    fullWidth
                                />
                            )}
                        />
                        <Controller
                            name="description"
                            control={control}
                            render={({ field, fieldState }) => (
                                <TextField
                                    {...field}
                                    label="Description"
                                    error={!!fieldState.error}
                                    helperText={fieldState.error?.message}
                                    fullWidth
                                    multiline
                                    rows={3}
                                />
                            )}
                        />
                        <Controller
                            name="price"
                            control={control}
                            render={({ field, fieldState }) => (
                                <TextField
                                    {...field}
                                    label="Price"
                                    type="number"
                                    error={!!fieldState.error}
                                    helperText={fieldState.error?.message}
                                    fullWidth
                                />
                            )}
                        />
                        <Controller
                            name="category"
                            control={control}
                            render={({ field, fieldState }) => (
                                <TextField
                                    {...field}
                                    label="Category"
                                    error={!!fieldState.error}
                                    helperText={fieldState.error?.message}
                                    fullWidth
                                />
                            )}
                        />
                        <Input
                            type="file"
                            onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                                if (e.target.files && e.target.files.length > 0) {
                                    setImageFile(e.target.files[0]);
                                }
                            }}
                        />
                    </Stack>
                </DialogContent>
                <DialogActions>
                    <Button onClick={onClose}>Cancel</Button>
                    <Button type="submit" variant="contained">
                        Save
                    </Button>
                </DialogActions>
            </form>
        </Dialog>
    );
};

export default ProductForm;
