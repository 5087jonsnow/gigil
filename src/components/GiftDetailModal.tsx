import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface GiftDetailModalProps {
  isOpen: boolean;
  onClose: () => void;
  gift: {
    title: string;
    description: string;
    price: string;
    imageUrl: string;
    features?: string[];
  };
}

export const GiftDetailModal: React.FC<GiftDetailModalProps> = ({
  isOpen,
  onClose,
  gift,
}) => {
  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4"
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.9, opacity: 0 }}
          className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="relative">
            <img
              src={gift.imageUrl}
              alt={gift.title}
              className="w-full h-64 object-cover rounded-t-2xl"
            />
            <button
              onClick={onClose}
              className="absolute top-4 right-4 bg-white rounded-full p-2 shadow-lg
                       hover:bg-gray-100 transition-colors"
            >
              <svg
                className="w-6 h-6 text-gray-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
          </div>

          <div className="p-6">
            <div className="flex justify-between items-start mb-4">
              <h2 className="text-2xl font-bold text-gray-800">{gift.title}</h2>
              <span className="text-xl font-semibold text-blue-600">
                {gift.price}
              </span>
            </div>

            <p className="text-gray-600 mb-6">{gift.description}</p>

            {gift.features && (
              <div className="mb-6">
                <h3 className="text-lg font-semibold text-gray-800 mb-3">
                  Features
                </h3>
                <ul className="space-y-2">
                  {gift.features.map((feature, index) => (
                    <li key={index} className="flex items-center text-gray-600">
                      <svg
                        className="w-5 h-5 text-green-500 mr-2"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M5 13l4 4L19 7"
                        />
                      </svg>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="flex space-x-4">
              <button
                className="flex-1 bg-blue-500 text-white px-6 py-3 rounded-lg
                         hover:bg-blue-600 transition-colors focus:outline-none
                         focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50"
              >
                Add to Cart
              </button>
              <button
                className="flex-1 border border-blue-500 text-blue-500 px-6 py-3
                         rounded-lg hover:bg-blue-50 transition-colors focus:outline-none
                         focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50"
              >
                Save for Later
              </button>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}; 