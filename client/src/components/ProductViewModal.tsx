import React from 'react';
import {
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    Button,
    Typography,
    Box,
    Grid,
    Divider,
} from '@mui/material';

interface ProductViewModalProps {
    open: boolean;
    onClose: () => void;
    product: any;
}

const ProductViewModal: React.FC<ProductViewModalProps> = ({ open, onClose, product }) => {
    if (!product) return null;

    return (
        <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
            <DialogTitle>
                <Typography variant="h5" component="div" align="center" fontWeight="bold">
                    Product Details
                </Typography>
            </DialogTitle>
            <DialogContent dividers>
                <Grid container spacing={2}>
                    <Grid item xs={12} display="flex" justifyContent="center">
                        {product.imageUrl ? (
                            <Box
                                component="img"
                                src={`http://localhost:5000${product.imageUrl}`}
                                alt={product.name}
                                sx={{
                                    maxWidth: '100%',
                                    maxHeight: 250,
                                    objectFit: 'contain',
                                    borderRadius: 2,
                                    border: '1px solid #ddd',
                                }}
                            />
                        ) : (
                            <Box
                                sx={{
                                    width: '100%',
                                    height: 200,
                                    bgcolor: 'grey.300',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    borderRadius: 2,
                                }}
                            >
                                <Typography variant="caption">No Image Available</Typography>
                            </Box>
                        )}
                    </Grid>

                    <Grid item xs={12}>
                        <Divider sx={{ my: 1 }} />
                    </Grid>

                    <Grid item xs={12}>
                        <Typography variant="subtitle2" color="text.secondary">
                            Name
                        </Typography>
                        <Typography variant="h6">{product.name}</Typography>
                    </Grid>

                    <Grid item xs={6}>
                        <Typography variant="subtitle2" color="text.secondary">
                            Category
                        </Typography>
                        <Typography variant="body1">{product.category}</Typography>
                    </Grid>

                    <Grid item xs={6}>
                        <Typography variant="subtitle2" color="text.secondary">
                            Price
                        </Typography>
                        <Typography variant="body1" color="primary.main" fontWeight="bold">
                            ${product.price}
                        </Typography>
                    </Grid>

                    {product.description && (
                        <Grid item xs={12}>
                            <Typography variant="subtitle2" color="text.secondary">
                                Description
                            </Typography>
                            <Typography variant="body2" sx={{ whiteSpace: 'pre-line' }}>
                                {product.description}
                            </Typography>
                        </Grid>
                    )}
                </Grid>
            </DialogContent>
            <DialogActions sx={{ p: 2 }}>
                <Button onClick={onClose} variant="outlined" color="primary">
                    Close
                </Button>
            </DialogActions>
        </Dialog>
    );
};

export default ProductViewModal;
