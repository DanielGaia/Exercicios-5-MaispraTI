import React from 'react';
import '../index.css';

const Skeleton = () => (
  <div className="card skeleton">
    <div className="image-placeholder" />
    <div className="text-placeholder" />
    <div className="text-placeholder short" />
  </div>
);

export default Skeleton;