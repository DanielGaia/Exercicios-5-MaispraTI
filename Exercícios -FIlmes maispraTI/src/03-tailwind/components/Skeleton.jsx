import React from 'react';

const Skeleton = () => (
  <div className="bg-gray-200 dark:bg-gray-800 rounded-xl p-4 animate-pulse shadow-md">
    <div className="w-full aspect-square bg-gray-300 dark:bg-gray-700 rounded-md mb-3" />
    <div className="h-4 bg-gray-300 dark:bg-gray-700 rounded mb-2" />
    <div className="h-4 bg-gray-300 dark:bg-gray-700 rounded w-2/3" />
  </div>
);

export default Skeleton;