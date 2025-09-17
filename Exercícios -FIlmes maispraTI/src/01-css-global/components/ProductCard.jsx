import React from 'react';
import Button from './Button';
import '../index.css';

const ProductCard = ({ product }) => (
  <div className="card">
    <img src={product.image} alt={product.title} loading="lazy" />
    <h2 className="title">{product.title}</h2>
    <p className="price">R$ {product.price.toFixed(2)}</p>
    <p className="rating">★ {product.rating}</p>
    <span className={`tag ${product.tag.toLowerCase()}`}>{product.tag}</span>
    <Button variant="solid">Adicionar</Button>
  </div>
);

export default ProductCard;