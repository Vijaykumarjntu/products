import React from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
    return (
        <div style={containerStyle}>
            <h1 style={headingStyle}>Welcome to Our Clothing Store</h1>
            <p style={textStyle}>
                Discover the latest fashion trends for Men, Women, and Kids.
            </p>
            <Link to="/products" style={buttonStyle}>
                Shop Now
            </Link>
        </div>
    );
};

const containerStyle = {
    textAlign: 'center',
    padding: '4rem 2rem'
};

const headingStyle = {
    fontSize: '2.5rem',
    marginBottom: '1rem',
    color: '#333'
};

const textStyle = {
    fontSize: '1.2rem',
    marginBottom: '2rem',
    color: '#666'
};

const buttonStyle = {
    display: 'inline-block',
    padding: '1rem 2rem',
    backgroundColor: '#333',
    color: 'white',
    textDecoration: 'none',
    borderRadius: '5px',
    fontSize: '1.1rem'
};

export default Home;