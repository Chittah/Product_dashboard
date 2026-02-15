import React, { useState } from 'react';
import {
  Drawer,
  Box,
  Typography,
  IconButton,
  List,
  ListItem,
  ListItemText,
  ListItemAvatar,
  Avatar,
  Button,
  Divider,
  Badge,
  Chip,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Radio,
  RadioGroup,
  FormControlLabel,
  FormControl,
  FormLabel,
  Alert,
  Snackbar,
} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import DeleteIcon from '@mui/icons-material/Delete';

const ShoppingCart = ({ open, onClose, cartItems, onRemoveItem, onClearCart }) => {
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('mpesa');
  const [mpesaNumber, setMpesaNumber] = useState('');
  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState('');

  const calculateTotal = () => {
    return cartItems.reduce((total, item) => total + (item.price * item.quantity), 0);
  };

  const totalItems = cartItems.reduce((total, item) => total + item.quantity, 0);
  const subtotal = calculateTotal();
  const tax = subtotal * 0.16;
  const grandTotal = subtotal + tax;

  const handleCheckout = () => {
    setCheckoutOpen(true);
  };

  const handleCloseCheckout = () => {
    setCheckoutOpen(false);
    setEmail('');
    setPhone('');
    setMpesaNumber('');
  };

  const handleProcessPayment = () => {
    // Simulate payment processing and email sending
    const orderSummary = {
      items: cartItems,
      subtotal,
      tax,
      total: grandTotal,
      email,
      phone,
      paymentMethod,
      mpesaNumber: paymentMethod === 'mpesa' ? mpesaNumber : null,
      orderDate: new Date().toLocaleString(),
    };

    console.log('Order processed:', orderSummary);
    console.log('Sending confirmation email to:', email);

    // Simulate email content
    const emailContent = `
      Order Confirmation
      ==================
      Thank you for your order!
      
      Order Details:
      ${cartItems.map(item => `- ${item.name} x${item.quantity}: KSh ${(item.price * item.quantity).toLocaleString()}`).join('\\n')}
      
      Subtotal: KSh ${subtotal.toLocaleString()}
      Tax (16%): KSh ${tax.toLocaleString()}
      Total: KSh ${grandTotal.toLocaleString()}
      
      Payment Method: ${paymentMethod === 'mpesa' ? `M-Pesa (${mpesaNumber})` : paymentMethod === 'cod' ? 'Cash on Delivery' : 'Bank Transfer'}
      
      Your order will be delivered within 3-5 business days.
    `;

    console.log('Email content:', emailContent);

    setSnackbarMessage(`Order confirmed! Confirmation email sent to ${email}`)
    setSnackbarOpen(true);
    handleCloseCheckout();
    onClearCart();
    onClose();
  };

  return (
    <Drawer
      anchor="right"
      open={open}
      onClose={onClose}
      sx={{
        '& .MuiDrawer-paper': {
          width: { xs: '100%', sm: 400 },
          padding: 2,
        },
      }}
    >
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <ShoppingCartIcon color="primary" />
          <Typography variant="h5" component="h2">
            Shopping Cart
          </Typography>
          <Badge badgeContent={totalItems} color="primary" />
        </Box>
        <IconButton onClick={onClose}>
          <CloseIcon />
        </IconButton>
      </Box>

      <Divider sx={{ mb: 2 }} />

      {cartItems.length === 0 ? (
        <Box sx={{ textAlign: 'center', py: 4 }}>
          <ShoppingCartIcon sx={{ fontSize: 64, color: 'text.secondary', mb: 2 }} />
          <Typography variant="h6" color="text.secondary">
            Your cart is empty
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
            Add some products to get started!
          </Typography>
        </Box>
      ) : (
        <>
          <List sx={{ flexGrow: 1, overflow: 'auto' }}>
            {cartItems.map((item) => (
              <ListItem
                key={item.id}
                sx={{
                  border: '1px solid #e0e0e0',
                  borderRadius: 2,
                  mb: 2,
                  backgroundColor: '#fafafa',
                }}
                secondaryAction={
                  <IconButton 
                    edge="end" 
                    aria-label="delete"
                    onClick={() => onRemoveItem(item.id)}
                    color="error"
                  >
                    <DeleteIcon />
                  </IconButton>
                }
              >
                <ListItemAvatar>
                  <Avatar
                    src={item.image}
                    alt={item.name}
                    variant="rounded"
                    sx={{ width: 56, height: 56, mr: 2 }}
                  />
                </ListItemAvatar>
                <ListItemText
                  primary={
                    <Typography variant="subtitle1" fontWeight="bold">
                      {item.name}
                    </Typography>
                  }
                  secondary={
                    <Box>
                      <Typography variant="body2" color="primary" fontWeight="bold">
                        KSh {item.price.toLocaleString()}
                      </Typography>
                      <Chip 
                        label={`Qty: ${item.quantity}`} 
                        size="small" 
                        sx={{ mt: 0.5 }}
                      />
                    </Box>
                  }
                />
              </ListItem>
            ))}
          </List>

          <Divider sx={{ my: 2 }} />

          <Box sx={{ mb: 2 }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
              <Typography variant="body1">Subtotal:</Typography>
              <Typography variant="body1">
                KSh {subtotal.toLocaleString()}
              </Typography>
            </Box>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
              <Typography variant="body1">Tax (16%):</Typography>
              <Typography variant="body1">
                KSh {tax.toLocaleString()}
              </Typography>
            </Box>
            <Divider sx={{ my: 1 }} />
            <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
              <Typography variant="h6" fontWeight="bold">
                Total:
              </Typography>
              <Typography variant="h6" fontWeight="bold" color="primary">
                KSh {grandTotal.toLocaleString()}
              </Typography>
            </Box>
          </Box>

          <Box sx={{ display: 'flex', gap: 1 }}>
            <Button
              variant="outlined"
              color="error"
              fullWidth
              onClick={onClearCart}
            >
              Clear Cart
            </Button>
            <Button
              variant="contained"
              color="primary"
              fullWidth
              onClick={handleCheckout}
            >
              Checkout
            </Button>
          </Box>
        </>
      )}

      {/* Checkout Dialog */}
      <Dialog
        open={checkoutOpen}
        onClose={handleCloseCheckout}
        maxWidth="sm"
        fullWidth
      >
        <DialogTitle>Checkout</DialogTitle>
        <DialogContent>
          <Box sx={{ py: 2 }}>
            <Alert severity="info" sx={{ mb: 3 }}>
              Total Amount: KSh {grandTotal.toLocaleString()}
            </Alert>

            <Typography variant="h6" gutterBottom>
              Contact Information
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
              label="Phone Number"
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              margin="normal"
              required
              placeholder="0712345678"
            />

            <FormControl component="fieldset" sx={{ mt: 3, width: '100%' }}>
              <FormLabel component="legend">Payment Method</FormLabel>
              <RadioGroup
                value={paymentMethod}
                onChange={(e) => setPaymentMethod(e.target.value)}
              >
                <FormControlLabel 
                  value="mpesa" 
                  control={<Radio />} 
                  label="M-Pesa"
                />
                {paymentMethod === 'mpesa' && (
                  <TextField
                    fullWidth
                    label="M-Pesa Number"
                    type="tel"
                    value={mpesaNumber}
                    onChange={(e) => setMpesaNumber(e.target.value)}
                    margin="normal"
                    required
                    placeholder="0712345678"
                    sx={{ ml: 4 }}
                  />
                )}
                <FormControlLabel 
                  value="cod" 
                  control={<Radio />} 
                  label="Cash on Delivery"
                />
                <FormControlLabel 
                  value="bank" 
                  control={<Radio />} 
                  label="Bank Transfer"
                />
              </RadioGroup>
            </FormControl>

            <Box sx={{ mt: 3, p: 2, backgroundColor: '#e3f2fd', borderRadius: 2 }}>
              <Typography variant="subtitle2" fontWeight="bold" gutterBottom>
                Order Summary
              </Typography>
              <Typography variant="body2">
                {totalItems} items • KSh {grandTotal.toLocaleString()}
              </Typography>
              <Typography variant="caption" color="text.secondary" sx={{ mt: 1, display: 'block' }}>
                A confirmation email will be sent to your email address.
              </Typography>
            </Box>
          </Box>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleCloseCheckout}>
            Cancel
          </Button>
          <Button 
            onClick={handleProcessPayment}
            variant="contained"
            color="primary"
            disabled={!email || !phone || (paymentMethod === 'mpesa' && !mpesaNumber)}
          >
            Complete Order
          </Button>
        </DialogActions>
      </Dialog>

      {/* Order Confirmation Snackbar */}
      <Snackbar
        open={snackbarOpen}
        autoHideDuration={5000}
        onClose={() => setSnackbarOpen(false)}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert 
          onClose={() => setSnackbarOpen(false)} 
          severity="success" 
          sx={{ width: '100%' }}
        >
          {snackbarMessage}
        </Alert>
      </Snackbar>
    </Drawer>
  );
};

export default ShoppingCart;
