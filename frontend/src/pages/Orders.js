import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const Orders = () => {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const { user } = useAuth();
    const navigate = useNavigate();

    useEffect(() => {
        if (!user) {
            navigate('/login');
            return;
        }
        fetchOrders();
    }, [user, navigate]);

    const fetchOrders = async () => {
        try {
            const response = await axios.get('http://localhost:5000/api/orders');
            setOrders(response.data);
        } catch (error) {
            console.error('Error fetching orders:', error);
        }
        setLoading(false);
    };

    if (!user) {
        return null;
    }

    if (loading) {
        return <div style={loadingStyle}>Loading orders...</div>;
    }

    return (
        <div style={containerStyle}>
            <h1 style={headingStyle}>My Orders</h1>
            
            {orders.length === 0 ? (
                <div style={emptyOrdersStyle}>
                    <p>You haven't placed any orders yet</p>
                    <button 
                        onClick={() => navigate('/products')}
                        style={shopButtonStyle}
                    >
                        Start Shopping
                    </button>
                </div>
            ) : (
                <div style={ordersListStyle}>
                    {orders.map(order => (
                        <div key={order._id} style={orderCardStyle}>
                            <div style={orderHeaderStyle}>
                                <div>
                                    <h3 style={orderIdStyle}>Order #{order._id}</h3>
                                    <p style={orderDateStyle}>
                                        Date: {new Date(order.orderDate).toLocaleDateString()}
                                    </p>
                                </div>
                                <div style={orderStatusStyle}>
                                    <span style={statusBadgeStyle}>{order.status}</span>
                                    <p style={orderTotalStyle}>Total: ${order.totalAmount.toFixed(2)}</p>
                                </div>
                            </div>
                            
                            <div style={orderItemsStyle}>
                                <h4 style={itemsHeadingStyle}>Items:</h4>
                                {order.items.map((item, index) => (
                                    <div key={index} style={orderItemStyle}>
                                        <div style={itemInfoStyle}>
                                            <strong>{item.product.name}</strong>
                                            <span>Size: {item.size}</span>
                                            <span>Qty: {item.quantity}</span>
                                        </div>
                                        <div style={itemPriceStyle}>
                                            ${(item.price * item.quantity).toFixed(2)}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

// Styles
const containerStyle = {
    padding: '2rem',
    maxWidth: '800px',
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

const emptyOrdersStyle = {
    textAlign: 'center',
    padding: '4rem 2rem'
};

const shopButtonStyle = {
    padding: '1rem 2rem',
    backgroundColor: '#333',
    color: 'white',
    border: 'none',
    borderRadius: '5px',
    cursor: 'pointer',
    marginTop: '1rem'
};

const ordersListStyle = {
    display: 'flex',
    flexDirection: 'column',
    gap: '1.5rem'
};

const orderCardStyle = {
    border: '1px solid #ddd',
    borderRadius: '8px',
    padding: '1.5rem'
};

const orderHeaderStyle = {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: '1rem',
    paddingBottom: '1rem',
    borderBottom: '1px solid #eee'
};

const orderIdStyle = {
    margin: '0 0 0.5rem 0',
    color: '#333'
};

const orderDateStyle = {
    margin: '0',
    color: '#666',
    fontSize: '0.9rem'
};

const orderStatusStyle = {
    textAlign: 'right'
};

const statusBadgeStyle = {
    display: 'inline-block',
    padding: '0.3rem 0.8rem',
    backgroundColor: '#28a745',
    color: 'white',
    borderRadius: '20px',
    fontSize: '0.8rem',
    fontWeight: 'bold'
};

const orderTotalStyle = {
    margin: '0.5rem 0 0 0',
    fontWeight: 'bold',
    color: '#333'
};

const orderItemsStyle = {
    marginTop: '1rem'
};

const itemsHeadingStyle = {
    margin: '0 0 1rem 0',
    color: '#333'
};

const orderItemStyle = {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '0.8rem',
    backgroundColor: '#f9f9f9',
    borderRadius: '4px',
    marginBottom: '0.5rem'
};

const itemInfoStyle = {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.2rem'
};

const itemPriceStyle = {
    fontWeight: 'bold',
    color: '#333'
};

export default Orders;