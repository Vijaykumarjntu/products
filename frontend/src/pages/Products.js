import React, { useState, useEffect } from 'react';
import axios from 'axios';
// import { Link } from 'react-router-dom';

const Products = () => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [filters, setFilters] = useState({
        search: '',
        category: '',
        size: '',
        minPrice: '',
        maxPrice: ''
    });
    const [pagination, setPagination] = useState({
        currentPage: 1,
        totalPages: 1,
        totalProducts: 0
    });
    
    const fetchProducts = async (page = 1) => {
        setLoading(true);
        try {
            const params = new URLSearchParams({
                page: page,
                limit: 9,
                ...filters
            });

            const response = await axios.get(`http://localhost:5000/api/products?${params}`);
            setProducts(response.data.products);
            setPagination({
                currentPage: response.data.currentPage,
                totalPages: response.data.totalPages,
                totalProducts: response.data.totalProducts
            });
        } catch (error) {
            console.error('Error fetching products:', error);
        }
        setLoading(false);
    };

    useEffect(() => {
        fetchProducts();
    },[]);

    const handleFilterChange = (key, value) => {
        setFilters(prev => ({
            ...prev,
            [key]: value
        }));
    };

    const handleSearch = (e) => {
        e.preventDefault();
        fetchProducts(1);
    };

    const handlePageChange = (newPage) => {
        fetchProducts(newPage);
    };

    const addToCart = async (productId, size) => {
        try {
            await axios.post('http://localhost:5000/api/cart/add', {
                productId,
                size,
                quantity: 1
            });
            alert('Product added to cart!');
        } catch (error) {
            alert('Error adding to cart: ' + (error.response?.data?.message || 'Something went wrong'));
        }
    };

    return (
        <div style={containerStyle}>
            <h1 style={headingStyle}>Our Products</h1>
            
            {/* Filters */}
            <form onSubmit={handleSearch} style={filtersStyle}>
                <div style={filterRowStyle}>
                    <input
                        type="text"
                        placeholder="Search products..."
                        value={filters.search}
                        onChange={(e) => handleFilterChange('search', e.target.value)}
                        style={searchInputStyle}
                    />
                    
                    <select
                        value={filters.category}
                        onChange={(e) => handleFilterChange('category', e.target.value)}
                        style={selectStyle}
                    >
                        <option value="">All Categories</option>
                        <option value="Men">Men</option>
                        <option value="Women">Women</option>
                        <option value="Kids">Kids</option>
                    </select>
                    
                    <select
                        value={filters.size}
                        onChange={(e) => handleFilterChange('size', e.target.value)}
                        style={selectStyle}
                    >
                        <option value="">All Sizes</option>
                        <option value="S">Small</option>
                        <option value="M">Medium</option>
                        <option value="L">Large</option>
                        <option value="XL">Extra Large</option>
                    </select>
                    
                    <button type="submit" style={filterButtonStyle}>
                        Apply Filters
                    </button>
                </div>
                
                <div style={priceFilterStyle}>
                    <input
                        type="number"
                        placeholder="Min Price"
                        value={filters.minPrice}
                        onChange={(e) => handleFilterChange('minPrice', e.target.value)}
                        style={priceInputStyle}
                    />
                    <span style={priceSeparatorStyle}>-</span>
                    <input
                        type="number"
                        placeholder="Max Price"
                        value={filters.maxPrice}
                        onChange={(e) => handleFilterChange('maxPrice', e.target.value)}
                        style={priceInputStyle}
                    />
                </div>
            </form>

            {/* Products Grid */}
            {loading ? (
                <div style={loadingStyle}>Loading products...</div>
            ) : (
                <>
                    <div style={productsGridStyle}>
                        {products.map(product =>  (
                            <div key={product._id} style={productCardStyle}>
                                <div style={imagePlaceholderStyle}>
                                    {product.imageUrl ? (
                                        <img 
                                            src={`http://localhost:5000${product.imageUrl}`} 
                                            alt={product.name}
                                            style={imageStyle}
                                        />
                                    ) : (
                                        <div style={placeholderTextStyle}>Image</div>
                                    )}
                                </div>
                                <h3 style={productNameStyle}>{product.name}</h3>
                                <p style={productDescStyle}>{product.description}</p>
                                <p style={productPriceStyle}>${product.price}</p>
                                <p style={productCategoryStyle}>Category: {product.category}</p>
                                
                                <div style={sizeSelectionStyle}>
                                    <select style={sizeSelectStyle} defaultValue=""  id={`size-${product._id}`}>
                                        <option value="" disabled>Select Size</option>
                                        {product.sizes?.map(size => (
                                            <option key={size} value={size}>{size}</option>
                                        ))}
                                    </select>
                                    <button 
                                        onClick={() => {
                                            const sizeSelect = document.querySelector(`#size-${product._id}`);
                                            const selectedSize = sizeSelect?.value;
                                            if (selectedSize) {
                                                addToCart(product._id, selectedSize);
                                            } else {
                                                alert('Please select a size');
                                            }
                                        }}
                                        style={addToCartButtonStyle}
                                    >
                                        Add to Cart
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Pagination */}
                    {pagination.totalPages > 1 && (
                        <div style={paginationStyle}>
                            <button
                                disabled={pagination.currentPage === 1}
                                onClick={() => handlePageChange(pagination.currentPage - 1)}
                                style={pageButtonStyle}
                            >
                                Previous
                            </button>
                            
                            <span style={pageInfoStyle}>
                                Page {pagination.currentPage} of {pagination.totalPages}
                            </span>
                            
                            <button
                                disabled={pagination.currentPage === pagination.totalPages}
                                onClick={() => handlePageChange(pagination.currentPage + 1)}
                                style={pageButtonStyle}
                            >
                                Next
                            </button>
                        </div>
                    )}
                </>
            )}
        </div>
    );
};

// Styles
const containerStyle = {
    padding: '2rem'
};

const headingStyle = {
    textAlign: 'center',
    marginBottom: '2rem',
    color: '#333'
};

const filtersStyle = {
    marginBottom: '2rem',
    padding: '1rem',
    border: '1px solid #ddd',
    borderRadius: '8px'
};

const filterRowStyle = {
    display: 'flex',
    gap: '1rem',
    alignItems: 'center',
    flexWrap: 'wrap',
    marginBottom: '1rem'
};

const searchInputStyle = {
    flex: '2',
    padding: '0.5rem',
    border: '1px solid #ddd',
    borderRadius: '4px'
};

const selectStyle = {
    flex: '1',
    padding: '0.5rem',
    border: '1px solid #ddd',
    borderRadius: '4px'
};

const filterButtonStyle = {
    padding: '0.5rem 1rem',
    backgroundColor: '#333',
    color: 'white',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer'
};

const priceFilterStyle = {
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem'
};

const priceInputStyle = {
    width: '100px',
    padding: '0.5rem',
    border: '1px solid #ddd',
    borderRadius: '4px'
};

const priceSeparatorStyle = {
    color: '#666'
};

const productsGridStyle = {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
    gap: '2rem',
    marginBottom: '2rem'
};

const productCardStyle = {
    border: '1px solid #ddd',
    borderRadius: '8px',
    padding: '1rem',
    textAlign: 'center'
};

const imagePlaceholderStyle = {
    width: '100%',
    height: '200px',
    backgroundColor: '#f5f5f5',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: '1rem',
    borderRadius: '4px'
};

const imageStyle = {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    borderRadius: '4px'
};

const placeholderTextStyle = {
    color: '#999'
};

const productNameStyle = {
    fontSize: '1.2rem',
    marginBottom: '0.5rem',
    color: '#333'
};

const productDescStyle = {
    color: '#666',
    marginBottom: '0.5rem',
    fontSize: '0.9rem'
};

const productPriceStyle = {
    fontSize: '1.1rem',
    fontWeight: 'bold',
    color: '#333',
    marginBottom: '0.5rem'
};

const productCategoryStyle = {
    color: '#888',
    fontSize: '0.8rem',
    marginBottom: '1rem'
};

const sizeSelectionStyle = {
    display: 'flex',
    gap: '0.5rem',
    alignItems: 'center'
};

const sizeSelectStyle = {
    flex: '1',
    padding: '0.5rem',
    border: '1px solid #ddd',
    borderRadius: '4px'
};

const addToCartButtonStyle = {
    padding: '0.5rem 1rem',
    backgroundColor: '#28a745',
    color: 'white',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer'
};

const loadingStyle = {
    textAlign: 'center',
    fontSize: '1.2rem',
    color: '#666',
    padding: '2rem'
};

const paginationStyle = {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    gap: '1rem',
    marginTop: '2rem'
};

const pageButtonStyle = {
    padding: '0.5rem 1rem',
    border: '1px solid #ddd',
    backgroundColor: 'white',
    borderRadius: '4px',
    cursor: 'pointer'
};

const pageInfoStyle = {
    color: '#666'
};

export default Products;