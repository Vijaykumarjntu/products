import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/');
    };

    return (
        <nav style={navStyle}>
            <div style={containerStyle}>
                <Link to="/" style={brandStyle}>
                    Clothing Brand
                </Link>
                
                <ul style={navListStyle}>
                    <li><Link to="/" style={linkStyle}>Home</Link></li>
                    <li><Link to="/products" style={linkStyle}>Products</Link></li>
                    
                    {user ? (
                        <>
                            <li><Link to="/cart" style={linkStyle}>Cart</Link></li>
                            <li><Link to="/orders" style={linkStyle}>Orders</Link></li>
                            <li>
                                <span style={userStyle}>Hello, {user.name}</span>
                                <button onClick={handleLogout} style={logoutButtonStyle}>
                                    Logout
                                </button>
                            </li>
                        </>
                    ) : (
                        <>
                            <li><Link to="/cart" style={linkStyle}>Cart</Link></li>
                            <li><Link to="/login" style={linkStyle}>Login</Link></li>
                            <li><Link to="/register" style={linkStyle}>Register</Link></li>
                        </>
                    )}
                </ul>
            </div>
        </nav>
    );
};

// Inline styles for simplicity
const navStyle = {
    backgroundColor: '#333',
    padding: '1rem 0',
    color: 'white'
};

const containerStyle = {
    maxWidth: '1200px',
    margin: '0 auto',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '0 1rem'
};

const brandStyle = {
    color: 'white',
    textDecoration: 'none',
    fontSize: '1.5rem',
    fontWeight: 'bold'
};

const navListStyle = {
    display: 'flex',
    listStyle: 'none',
    gap: '2rem',
    alignItems: 'center'
};

const linkStyle = {
    color: 'white',
    textDecoration: 'none'
};

const userStyle = {
    marginRight: '1rem'
};

const logoutButtonStyle = {
    background: 'transparent',
    border: '1px solid white',
    color: 'white',
    padding: '0.3rem 0.8rem',
    borderRadius: '4px',
    cursor: 'pointer'
};

export default Navbar;