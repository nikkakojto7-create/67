import React from 'react';
import { motion } from 'framer-motion';
import { ShoppingBasket } from 'lucide-react';

interface Product {
  id: number;
  title: string;
  price: number;
  oldPrice?: number;
  discount?: number;
  imageText: string;
}

const products: Product[] = [
  {
    id: 1,
    title: "Клиент на 30 дней",
    price: 449,
    imageText: "30 DAYS"
  },
  {
    id: 2,
    title: "Клиент на 90 дней",
    price: 599,
    oldPrice: 704,
    discount: 15,
    imageText: "90 DAYS"
  },
  {
    id: 3,
    title: "Клиент навсегда",
    price: 799,
    oldPrice: 1065,
    discount: 25,
    imageText: "FOREVER"
  },
  {
    id: 4,
    title: "Сброс HWID",
    price: 449,
    imageText: "HWID\nRESET"
  },
  {
    id: 5,
    title: "Premium на 30 дней",
    price: 299,
    imageText: "PREMIUM"
  },
  {
    id: 6,
    title: "Базовый набор",
    price: 949,
    imageText: "BASIC"
  },
  {
    id: 7,
    title: "ALPHA 1.16.5",
    price: 1049,
    imageText: "ALPHA"
  },
  {
    id: 8,
    title: "Элитный набор",
    price: 1549,
    imageText: "ELITE"
  }
];

export const Shop: React.FC = () => {
  return (
    <div className="pt-24 pb-16 px-4 max-w-lg mx-auto min-h-screen">
      <h2 className="text-3xl font-bold text-white mb-8 text-center font-display tracking-wide">Наши услуги</h2>
      
      <div className="grid gap-4">
        {products.map((product) => (
          <motion.div
            key={product.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="group relative bg-[#121214] rounded-2xl p-4 border border-white/5 shadow-xl overflow-hidden"
          >
            {/* Image Placeholder */}
            <div className="aspect-square w-full bg-black/60 rounded-xl mb-4 flex items-center justify-center relative overflow-hidden border border-white/5 shadow-inner">
               {/* Radial gradient for subtle depth */}
               <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-60" />
               
               <span className="text-[#888] font-bold text-4xl md:text-5xl text-center whitespace-pre-line leading-tight font-sans tracking-widest opacity-80 group-hover:text-white group-hover:scale-105 transition-all duration-500 z-10">
                {product.imageText}
              </span>
            </div>

            {/* Product Info */}
            <div className="space-y-2 px-1">
              <h3 className="text-white font-bold text-lg leading-tight tracking-wide">
                {product.title}
              </h3>

              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-gray-400 text-sm">Цена:</span>
                
                {product.oldPrice && (
                  <span className="text-red-600 line-through text-sm font-bold decoration-2 decoration-red-600">
                    {product.oldPrice}
                  </span>
                )}
                
                <span className={`font-bold text-lg ${product.oldPrice ? 'text-green-500' : 'text-white'}`}>
                  {product.price} ₴
                </span>

                {product.discount && (
                  <span className="text-[10px] font-bold px-2 py-[3px] border border-green-600 text-green-500 rounded bg-transparent ml-1">
                    Скидка {product.discount}%
                  </span>
                )}
              </div>

              <button className="w-full bg-[#3b82f6] hover:bg-[#2563eb] active:bg-[#1d4ed8] text-white font-semibold py-3 rounded-xl transition-all duration-200 flex items-center justify-center gap-2 mt-3 shadow-[0_4px_15px_-3px_rgba(59,130,246,0.3)] hover:shadow-[0_4px_20px_-3px_rgba(59,130,246,0.5)] transform active:scale-[0.98]">
                <ShoppingBasket size={18} />
                Оплатить
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};