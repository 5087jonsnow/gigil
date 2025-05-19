import React from 'react';
import { motion } from 'framer-motion';

interface GiftCardProps {
  title: string;
  description: string;
  price: string;
  imageUrl: string;
  onSelect: () => void;
}

export const GiftCard: React.FC<GiftCardProps> = ({
  title,
  description,
  price,
  imageUrl,
  onSelect,
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -5 }}
      className="bg-white rounded-xl shadow-lg overflow-hidden cursor-pointer
                 transform transition-all duration-300 hover:shadow-xl"
      onClick={onSelect}
    >
      <div className="relative h-48 overflow-hidden">
        <img
          src={imageUrl}
          alt={title}
          className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-300"
        />
        <div className="absolute top-4 right-4 bg-white px-3 py-1 rounded-full shadow-md">
          <span className="text-blue-600 font-semibold">{price}</span>
        </div>
      </div>
      
      <div className="p-4">
        <h3 className="text-xl font-semibold text-gray-800 mb-2">{title}</h3>
        <p className="text-gray-600 text-sm line-clamp-2">{description}</p>
        
        <div className="mt-4 flex items-center justify-between">
          <button
            className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600
                     transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500
                     focus:ring-opacity-50"
          >
            View Details
          </button>
          <div className="flex items-center space-x-1">
            <svg
              className="w-5 h-5 text-yellow-400"
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
            </svg>
            <span className="text-gray-600 text-sm">4.8</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}; 