import React from 'react';
import ProductCard from './ProductCard';
import { Box, Typography, Alert } from '@mui/material';

const ProductList = ({ products, onAddToCart }) => {
  // Check if there are any products in stock
  const hasInStockProducts = products.some(product => product.inStock);
  
  // Filter out-of-stock products for conditional display
  const inStockCount = products.filter(product => product.inStock).length;
  const outOfStockCount = products.length - inStockCount;

  return (
    <>
      <Box sx={{ mb: 3 }}>
        <Typography variant="h4" component="h1" gutterBottom>
          Product Catalog
        </Typography>
        <Typography variant="body1" color="text.secondary">
          {inStockCount} products in stock • {outOfStockCount} out of stock
        </Typography>
      </Box>

      {!hasInStockProducts && (
        <Alert severity="warning" sx={{ mb: 3 }}>
          No products are currently in stock. Please check back later!
        </Alert>
      )}

      {products.length === 0 ? (
        <Alert severity="info">
          No products available at the moment.
        </Alert>
      ) : (
        <Box 
          sx={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
            gap: 3,
            pb: 4
          }}
        >
          {products.map((product) => (
            <ProductCard key={product.id} product={product} onAddToCart={onAddToCart} />
          ))}
        </Box>
      )}
    </>
  );
};

export default ProductList;
