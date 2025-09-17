import React from 'react';
import Button from './Button';
import styles from './ProductCard.module.css';

const ProductCard = ({ product }) => (
  <div className={styles.card}>
    <img src={product.image} alt={product.title} loading="lazy" className={styles.image} />
    <h2 className={styles.title}>{product.title}</h2>
    <p className={styles.price}>R$ {product.price.toFixed(2)}</p>
    <p className={styles.rating}>★ {product.rating}</p>
    <span className={`${styles.tag} ${product.tag === 'Promo' ? styles.promo : ''}`}>
      {product.tag}
    </span>
    <Button variant="solid">Adicionar</Button>
  </div>
);

export default ProductCard;