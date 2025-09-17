import React from 'react';
import styles from './Skeleton.module.css';

const Skeleton = () => (
  <div className={styles.skeleton}>
    <div className={styles.imagePlaceholder} />
    <div className={styles.textPlaceholder} />
    <div className={`${styles.textPlaceholder} ${styles.short}`} />
  </div>
);

export default Skeleton;