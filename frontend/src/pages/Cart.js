import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';

const Cart = () => {
    const [cart, setCart] = useState([]);
    const [loading, setLoading] = useState(true);
    const { user } = useAuth();
    const navigate = useNavigate();

    const fetchCart = async () => {
        try {
            const response = await axios.get('http://localhost:5000/api/cart');
            setCart(response.data);
        } catch (error) {
            console.error('Error fetching cart:', error);
        }
        setLoading(false);
    };

    useEffect(() => {
        fetchCart();
    }, []);

    const updateQuantity = async (itemId, newQuantity) => {
        try {
            await axios.put(`http://localhost:5000/api/cart/${itemId}`, {
                quantity: newQuantity
            });
            fetchCart(); // Refresh cart
        } catch (error) {
            alert('Error updating cart: ' + (error.response?.data?.message || 'Something went wrong'));
        }
    };

    const removeItem = async (itemId) => {
        try {
            await axios.delete(`http://localhost:5000/api/cart/${itemId}`);
            fetchCart(); // Refresh cart
        } catch (error) {
            alert('Error removing item: ' + (error.response?.data?.message || 'Something went wrong'));
        }
    };

    const calculateTotal = () => {
        return cart.reduce((total, item) => {
            return total + (item.product.price * item.quantity);
        }, 0);
    };

    const handleCheckout = async () => {
        if (!user) {
            alert('Please login to checkout');
            navigate('/login');
            return;
        }

        try {
            await axios.post('http://localhost:5000/api/orders');
            alert('Order placed successfully! Check your email for confirmation.');
            setCart([]); // Clear local cart state
            navigate('/orders');
        } catch (error) {
            alert('Checkout failed: ' + (error.response?.data?.message || 'Something went wrong'));
        }
    };

    if (loading) {
        return <div style={loadingStyle}>Loading cart...</div>;
    }

    return (
        <div style={containerStyle}>
            <h1 style={headingStyle}>Shopping Cart</h1>
            
            {cart.length === 0 ? (
                <div style={emptyCartStyle}>
                    <p>Your cart is empty</p>
                    <Link to="/products" style={shopButtonStyle}>
                        Continue Shopping
                    </Link>
                </div>
            ) : (
                <div style={cartLayoutStyle}>
                    <div style={cartItemsStyle}>
                        {cart.map(item => (
                            <div key={item._id} style={cartItemStyle}>
                                <div style={itemImageStyle}>
                                    {item.product.imageUrl ? (
                                        <img 
                                            src={item.product.imageUrl} 
                                            alt={item.product.name}
                                            style={imageStyle}
                                        />
                                    ) : (
                                        <div style={imagePlaceholderStyle}>Image</div>
                                    )}
                                </div>
                                
                                <div style={itemDetailsStyle}>
                                    <h3 style={itemNameStyle}>{item.product.name}</h3>
                                    <p style={itemDescStyle}>{item.product.description}</p>
                                    <p style={itemSizeStyle}>Size: {item.size}</p>
                                    <p style={itemPriceStyle}>${item.product.price}</p>
                                </div>
                                
                                <div style={quantityControlsStyle}>
                                    <button 
                                        onClick={() => updateQuantity(item._id, item.quantity - 1)}
                                        disabled={item.quantity <= 1}
                                        style={quantityButtonStyle}
                                    >
                                        -
                                    </button>
                                    <span style={quantityStyle}>{item.quantity}</span>
                                    <button 
                                        onClick={() => updateQuantity(item._id, item.quantity + 1)}
                                        style={quantityButtonStyle}
                                    >
                                        +
                                    </button>
                                </div>
                                
                                <div style={itemTotalStyle}>
                                    ${(item.product.price * item.quantity).toFixed(2)}
                                </div>
                                
                                <button 
                                    onClick={() => removeItem(item._id)}
                                    style={removeButtonStyle}
                                >
                                    Remove
                                </button>
                            </div>
                        ))}
                    </div>
                    
                    <div style={summaryStyle}>
                        <h3 style={summaryHeadingStyle}>Order Summary</h3>
                        <div style={summaryRowStyle}>
                            <span>Subtotal:</span>
                            <span>${calculateTotal().toFixed(2)}</span>
                        </div>
                        <div style={summaryRowStyle}>
                            <span>Shipping:</span>
                            <span>$0.00</span>
                        </div>
                        <div style={summaryRowStyle}>
                            <span>Tax:</span>
                            <span>$0.00</span>
                        </div>
                        <div style={totalRowStyle}>
                            <span><strong>Total:</strong></span>
                            <span><strong>${calculateTotal().toFixed(2)}</strong></span>
                        </div>
                        
                        <button 
                            onClick={handleCheckout}
                            style={checkoutButtonStyle}
                        >
                            {user ? 'Proceed to Checkout' : 'Login to Checkout'}
                        </button>
                        
                        {!user && (
                            <p style={loginPromptStyle}>
                                Please login to complete your purchase
                            </p>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
};

// Styles
const containerStyle = {
    padding: '2rem',
    maxWidth: '1200px',
    margin: '0 auto'
};

const headingStyle = {
    textAlign: 'center',
    marginBottom: '2rem',
    color: '#333'
};

const loadingStyle = {
    textAlign: 'center',
    fontSize: '1.2rem',
    color: '#666',
    padding: '2rem'
};

const emptyCartStyle = {
    textAlign: 'center',
    padding: '4rem 2rem'
};

const shopButtonStyle = {
    display: 'inline-block',
    marginTop: '1rem',
    padding: '1rem 2rem',
    backgroundColor: '#333',
    color: 'white',
    textDecoration: 'none',
    borderRadius: '5px'
};

const cartLayoutStyle = {
    display: 'grid',
    gridTemplateColumns: '2fr 1fr',
    gap: '2rem',
    alignItems: 'start'
};

const cartItemsStyle = {
    display: 'flex',
    flexDirection: 'column',
    gap: '1rem'
};

const cartItemStyle = {
    display: 'grid',
    gridTemplateColumns: '100px 1fr auto auto auto',
    gap: '1rem',
    alignItems: 'center',
    padding: '1rem',
    border: '1px solid #ddd',
    borderRadius: '8px'
};

const itemImageStyle = {
    width: '100px',
    height: '100px',
    backgroundColor: '#f5f5f5',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: '4px'
};

const imageStyle = {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    borderRadius: '4px'
};

const imagePlaceholderStyle = {
    color: '#999'
};

const itemDetailsStyle = {
    flex: '1'
};

const itemNameStyle = {
    margin: '0 0 0.5rem 0',
    color: '#333'
};

const itemDescStyle = {
    margin: '0 0 0.5rem 0',
    color: '#666',
    fontSize: '0.9rem'
};

const itemSizeStyle = {
    margin: '0 0 0.5rem 0',
    color: '#888',
    fontSize: '0.8rem'
};

const itemPriceStyle = {
    margin: '0',
    fontWeight: 'bold',
    color: '#333'
};

const quantityControlsStyle = {
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem'
};

const quantityButtonStyle = {
    width: '30px',
    height: '30px',
    border: '1px solid #ddd',
    backgroundColor: 'white',
    borderRadius: '4px',
    cursor: 'pointer'
};

const quantityStyle = {
    padding: '0 1rem',
    fontWeight: 'bold'
};

const itemTotalStyle = {
    fontWeight: 'bold',
    fontSize: '1.1rem',
    color: '#333'
};

const removeButtonStyle = {
    padding: '0.5rem 1rem',
    backgroundColor: '#dc3545',
    color: 'white',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer'
};

const summaryStyle = {
    padding: '1.5rem',
    border: '1px solid #ddd',
    borderRadius: '8px',
    backgroundColor: '#f9f9f9'
};

const summaryHeadingStyle = {
    margin: '0 0 1rem 0',
    color: '#333'
};

const summaryRowStyle = {
    display: 'flex',
    justifyContent: 'space-between',
    marginBottom: '0.5rem',
    color: '#666'
};

const totalRowStyle = {
    display: 'flex',
    justifyContent: 'space-between',
    margin: '1rem 0',
    paddingTop: '1rem',
    borderTop: '1px solid #ddd',
    fontSize: '1.1rem'
};

const checkoutButtonStyle = {
    width: '100%',
    padding: '1rem',
    backgroundColor: '#28a745',
    color: 'white',
    border: 'none',
    borderRadius: '4px',
    fontSize: '1.1rem',
    cursor: 'pointer',
    marginBottom: '1rem'
};

const loginPromptStyle = {
    textAlign: 'center',
    color: '#666',
    fontSize: '0.9rem',
    margin: '0'
};

export default Cart;