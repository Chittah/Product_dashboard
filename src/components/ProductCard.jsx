import React, { useState } from 'react';
import { 
  Button, 
  Dialog, 
  DialogTitle, 
  DialogContent, 
  DialogActions,
  Typography,
  Snackbar,
  Alert,
  Box,
  Chip,
  CardMedia,
  TextField
} from '@mui/material';
import styles from '../styles/ProductCard.module.css';

const ProductCard = ({ product, onAddToCart }) => {
  const { id, name, price, inStock, image } = product;
  const [openDialog, setOpenDialog] = useState(false);
  const [openSnackbar, setOpenSnackbar] = useState(false);
  const [openNotifyDialog, setOpenNotifyDialog] = useState(false);
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [snackbarMessage, setSnackbarMessage] = useState('');

  const handleAddToCart = () => {
    onAddToCart(product);
    setSnackbarMessage(`${name} added to cart! (KSh ${price.toLocaleString()})`);
    setOpenSnackbar(true);
  };

  const handleViewDetails = () => {
    setOpenDialog(true);
  };

  const handleCloseDialog = () => {
    setOpenDialog(false);
  };

  const handleCloseSnackbar = () => {
    setOpenSnackbar(false);
  };

  const handleOpenNotifyDialog = () => {
    setOpenNotifyDialog(true);
  };

  const handleCloseNotifyDialog = () => {
    setOpenNotifyDialog(false);
    setEmail('');
    setPhone('');
  };

  const handleSubmitNotification = () => {
    // Simulate sending notification
    console.log('Notification request sent:', { product: name, email, phone });
    setSnackbarMessage(`We'll notify you at ${email} when ${name} is back in stock!`);
    setOpenSnackbar(true);
    handleCloseNotifyDialog();
  };

  return (
    <>
      <div className={`${styles.card} ${!inStock ? styles.cardOutOfStock : ''}`}>
        <Box 
          sx={{ 
            width: '100%', 
            height: 200, 
            borderRadius: 2, 
            overflow: 'hidden',
            mb: 2,
            backgroundColor: '#f0f0f0'
          }}
        >
          <img 
            src={image} 
            alt={name}
            style={{ 
              width: '100%', 
              height: '100%', 
              objectFit: 'cover' 
            }}
            onError={(e) => {
              e.target.src = 'https://via.placeholder.com/400x400?text=No+Image';
            }}
          />
        </Box>
        
        <h2 className={styles.productName}>{name}</h2>
        
        <p className={`${styles.productPrice} ${!inStock ? styles.productPriceOutOfStock : ''}`}>
          KSh {price.toLocaleString()}
        </p>
        
        <span className={`${styles.stockBadge} ${inStock ? styles.inStock : styles.outOfStock}`}>
          {inStock ? 'In Stock' : 'Out of Stock'}
        </span>
        
        <div className={styles.buttonContainer}>
          {inStock ? (
            <>
              <Button 
                variant="contained" 
                color="primary" 
                fullWidth
                sx={{ mb: 1 }}
                onClick={handleAddToCart}
              >
                Add to Cart
              </Button>
              <Button 
                variant="outlined" 
                color="secondary" 
                fullWidth
                onClick={handleViewDetails}
              >
                View Details
              </Button>
            </>
          ) : (
            <Button 
              variant="outlined" 
              color="primary"
              fullWidth
              onClick={handleOpenNotifyDialog}
            >
              Notify Me
            </Button>
          )}
        </div>
      </div>

      {/* Product Details Dialog */}
      <Dialog 
        open={openDialog} 
        onClose={handleCloseDialog}
        maxWidth="md"
        fullWidth
      >
        <DialogTitle>
          {name}
          <Chip 
            label={inStock ? 'In Stock' : 'Out of Stock'} 
            color={inStock ? 'success' : 'error'}
            size="small"
            sx={{ ml: 2 }}
          />
        </DialogTitle>
        <DialogContent>
          <Box sx={{ py: 2 }}>
            <Box 
              sx={{ 
                width: '100%', 
                maxHeight: 400, 
                borderRadius: 2, 
                overflow: 'hidden',
                mb: 3,
                backgroundColor: '#f0f0f0'
              }}
            >
              <img 
                src={image} 
                alt={name}
                style={{ 
                  width: '100%', 
                  height: '100%', 
                  objectFit: 'contain',
                  maxHeight: 400
                }}
                onError={(e) => {
                  e.target.src = 'https://via.placeholder.com/800x600?text=No+Image+Available';
                }}
              />
            </Box>

            <Typography variant="h4" color="primary" gutterBottom>
              KSh {price.toLocaleString()}
            </Typography>
            
            <Typography variant="h6" gutterBottom sx={{ mt: 3 }}>
              Product Information
            </Typography>
            <Typography variant="body1" paragraph>
              <strong>Product ID:</strong> {id}
            </Typography>
            <Typography variant="body1" paragraph>
              This is a high-quality {name.toLowerCase()} designed for professionals 
              and enthusiasts alike. It features premium materials and cutting-edge 
              technology to deliver exceptional performance.
            </Typography>

            <Typography variant="h6" gutterBottom sx={{ mt: 2 }}>
              Features
            </Typography>
            <Typography variant="body2" component="ul" sx={{ pl: 2 }}>
              <li>Premium quality construction</li>
              <li>Long-lasting durability</li>
              <li>Ergonomic design</li>
              <li>1-year warranty included</li>
              <li>Free delivery within Nairobi</li>
              <li>30-day money-back guarantee</li>
            </Typography>

            <Box sx={{ mt: 3, p: 2, backgroundColor: '#f5f5f5', borderRadius: 2 }}>
              <Typography variant="subtitle2" gutterBottom>
                Payment Options:
              </Typography>
              <Typography variant="body2">
                • M-Pesa • Cash on Delivery • Bank Transfer
              </Typography>
            </Box>
          </Box>
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2 }}>
          <Button onClick={handleCloseDialog} color="secondary">
            Close
          </Button>
          {inStock && (
            <Button 
              onClick={() => {
                handleAddToCart();
                handleCloseDialog();
              }} 
              variant="contained" 
              color="primary"
              size="large"
            >
              Add to Cart - KSh {price.toLocaleString()}
            </Button>
          )}
        </DialogActions>
      </Dialog>

      {/* Notify Me Dialog */}
      <Dialog
        open={openNotifyDialog}
        onClose={handleCloseNotifyDialog}
        maxWidth="sm"
        fullWidth
      >
        <DialogTitle>
          Notify Me - {name}
        </DialogTitle>
        <DialogContent>
          <Box sx={{ py: 2 }}>
            <Typography variant="body1" paragraph>
              Enter your contact details and we'll notify you when this product is back in stock.
            </Typography>
            <TextField
              fullWidth
              label="Email Address"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              margin="normal"
              required
              placeholder="example@email.com"
            />
            <TextField
              fullWidth
              label="Mobile Number (Optional)"
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              margin="normal"
              placeholder="0712345678"
            />
            <Alert severity="info" sx={{ mt: 2 }}>
              Product: {name} - KSh {price.toLocaleString()}
            </Alert>
          </Box>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleCloseNotifyDialog}>
            Cancel
          </Button>
          <Button 
            onClick={handleSubmitNotification}
            variant="contained"
            disabled={!email}
          >
            Notify Me
          </Button>
        </DialogActions>
      </Dialog>

      {/* Snackbar Notification */}
      <Snackbar
        open={openSnackbar}
        autoHideDuration={4000}
        onClose={handleCloseSnackbar}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert 
          onClose={handleCloseSnackbar} 
          severity="success" 
          sx={{ width: '100%' }}
        >
          {snackbarMessage}
        </Alert>
      </Snackbar>
    </>
  );
};

export default ProductCard;
