import React from 'react';
import Button from './Button';

const ProductCard = ({ product }) => (
  <div className="bg-white dark:bg-gray-800 rounded-2xl p-5 shadow-md hover:shadow-xl transition-all duration-300 border border-gray-100 dark:border-gray-700">
    <div className="relative">
      <img
        src={product.image}
        alt={product.title}
        loading="lazy"
        className="w-full aspect-square object-cover rounded-lg"
      />
      <span className={`absolute top-2 left-2 px-2 py-1 text-[0.65rem] font-semibold rounded-full shadow-md ${product.tag === 'Novo' ? 'bg-primary' : 'bg-orange-500'} text-white`}>
        {product.tag}
      </span>
    </div>
    <h2 className="text-sm sm:text-base font-semibold mt-3 text-gray-900 dark:text-gray-100 line-clamp-2">
      {product.title}
    </h2>
    <div className="flex justify-between items-center mt-2 text-sm">
      <p className="font-bold text-gray-700 dark:text-gray-300">R$ {product.price.toFixed(2)}</p>
      <p className="text-yellow-500">★ {product.rating}</p>
    </div>
    <div className="mt-4">
      <Button variant="solid">Adicionar</Button>
    </div>
  </div>
);

export default ProductCard;