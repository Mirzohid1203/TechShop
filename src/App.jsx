// App.jsx - Scroll animatsiyali onlayn do'kon
import React, { useState, useEffect, useRef } from 'react';

// Scroll Animation Hook
const useScrollAnimation = () => {
  const [isVisible, setIsVisible] = useState(false);
  const elementRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
      }
    );

    if (elementRef.current) {
      observer.observe(elementRef.current);
    }

    return () => {
      if (elementRef.current) {
        observer.unobserve(elementRef.current);
      }
    };
  }, []);

  return [elementRef, isVisible];
};

// Animated Component Wrapper
const AnimatedSection = ({ children, delay = 0, type = "fade-up" }) => {
  const [ref, isVisible] = useScrollAnimation();

  const animations = {
    "fade-up": `transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`,
    "fade-in": `transition-all duration-700 ${isVisible ? 'opacity-100' : 'opacity-0'}`,
    "scale-in": `transition-all duration-700 ${isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}`,
    "slide-left": `transition-all duration-700 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'}`,
    "slide-right": `transition-all duration-700 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'}`
  };

  return (
    <div
      ref={ref}
      className={animations[type]}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
};

// Staggered Grid Animation
const AnimatedGrid = ({ children, staggerDelay = 100 }) => {
  return React.Children.map(children, (child, index) => (
    <AnimatedSection delay={index * staggerDelay} type="fade-up">
      {child}
    </AnimatedSection>
  ));
};

// Theme Toggle Iconlari
const SunIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
  </svg>
);

const MoonIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
  </svg>
);

// Toast Notification Komponenti
const Toast = ({ message, type, onClose }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose();
    }, 3000);

    return () => clearTimeout(timer);
  }, [onClose]);

  const bgColor = {
    success: 'bg-green-500 dark:bg-green-600',
    error: 'bg-red-500 dark:bg-red-600',
    info: 'bg-blue-500 dark:bg-blue-600',
    warning: 'bg-yellow-500 dark:bg-yellow-600'
  }[type];

  const icons = {
    success: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
      </svg>
    ),
    error: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
        <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
      </svg>
    ),
    info: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
        <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
      </svg>
    ),
    warning: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
        <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
      </svg>
    )
  }[type];

  return (
    <div className={`fixed top-4 right-4 ${bgColor} text-white px-6 py-3 rounded-lg shadow-lg dark:shadow-gray-900/50 flex items-center space-x-3 z-50 animate-slide-in`}>
      <div className="flex-shrink-0">
        {icons}
      </div>
      <div className="flex-1">
        {message}
      </div>
      <button
        onClick={onClose}
        className="flex-shrink-0 hover:opacity-80 transition-opacity"
      >
        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
          <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
        </svg>
      </button>
    </div>
  );
};

// CSS animation uchun
const ToastContainer = ({ children }) => (
  <div className="fixed top-4 right-4 z-50 space-y-2">
    {children}
  </div>
);

// SVG Icons
const ShoppingCartIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
  </svg>
);

const UserIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
  </svg>
);

const SearchIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
  </svg>
);

const HeartIcon = ({ filled = false, darkMode = false }) => (
  <svg xmlns="http://www.w3.org/2000/svg"
    className={`h-5 w-5 ${filled ? 'text-red-500 fill-red-500' : darkMode ? 'text-gray-400' : 'text-gray-400'}`}
    viewBox="0 0 20 20"
    fill={filled ? "currentColor" : "none"}
    stroke="currentColor">
    <path fillRule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clipRule="evenodd" />
  </svg>
);

const StarIcon = ({ filled = false }) => (
  <svg xmlns="http://www.w3.org/2000/svg"
    className={`h-4 w-4 ${filled ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300'}`}
    viewBox="0 0 20 20"
    fill={filled ? "currentColor" : "none"}
    stroke="currentColor">
    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
  </svg>
);

const TrashIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
  </svg>
);

const LogoutIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
  </svg>
);

const LockIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
  </svg>
);

const MailIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2" />
  </svg>
);

const PhoneIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
  </svg>
);

// Mahsulot ma'lumotlari
const products = [
  {
    id: 1,
    name: "iPhone 14 Pro Max",
    category: "Telefonlar",
    price: 13990000,
    originalPrice: 14990000,
    discount: 7,
    rating: 4.8,
    reviews: 124,
    image: "https://images.unsplash.com/photo-1678911820851-4c68d04bcb17?w=400&h=400&fit=crop",
    description: "Eng yangi iPhone 14 Pro Max, 256GB xotira, 48MP asosiy kamera",
    inStock: true,
    features: ["48MP kamera", "A16 chip", "Dynamic Island", "120Hz ekran"],
    colors: ["Oltin", "Kumush", "Kosmik qora", "To'q binafsha"]
  },
  {
    id: 2,
    name: "Samsung Galaxy S23 Ultra",
    category: "Telefonlar",
    price: 12990000,
    originalPrice: 13990000,
    discount: 8,
    rating: 4.7,
    reviews: 89,
    image: "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=400&h=400&fit=crop",
    description: "S Pen qo'llab-quvvatlovchi, 200MP kamera",
    inStock: true,
    features: ["200MP kamera", "S Pen", "5000mAh batareya", "45W tez zaryad"],
    colors: ["Qora", "Yashil", "Lavanda"]
  },
  {
    id: 3,
    name: "MacBook Pro M2",
    category: "Noutbuklar",
    price: 18990000,
    originalPrice: 19990000,
    discount: 5,
    rating: 4.9,
    reviews: 156,
    image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=400&h=400&fit=crop",
    description: "13 dyuymli, M2 chip, 8GB RAM, 512GB SSD",
    inStock: true,
    features: ["M2 chip", "Retina ekran", "18 soat batareya", "Touch Bar"],
    colors: ["Kumush", "Kulrang"]
  },
  {
    id: 4,
    name: "Sony WH-1000XM5",
    category: "Naushniklar",
    price: 3290000,
    originalPrice: 3490000,
    discount: 6,
    rating: 4.6,
    reviews: 203,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop",
    description: "Shovqinni to'suvchi, yuqori sifatli naushniklar",
    inStock: true,
    features: ["Shovqinni to'sish", "30 soat batareya", "Sensorli boshqaruv"],
    colors: ["Qora", "Kumush", "Moviy"]
  },
  {
    id: 5,
    name: "Apple Watch Series 8",
    category: "Soatlar",
    price: 5490000,
    originalPrice: 5990000,
    discount: 9,
    rating: 4.5,
    reviews: 178,
    image: "https://images.unsplash.com/photo-1579586337278-3f5e5b5b5b5b?w=400&h=400&fit=crop",
    description: "Sog'lik monitoringi, GPS, suvga chidamli",
    inStock: true,
    features: ["ECG sensor", "GPS", "Suvga chidamli", "Harakat kuzatish"],
    colors: ["Midnight", "Starlight", "Product Red"]
  },
  {
    id: 6,
    name: "PlayStation 5",
    category: "O'yin konsollari",
    price: 7990000,
    originalPrice: 8490000,
    discount: 6,
    rating: 4.8,
    reviews: 312,
    image: "https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?w=400&h=400&fit=crop",
    description: "Yangi avlod o'yin konsoli, 4K, 120fps",
    inStock: false,
    features: ["4K gaming", "SSD", "Ray tracing", "Backwards compatible"],
    colors: ["Oq"]
  },
  {
    id: 7,
    name: "Samsung QLED 4K TV",
    category: "Televizorlar",
    price: 8990000,
    originalPrice: 9990000,
    discount: 10,
    rating: 4.7,
    reviews: 98,
    image: "https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=400&h=400&fit=crop",
    description: "55 dyuym, Smart TV, 4K UHD",
    inStock: true,
    features: ["4K UHD", "Smart TV", "Quantum Dot", "HDR10+"],
    colors: ["Qora", "Kumush"]
  },
  {
    id: 8,
    name: "Dyson V15 Vacuum",
    category: "Maishiy texnika",
    price: 6790000,
    originalPrice: 7290000,
    discount: 7,
    rating: 4.6,
    reviews: 145,
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=400&fit=crop",
    description: "To'satsiz, changni aniqlovchi changyutgich",
    inStock: true,
    features: ["Lazer changni aniqlash", "60 daqiqa batareya", "Hepa filtr"],
    colors: ["Nikel", "Qizil"]
  },
  {
    id: 9,
    name: "Nike Air Max 270",
    category: "Kiyim-kechak",
    price: 1290000,
    originalPrice: 1490000,
    discount: 14,
    rating: 4.4,
    reviews: 267,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=400&fit=crop",
    description: "Kundalik foydalanish uchun qulay, sport poyabzali",
    inStock: true,
    features: ["Air Max tekislik", "Nef material", "Havo o'tkazgich"],
    colors: ["Qora", "Oq", "Qizil", "Moviy"],
    sizes: ["40", "41", "42", "43", "44"]
  },
  {
    id: 10,
    name: "Canon EOS R6",
    category: "Fotokameralar",
    price: 23990000,
    originalPrice: 25990000,
    discount: 8,
    rating: 4.9,
    reviews: 76,
    image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=400&h=400&fit=crop",
    description: "To'liq kadrli, 20fps suratga olish",
    inStock: true,
    features: ["To'liq kadrli", "20fps", "4K video", "IBIS"],
    colors: ["Qora"]
  }
];

// Kategoriyalar
const categories = [
  "Barchasi",
  "Telefonlar",
  "Noutbuklar",
  "Naushniklar",
  "Soatlar",
  "O'yin konsollari",
  "Televizorlar",
  "Maishiy texnika",
  "Kiyim-kechak",
  "Fotokameralar"
];

// Mahsulot karti komponenti
const ProductCard = ({ product, addToCart, addToWishlist, isInWishlist, isLoggedIn, showToast, darkMode }) => (
  <div className={`rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 ${darkMode
    ? 'bg-gray-800 border border-gray-700 hover:border-gray-600'
    : 'bg-white border border-gray-100 hover:border-gray-200'
    }`}>
    <div className="relative">
      <img
        src={product.image}
        alt={product.name}
        className="w-full h-48 object-cover"
      />
      {product.discount > 0 && (
        <div className="absolute top-2 left-2 bg-red-500 text-white px-2 py-1 rounded-full text-xs font-bold">
          -{product.discount}%
        </div>
      )}
      <button
        onClick={() => {
          addToWishlist(product);
          showToast(
            isInWishlist(product.id)
              ? `${product.name} istaklar ro'yxatidan olindi`
              : `${product.name} istaklar ro'yxatiga qo'shildi`,
            isInWishlist(product.id) ? 'info' : 'success'
          );
        }}
        className={`absolute top-2 right-2 p-2 rounded-full shadow-md hover:shadow-lg transition-all ${darkMode ? 'bg-gray-700 hover:bg-gray-600' : 'bg-white hover:bg-gray-50'
          }`}
      >
        <HeartIcon filled={isInWishlist(product.id)} darkMode={darkMode} />
      </button>
      {!product.inStock && (
        <div className="absolute inset-0 bg-black bg-opacity-70 dark:bg-opacity-80 flex items-center justify-center">
          <span className="text-white font-bold text-lg">Tugagan</span>
        </div>
      )}
    </div>

    <div className="p-4">
      <div className="flex items-center mb-2">
        <div className="flex">
          {[...Array(5)].map((_, i) => (
            <StarIcon key={i} filled={i < Math.floor(product.rating)} />
          ))}
        </div>
        <span className={`ml-2 text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
          ({product.reviews})
        </span>
      </div>

      <h3 className={`font-bold text-lg mb-1 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
        {product.name}
      </h3>
      <p className={`text-sm mb-2 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
        {product.category}
      </p>

      <div className="flex items-center justify-between mb-3">
        <div>
          <span className={`text-xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
            {product.price.toLocaleString()} so'm
          </span>
          {product.originalPrice > product.price && (
            <span className={`ml-2 text-sm line-through ${darkMode ? 'text-gray-500' : 'text-gray-400'}`}>
              {product.originalPrice.toLocaleString()} so'm
            </span>
          )}
        </div>
      </div>

      <button
        onClick={() => {
          if (!isLoggedIn) {
            showToast("Iltimos, avval tizimga kiring!", "warning");
            return;
          }
          addToCart(product);
          showToast(`${product.name} savatga qo'shildi`, "success");
        }}
        disabled={!product.inStock}
        className={`w-full py-2 px-4 rounded-lg font-medium transition-all ${product.inStock
          ? 'bg-blue-600 text-white hover:bg-blue-700 active:scale-95'
          : 'bg-gray-300 dark:bg-gray-700 text-gray-500 dark:text-gray-400 cursor-not-allowed'
          }`}
      >
        {product.inStock ? "Savatga qo'shish" : "Tugagan"}
      </button>
    </div>
  </div>
);

// Savat elementi komponenti
const CartItem = ({ item, updateQuantity, removeFromCart, showToast, darkMode }) => (
  <div className={`flex items-center py-4 border-b ${darkMode ? 'border-gray-700' : 'border-gray-200'
    }`}>
    <img
      src={item.image}
      alt={item.name}
      className="w-20 h-20 object-cover rounded-lg"
    />
    <div className="ml-4 flex-1">
      <h3 className={`font-medium ${darkMode ? 'text-white' : 'text-gray-900'}`}>
        {item.name}
      </h3>
      <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
        {item.category}
      </p>
      <p className="text-lg font-bold text-blue-500">
        {item.price.toLocaleString()} so'm
      </p>
    </div>
    <div className="flex items-center">
      <button
        onClick={() => {
          if (item.quantity > 1) {
            updateQuantity(item.id, item.quantity - 1);
            showToast(`Mahsulot miqdori kamaytirildi`, "info");
          } else {
            showToast(`${item.name} savatdan olindi`, "info");
            removeFromCart(item.id);
          }
        }}
        className={`w-8 h-8 flex items-center justify-center rounded-full transition-colors ${darkMode
          ? 'bg-gray-700 hover:bg-gray-600 text-white'
          : 'bg-gray-100 hover:bg-gray-200 text-gray-700'
          }`}
      >
        -
      </button>
      <span className={`mx-3 w-8 text-center font-medium ${darkMode ? 'text-white' : 'text-gray-700'}`}>
        {item.quantity}
      </span>
      <button
        onClick={() => {
          updateQuantity(item.id, item.quantity + 1);
          showToast(`Mahsulot miqdori oshirildi`, "info");
        }}
        className={`w-8 h-8 flex items-center justify-center rounded-full transition-colors ${darkMode
          ? 'bg-gray-700 hover:bg-gray-600 text-white'
          : 'bg-gray-100 hover:bg-gray-200 text-gray-700'
          }`}
      >
        +
      </button>
      <button
        onClick={() => {
          showToast(`${item.name} savatdan olindi`, "info");
          removeFromCart(item.id);
        }}
        className={`ml-4 p-2 rounded-lg transition-colors ${darkMode
          ? 'text-red-400 hover:text-red-300 hover:bg-red-900/30'
          : 'text-red-500 hover:text-red-700 hover:bg-red-50'
          }`}
      >
        <TrashIcon />
      </button>
    </div>
  </div>
);

// Ro'yxatdan o'tish/Kirish komponenti
const AuthModal = ({ show, onClose, onLogin, onRegister, isLogin, showToast, darkMode }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: ''
  });
  const [errors, setErrors] = useState({});

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = {};

    if (isLogin) {
      if (!formData.email) newErrors.email = "Email kiritish shart";
      if (!formData.password) newErrors.password = "Parol kiritish shart";
    } else {
      if (!formData.name) newErrors.name = "Ism kiritish shart";
      if (!formData.email) newErrors.email = "Email kiritish shart";
      if (!formData.phone) newErrors.phone = "Telefon raqam kiritish shart";
      if (!formData.password) newErrors.password = "Parol kiritish shart";
      if (formData.password !== formData.confirmPassword) {
        newErrors.confirmPassword = "Parollar mos kelmadi";
      }
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    if (isLogin) {
      onLogin(formData);
    } else {
      onRegister(formData);
    }
  };

  if (!show) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 dark:bg-opacity-70 z-50 flex items-center justify-center p-4">
      <AnimatedSection type="scale-in">
        <div className={`rounded-xl w-full max-w-md p-6 ${darkMode ? 'bg-gray-800' : 'bg-white'
          }`}>
          <div className="flex justify-between items-center mb-6">
            <h2 className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
              {isLogin ? "Kirish" : "Ro'yxatdan o'tish"}
            </h2>
            <button
              onClick={onClose}
              className={`transition-colors ${darkMode ? 'text-gray-400 hover:text-white' : 'text-gray-500 hover:text-gray-700'}`}
            >
              ✕
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {!isLogin && (
              <div>
                <label className={`block text-sm font-medium mb-1 ${darkMode ? 'text-gray-300' : 'text-gray-700'
                  }`}>
                  Ism
                </label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all ${darkMode
                    ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400'
                    : 'bg-white border-gray-300 text-gray-800 placeholder-gray-500'
                    }`}
                  placeholder="Ismingizni kiriting"
                />
                {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name}</p>}
              </div>
            )}

            <div>
              <label className={`block text-sm font-medium mb-1 ${darkMode ? 'text-gray-300' : 'text-gray-700'
                }`}>
                Email
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <MailIcon />
                </div>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className={`w-full pl-10 pr-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all ${darkMode
                    ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400'
                    : 'bg-white border-gray-300 text-gray-800 placeholder-gray-500'
                    }`}
                  placeholder="email@example.com"
                />
              </div>
              {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
            </div>

            {!isLogin && (
              <div>
                <label className={`block text-sm font-medium mb-1 ${darkMode ? 'text-gray-300' : 'text-gray-700'
                  }`}>
                  Telefon raqam
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <PhoneIcon />
                  </div>
                  <input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className={`w-full pl-10 pr-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all ${darkMode
                      ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400'
                      : 'bg-white border-gray-300 text-gray-800 placeholder-gray-500'
                      }`}
                    placeholder="+998 90 123 45 67"
                  />
                </div>
                {errors.phone && <p className="text-red-500 text-sm mt-1">{errors.phone}</p>}
              </div>
            )}

            <div>
              <label className={`block text-sm font-medium mb-1 ${darkMode ? 'text-gray-300' : 'text-gray-700'
                }`}>
                Parol
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <LockIcon />
                </div>
                <input
                  type="password"
                  value={formData.password}
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                  className={`w-full pl-10 pr-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all ${darkMode
                    ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400'
                    : 'bg-white border-gray-300 text-gray-800 placeholder-gray-500'
                    }`}
                  placeholder="Parolingizni kiriting"
                />
              </div>
              {errors.password && <p className="text-red-500 text-sm mt-1">{errors.password}</p>}
            </div>

            {!isLogin && (
              <div>
                <label className={`block text-sm font-medium mb-1 ${darkMode ? 'text-gray-300' : 'text-gray-700'
                  }`}>
                  Parolni tasdiqlash
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <LockIcon />
                  </div>
                  <input
                    type="password"
                    value={formData.confirmPassword}
                    onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                    className={`w-full pl-10 pr-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all ${darkMode
                      ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400'
                      : 'bg-white border-gray-300 text-gray-800 placeholder-gray-500'
                      }`}
                    placeholder="Parolingizni qayta kiriting"
                  />
                </div>
                {errors.confirmPassword && (
                  <p className="text-red-500 text-sm mt-1">{errors.confirmPassword}</p>
                )}
              </div>
            )}

            <button
              type="submit"
              className="w-full bg-blue-600 text-white py-3 rounded-lg font-bold hover:bg-blue-700 active:scale-95 transition-all"
            >
              {isLogin ? "Kirish" : "Ro'yxatdan o'tish"}
            </button>
          </form>

          <div className="mt-4 text-center">
            <button
              onClick={() => {
                setFormData({
                  name: '',
                  email: '',
                  phone: '',
                  password: '',
                  confirmPassword: ''
                });
                setErrors({});
                onClose();
                showToast("Boshqa oynaga o'tildi", "info");
              }}
              className={`transition-colors ${darkMode ? 'text-blue-400 hover:text-blue-300' : 'text-blue-600 hover:text-blue-800'}`}
            >
              {isLogin ? "Ro'yxatdan o'tish" : "Kirish"} oynasiga o'tish
            </button>
          </div>
        </div>
      </AnimatedSection>
    </div>
  );
};

// Asosiy App komponenti
const App = () => {
  const [cart, setCart] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("Barchasi");
  const [searchQuery, setSearchQuery] = useState("");
  const [showCart, setShowCart] = useState(false);
  const [showWishlist, setShowWishlist] = useState(false);
  const [showAuth, setShowAuth] = useState(false);
  const [isLoginForm, setIsLoginForm] = useState(true);
  const [user, setUser] = useState(null);
  const [orderComplete, setOrderComplete] = useState(false);
  const [toasts, setToasts] = useState([]);
  const [darkMode, setDarkMode] = useState(() => {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) return savedTheme === 'dark';

    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
      return true;
    }
    return false;
  });

  // Dark mode'ni yoqish/o'chirish
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [darkMode]);

  // Toast notification'ni ko'rsatish
  const showToast = (message, type = 'info') => {
    const id = Date.now();
    setToasts(prev => [...prev, { id, message, type }]);
  };

  // Toast'ni yopish
  const removeToast = (id) => {
    setToasts(prev => prev.filter(toast => toast.id !== id));
  };

  // Foydalanuvchi ma'lumotlarini localStorage'dan o'qish
  useEffect(() => {
    const savedUser = localStorage.getItem('user');
    const savedCart = localStorage.getItem('cart');
    const savedWishlist = localStorage.getItem('wishlist');

    if (savedUser) {
      setUser(JSON.parse(savedUser));
      showToast("Tizimga avtomatik kirdingiz", "info");
    }
    if (savedCart) setCart(JSON.parse(savedCart));
    if (savedWishlist) setWishlist(JSON.parse(savedWishlist));
  }, []);

  // Ma'lumotlarni localStorage'ga saqlash
  useEffect(() => {
    if (user) {
      localStorage.setItem('user', JSON.stringify(user));
    }
    localStorage.setItem('cart', JSON.stringify(cart));
    localStorage.setItem('wishlist', JSON.stringify(wishlist));
  }, [user, cart, wishlist]);

  // Ro'yxatdan o'tish
  const handleRegister = (userData) => {
    const newUser = {
      id: Date.now(),
      ...userData,
      createdAt: new Date().toISOString(),
      orders: []
    };

    setUser(newUser);
    setShowAuth(false);
    showToast("Ro'yxatdan o'tish muvaffaqiyatli amalga oshirildi!", "success");
  };

  // Kirish
  const handleLogin = (loginData) => {
    const demoUsers = [
      { email: "user@example.com", password: "123456", name: "Demo User" },
      { email: "test@test.com", password: "test123", name: "Test User" }
    ];

    const foundUser = demoUsers.find(u =>
      u.email === loginData.email && u.password === loginData.password
    );

    if (foundUser || (loginData.email && loginData.password)) {
      setUser({
        id: Date.now(),
        name: foundUser?.name || "New User",
        email: loginData.email,
        phone: "+998 90 123 45 67",
        createdAt: new Date().toISOString(),
        orders: []
      });
      setShowAuth(false);
      showToast("Tizimga muvaffaqiyatli kirdingiz!", "success");
    } else {
      showToast("Email yoki parol noto'g'ri!", "error");
    }
  };

  // Chiqish
  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('user');
    showToast("Tizimdan muvaffaqiyatli chiqdingiz!", "info");
  };

  // Savatga mahsulot qo'shish
  const addToCart = (product) => {
    setCart(prevCart => {
      const existingItem = prevCart.find(item => item.id === product.id);

      if (existingItem) {
        return prevCart.map(item =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [...prevCart, { ...product, quantity: 1 }];
    });

    showToast(`${product.name} savatga qo'shildi`, "success");
  };

  // Istaklar ro'yxatiga qo'shish
  const addToWishlist = (product) => {
    setWishlist(prev => {
      const exists = prev.find(item => item.id === product.id);
      if (exists) {
        return prev.filter(item => item.id !== product.id);
      }
      return [...prev, product];
    });
  };

  // Istaklarda borligini tekshirish
  const isInWishlist = (productId) => {
    return wishlist.some(item => item.id === productId);
  };

  // Savatdagi mahsulot miqdorini o'zgartirish
  const updateQuantity = (productId, newQuantity) => {
    if (newQuantity < 1) {
      removeFromCart(productId);
      return;
    }

    setCart(prevCart =>
      prevCart.map(item =>
        item.id === productId
          ? { ...item, quantity: newQuantity }
          : item
      )
    );
  };

  // Savatdan mahsulot o'chirish
  const removeFromCart = (productId) => {
    const product = cart.find(item => item.id === productId);
    setCart(prevCart => prevCart.filter(item => item.id !== productId));
    if (product) {
      showToast(`${product.name} savatdan olindi`, "info");
    }
  };

  // Mahsulotlarni filterlash
  const filteredProducts = products.filter(product => {
    const matchesCategory = selectedCategory === "Barchasi" || product.category === selectedCategory;
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  // Savatdagi jami summa
  const totalPrice = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  // Buyurtmani yakunlash
  const completeOrder = () => {
    if (!user) {
      setShowAuth(true);
      setIsLoginForm(true);
      showToast("Buyurtma berish uchun tizimga kiring", "warning");
      return;
    }

    if (cart.length === 0) {
      showToast("Savat bo'sh, iltimos mahsulot qo'shing", "warning");
      return;
    }

    setCart([]);
    setOrderComplete(true);
    showToast(`Buyurtma qabul qilindi! Jami: ${totalPrice.toLocaleString()} so'm`, "success");

    setTimeout(() => {
      setOrderComplete(false);
      setShowCart(false);
    }, 3000);
  };

  // Ro'yxatdan o'tish yoki kirish oynasini ochish
  const openAuthModal = (isLogin = true) => {
    setIsLoginForm(isLogin);
    setShowAuth(true);
  };

  // Kategoriyani o'zgartirish
  const handleCategoryChange = (category) => {
    setSelectedCategory(category);
    showToast(`${category} kategoriyasi tanlandi`, "info");
  };

  // Theme toggle
  const toggleTheme = () => {
    setDarkMode(!darkMode);
    showToast(
      darkMode ? "Ochqun rejimga o'tildi" : "Qorong'u rejimga o'tildi",
      "info"
    );
  };

  return (
    <div className={`min-h-screen transition-colors duration-300 ${darkMode
      ? 'bg-gray-900 text-gray-100'
      : 'bg-gray-50 text-gray-800'
      }`}>

      {/* Toast Notification'lar */}
      <ToastContainer>
        {toasts.map(toast => (
          <Toast
            key={toast.id}
            message={toast.message}
            type={toast.type}
            onClose={() => removeToast(toast.id)}
          />
        ))}
      </ToastContainer>

      {/* Ro'yxatdan o'tish/Kirish modali */}
      <AuthModal
        show={showAuth}
        onClose={() => {
          setShowAuth(false);
          showToast("Oyna yopildi", "info");
        }}
        onLogin={handleLogin}
        onRegister={handleRegister}
        isLogin={isLoginForm}
        showToast={showToast}
        darkMode={darkMode}
      />

      {/* Sarlavha va navigatsiya */}
      <header className={`sticky top-0 z-40 shadow-md transition-colors duration-300 ${darkMode ? 'bg-gray-800 border-b border-gray-700' : 'bg-white border-b border-gray-100'
        }`}>
        <div className="container mx-auto px-4 py-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <AnimatedSection type="fade-in">
              <div className="flex items-center space-x-2">
                <div className={`w-8 h-8 rounded-full ${darkMode ? 'bg-blue-500' : 'bg-blue-600'}`}></div>
                <h1 className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                  Tech<span className="text-blue-500">Shop</span>
                </h1>
              </div>
            </AnimatedSection>

            {/* Qidiruv */}
            <AnimatedSection type="fade-in" delay={100}>
              <div className="flex-1 max-w-2xl">
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <SearchIcon />
                  </div>
                  <input
                    type="text"
                    placeholder="Mahsulot qidirish..."
                    value={searchQuery}
                    onChange={(e) => {
                      setSearchQuery(e.target.value);
                      if (e.target.value) {
                        showToast(`"${e.target.value}" bo'yicha qidirilmoqda`, "info");
                      }
                    }}
                    className={`w-full pl-10 pr-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all ${darkMode
                      ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400 focus:border-transparent'
                      : 'bg-white border-gray-300 text-gray-800 placeholder-gray-500 focus:border-transparent'
                      }`}
                  />
                </div>
              </div>
            </AnimatedSection>

            {/* Navigatsiya tugmalari */}
            <AnimatedSection type="fade-in" delay={200}>
              <div className="flex items-center space-x-4">
                {/* Theme Toggle */}
                <button
                  onClick={toggleTheme}
                  className={`p-2 rounded-full transition-all hover:scale-110 active:scale-95 ${darkMode
                    ? 'bg-yellow-500 hover:bg-yellow-600 text-white'
                    : 'bg-gray-800 hover:bg-gray-900 text-white'
                    }`}
                  title={darkMode ? "Ochqun rejimga o'tish" : "Qorong'u rejimga o'tish"}
                >
                  {darkMode ? <SunIcon /> : <MoonIcon />}
                </button>

                {user ? (
                  <>
                    <div className="flex items-center space-x-2">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center ${darkMode ? 'bg-blue-900/50' : 'bg-blue-100'
                        }`}>
                        <span className={`font-bold ${darkMode ? 'text-blue-300' : 'text-blue-600'}`}>
                          {user.name.charAt(0).toUpperCase()}
                        </span>
                      </div>
                      <span className={`hidden md:inline text-sm ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                        {user.name}
                      </span>
                    </div>

                    <button
                      onClick={() => {
                        setShowWishlist(true);
                        showToast("Istaklar ro'yxati ochildi", "info");
                      }}
                      className={`p-2 rounded-full relative transition-colors hover:scale-110 active:scale-95 ${darkMode ? 'hover:bg-gray-700' : 'hover:bg-gray-100'
                        }`}
                    >
                      <HeartIcon darkMode={darkMode} />
                      {wishlist.length > 0 && (
                        <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                          {wishlist.length}
                        </span>
                      )}
                    </button>

                    <button
                      onClick={() => {
                        setShowCart(true);
                        showToast("Savat ochildi", "info");
                      }}
                      className={`p-2 rounded-full relative transition-colors hover:scale-110 active:scale-95 ${darkMode ? 'hover:bg-gray-700' : 'hover:bg-gray-100'
                        }`}
                    >
                      <ShoppingCartIcon />
                      {cart.length > 0 && (
                        <span className="absolute -top-1 -right-1 bg-blue-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                          {cart.reduce((sum, item) => sum + item.quantity, 0)}
                        </span>
                      )}
                    </button>

                    <button
                      onClick={handleLogout}
                      className={`p-2 rounded-full transition-colors hover:scale-110 active:scale-95 ${darkMode
                        ? 'text-red-400 hover:text-red-300 hover:bg-gray-700'
                        : 'text-red-500 hover:text-red-700 hover:bg-gray-100'
                        }`}
                      title="Chiqish"
                    >
                      <LogoutIcon />
                    </button>
                  </>
                ) : (
                  <>
                    <button
                      onClick={() => {
                        openAuthModal(true);
                        showToast("Kirish oynasi ochildi", "info");
                      }}
                      className={`px-4 py-2 transition-colors hover:scale-105 active:scale-95 ${darkMode
                        ? 'text-blue-400 hover:text-blue-300'
                        : 'text-blue-600 hover:text-blue-800'
                        }`}
                    >
                      Kirish
                    </button>
                    <button
                      onClick={() => {
                        openAuthModal(false);
                        showToast("Ro'yxatdan o'tish oynasi ochildi", "info");
                      }}
                      className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 hover:scale-105 active:scale-95 transition-all"
                    >
                      Ro'yxatdan o'tish
                    </button>
                  </>
                )}
              </div>
            </AnimatedSection>
          </div>

          {/* Kategoriyalar */}
          <AnimatedSection type="fade-up" delay={300}>
            <div className="mt-4 overflow-x-auto">
              <div className="flex space-x-2 pb-2">
                {categories.map(category => (
                  <button
                    key={category}
                    onClick={() => handleCategoryChange(category)}
                    className={`px-4 py-2 rounded-full whitespace-nowrap transition-all hover:scale-105 active:scale-95 ${selectedCategory === category
                      ? 'bg-blue-600 text-white shadow-md'
                      : darkMode
                        ? 'bg-gray-700 text-gray-300 hover:bg-gray-600 hover:shadow-sm'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200 hover:shadow-sm'
                      }`}
                  >
                    {category}
                  </button>
                ))}
              </div>
            </div>
          </AnimatedSection>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        {/* Agar foydalanuvchi ro'yxatdan o'tmagan bo'lsa */}
        {!user ? (
          <AnimatedSection type="fade-up">
            <div className="text-center py-12">
              <div className="max-w-md mx-auto">
                <div className={`w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6 ${darkMode ? 'bg-gray-800' : 'bg-blue-100'
                  }`}>
                  <LockIcon />
                </div>
                <h2 className={`text-2xl font-bold mb-4 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                  Do'konimizga xush kelibsiz!
                </h2>
                <p className={`mb-8 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                  Mahsulotlarni ko'rish va xarid qilish uchun iltimos, ro'yxatdan o'ting yoki tizimga kiring.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <button
                    onClick={() => {
                      openAuthModal(false);
                      showToast("Ro'yxatdan o'tish oynasi ochildi", "info");
                    }}
                    className="px-6 py-3 bg-blue-600 text-white rounded-lg font-bold hover:bg-blue-700 active:scale-95 transition-all"
                  >
                    Ro'yxatdan o'tish
                  </button>
                  <button
                    onClick={() => {
                      openAuthModal(true);
                      showToast("Kirish oynasi ochildi", "info");
                    }}
                    className={`px-6 py-3 border rounded-lg font-bold hover:opacity-90 active:scale-95 transition-all ${darkMode
                      ? 'border-gray-600 hover:bg-gray-800'
                      : 'border-gray-300 hover:bg-gray-50'
                      }`}
                  >
                    Kirish
                  </button>
                </div>
              </div>
            </div>
          </AnimatedSection>
        ) : (
          <>
            {/* Xush kelibsiz xabari */}
            <AnimatedSection type="fade-up">
              <div className={`mb-6 p-4 rounded-xl border transition-all ${darkMode
                ? 'bg-gradient-to-r from-gray-800 to-gray-900 border-gray-700'
                : 'bg-gradient-to-r from-blue-50 to-purple-50 border-blue-200'
                }`}>
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className={`text-xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                      Xush kelibsiz, {user.name}!
                    </h2>
                    <p className={darkMode ? 'text-gray-400' : 'text-gray-600'}>
                      Do'konimizda xarid qilishdan rohatlaning
                    </p>
                  </div>
                  <div className={`text-sm ${darkMode ? 'text-gray-500' : 'text-gray-600'}`}>
                    A'zo bo'lgan sana: {new Date(user.createdAt).toLocaleDateString('uz-UZ')}
                  </div>
                </div>
              </div>
            </AnimatedSection>

            {/* Bosh sahifa banner */}
            <AnimatedSection type="scale-in">
              <div className={`mb-8 rounded-2xl p-8 text-white ${darkMode
                ? 'bg-gradient-to-r from-blue-900 via-purple-900 to-blue-900'
                : 'bg-gradient-to-r from-blue-600 to-purple-600'
                }`}>
                <div className="max-w-xl">
                  <h2 className="text-3xl md:text-4xl font-bold mb-4">Yangi kelgan mahsulotlar</h2>
                  <p className="text-lg mb-6">Eng sara texnika mahsulotlarini 10% chegirma bilan xarid qiling</p>
                  <button
                    onClick={() => {
                      setSelectedCategory("Telefonlar");
                      showToast("Telefonlar kategoriyasi tanlandi", "info");
                    }}
                    className={`px-6 py-3 rounded-lg font-bold hover:opacity-90 active:scale-95 transition-all ${darkMode
                      ? 'bg-white text-blue-900 hover:bg-gray-100'
                      : 'bg-white text-blue-600 hover:bg-gray-100'
                      }`}
                  >
                    Hozir ko'rish
                  </button>
                </div>
              </div>
            </AnimatedSection>

            {/* Mahsulotlar */}
            <AnimatedSection type="fade-up">
              <div className="mb-8">
                <div className="flex justify-between items-center mb-6">
                  <h2 className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                    Mahsulotlar
                  </h2>
                  <div className={darkMode ? 'text-gray-400' : 'text-gray-500'}>
                    {filteredProducts.length} ta mahsulot topildi
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                  <AnimatedGrid staggerDelay={100}>
                    {filteredProducts.map(product => (
                      <ProductCard
                        key={product.id}
                        product={product}
                        addToCart={addToCart}
                        addToWishlist={addToWishlist}
                        isInWishlist={isInWishlist}
                        isLoggedIn={!!user}
                        showToast={showToast}
                        darkMode={darkMode}
                      />
                    ))}
                  </AnimatedGrid>
                </div>
              </div>
            </AnimatedSection>

            {/* Afzalliklar */}
            <AnimatedSection type="fade-up" delay={200}>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
                {[
                  {
                    icon: (
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4" />
                      </svg>
                    ),
                    title: "Bepul yetkazib berish",
                    description: "100,000 so'mdan ortiq buyurtmalar",
                    color: "blue"
                  },
                  {
                    icon: (
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    ),
                    title: "Kafolatli qaytarish",
                    description: "30 kun ichida pulni qaytarish",
                    color: "green"
                  },
                  {
                    icon: (
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                      </svg>
                    ),
                    title: "Xavfsiz to'lov",
                    description: "Shaxsiy ma'lumotlaringiz himoyalangan",
                    color: "yellow"
                  },
                  {
                    icon: <PhoneIcon />,
                    title: "24/7 qo'llab-quvvatlash",
                    description: "Har qanday savol bo'lsa biz bilan bog'laning",
                    color: "red"
                  }
                ].map((feature, index) => (
                  <AnimatedSection key={index} type="fade-up" delay={index * 100}>
                    <div
                      className={`p-6 rounded-xl transition-all hover:shadow-lg hover:scale-105 active:scale-95 ${darkMode
                        ? 'bg-gray-800 border border-gray-700 hover:border-gray-600'
                        : 'bg-white border border-gray-200 hover:border-gray-300'
                        }`}
                    >
                      <div className={`mb-4 text-${feature.color}-500`}>
                        {feature.icon}
                      </div>
                      <h3 className={`font-bold mb-2 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                        {feature.title}
                      </h3>
                      <p className={darkMode ? 'text-gray-400' : 'text-gray-600'}>
                        {feature.description}
                      </p>
                    </div>
                  </AnimatedSection>
                ))}
              </div>
            </AnimatedSection>
          </>
        )}
      </main>

      {/* Savat modali */}
      {showCart && (
        <div className="fixed inset-0 bg-black bg-opacity-50 dark:bg-opacity-70 z-50 flex justify-end">
          <AnimatedSection type="slide-left">
            <div className={`w-full max-w-md h-full overflow-y-auto ${darkMode ? 'bg-gray-900' : 'bg-white'
              }`}>
              <div className="p-6">
                <div className="flex justify-between items-center mb-6">
                  <h2 className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                    Savat
                  </h2>
                  <button
                    onClick={() => {
                      setShowCart(false);
                      showToast("Savat yopildi", "info");
                    }}
                    className={`transition-colors hover:scale-110 active:scale-95 ${darkMode ? 'text-gray-400 hover:text-white' : 'text-gray-500 hover:text-gray-700'
                      }`}
                  >
                    ✕
                  </button>
                </div>

                {cart.length === 0 ? (
                  <div className="text-center py-12">
                    <ShoppingCartIcon />
                    <p className={`mt-4 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                      Savat bo'sh
                    </p>
                    <button
                      onClick={() => {
                        setShowCart(false);
                        showToast("Xarid qilishni boshlash", "info");
                      }}
                      className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 active:scale-95 transition-all"
                    >
                      Xarid qilishni boshlash
                    </button>
                  </div>
                ) : (
                  <>
                    <div className="mb-6">
                      {cart.map(item => (
                        <CartItem
                          key={item.id}
                          item={item}
                          updateQuantity={updateQuantity}
                          removeFromCart={removeFromCart}
                          showToast={showToast}
                          darkMode={darkMode}
                        />
                      ))}
                    </div>

                    <div className={`border-t pt-4 ${darkMode ? 'border-gray-700' : 'border-gray-200'}`}>
                      <div className="flex justify-between mb-4">
                        <span className={darkMode ? 'text-gray-300' : 'text-gray-700'}>Jami:</span>
                        <span className="text-2xl font-bold text-blue-500">
                          {totalPrice.toLocaleString()} so'm
                        </span>
                      </div>

                      <button
                        onClick={completeOrder}
                        className="w-full bg-blue-600 text-white py-3 rounded-lg font-bold hover:bg-blue-700 active:scale-95 transition-all"
                      >
                        Buyurtma berish
                      </button>

                      <button
                        onClick={() => {
                          setShowCart(false);
                          showToast("Do'konda davom etish", "info");
                        }}
                        className={`w-full mt-2 py-3 rounded-lg font-bold transition-all hover:scale-105 active:scale-95 ${darkMode
                          ? 'border border-gray-600 hover:bg-gray-800'
                          : 'border border-gray-300 hover:bg-gray-50'
                          }`}
                      >
                        Davom etish
                      </button>
                    </div>
                  </>
                )}
              </div>
            </div>
          </AnimatedSection>
        </div>
      )}

      {/* Istaklar ro'yxati modali */}
      {showWishlist && user && (
        <div className="fixed inset-0 bg-black bg-opacity-50 dark:bg-opacity-70 z-50 flex justify-end">
          <AnimatedSection type="slide-left">
            <div className={`w-full max-w-md h-full overflow-y-auto ${darkMode ? 'bg-gray-900' : 'bg-white'
              }`}>
              <div className="p-6">
                <div className="flex justify-between items-center mb-6">
                  <h2 className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                    Istaklar ro'yxati
                  </h2>
                  <button
                    onClick={() => {
                      setShowWishlist(false);
                      showToast("Istaklar ro'yxati yopildi", "info");
                    }}
                    className={`transition-colors hover:scale-110 active:scale-95 ${darkMode ? 'text-gray-400 hover:text-white' : 'text-gray-500 hover:text-gray-700'
                      }`}
                  >
                    ✕
                  </button>
                </div>

                {wishlist.length === 0 ? (
                  <div className="text-center py-12">
                    <HeartIcon darkMode={darkMode} />
                    <p className={`mt-4 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                      Istaklar ro'yxati bo'sh
                    </p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {wishlist.map(item => (
                      <AnimatedSection key={item.id} type="fade-up">
                        <div
                          className={`flex items-center p-4 rounded-lg border transition-all hover:scale-105 active:scale-95 ${darkMode
                            ? 'border-gray-700 hover:border-gray-600 hover:bg-gray-800'
                            : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                            }`}
                        >
                          <img
                            src={item.image}
                            alt={item.name}
                            className="w-16 h-16 object-cover rounded"
                          />
                          <div className="ml-4 flex-1">
                            <h3 className={`font-medium ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                              {item.name}
                            </h3>
                            <p className="text-blue-500 font-bold">
                              {item.price.toLocaleString()} so'm
                            </p>
                          </div>
                          <div className="flex space-x-2">
                            <button
                              onClick={() => {
                                addToCart(item);
                                setShowWishlist(false);
                                setShowCart(true);
                                showToast(`${item.name} savatga qo'shildi`, "success");
                              }}
                              className="px-3 py-1 bg-blue-600 text-white rounded text-sm hover:bg-blue-700 active:scale-95 transition-all"
                            >
                              Savatga
                            </button>
                            <button
                              onClick={() => {
                                addToWishlist(item);
                                showToast(`${item.name} istaklar ro'yxatidan olindi`, "info");
                              }}
                              className={`px-3 py-1 rounded text-sm transition-all hover:scale-105 active:scale-95 ${darkMode
                                ? 'border border-gray-600 hover:bg-gray-700'
                                : 'border border-gray-300 hover:bg-gray-100'
                                }`}
                            >
                              O'chirish
                            </button>
                          </div>
                        </div>
                      </AnimatedSection>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </AnimatedSection>
        </div>
      )}

      {/* Buyurtma muvaffaqiyatli modal */}
      {orderComplete && (
        <div className="fixed inset-0 bg-black bg-opacity-50 dark:bg-opacity-70 z-50 flex items-center justify-center">
          <AnimatedSection type="scale-in">
            <div className={`rounded-xl p-8 max-w-sm text-center ${darkMode ? 'bg-gray-800' : 'bg-white'
              }`}>
              <div className="w-16 h-16 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-green-600 dark:text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h3 className={`text-xl font-bold mb-2 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                Buyurtma qabul qilindi!
              </h3>
              <p className={`mb-4 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                Tez orada operator siz bilan bog'lanadi
              </p>
              <p className="text-lg font-bold text-blue-500">
                Jami: {totalPrice.toLocaleString()} so'm
              </p>
              <button
                onClick={() => setOrderComplete(false)}
                className="mt-4 px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 active:scale-95 transition-all"
              >
                OK
              </button>
            </div>
          </AnimatedSection>
        </div>
      )}

      {/* Footer */}
      <AnimatedSection type="fade-up">
        <footer className={`transition-colors duration-300 ${darkMode ? 'bg-gray-800 border-t border-gray-700' : 'bg-gray-900'
          }`}>
          <div className="container mx-auto px-4 py-12">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              <div>
                <div className="flex items-center space-x-2 mb-4">
                  <div className="w-8 h-8 bg-blue-500 rounded-full"></div>
                  <h2 className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-white'}`}>
                    Tech<span className="text-blue-400">Shop</span>
                  </h2>
                </div>
                <p className={darkMode ? 'text-gray-400' : 'text-gray-400'}>
                  Eng yaxshi texnika mahsulotlari
                </p>
              </div>

              <div>
                <h3 className={`font-bold text-lg mb-4 ${darkMode ? 'text-gray-300' : 'text-white'}`}>
                  Kategoriyalar
                </h3>
                <ul className="space-y-2">
                  {categories.slice(1).map(category => (
                    <li key={category}>
                      <button
                        onClick={() => {
                          handleCategoryChange(category);
                          showToast(`${category} kategoriyasi tanlandi`, "info");
                        }}
                        className={`transition-colors hover:scale-105 active:scale-95 ${darkMode ? 'text-gray-400 hover:text-white' : 'text-gray-400 hover:text-white'
                          }`}
                      >
                        {category}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className={`font-bold text-lg mb-4 ${darkMode ? 'text-gray-300' : 'text-white'}`}>
                  Yordam
                </h3>
                <ul className="space-y-2">
                  <li><a href="#" className={`transition-colors hover:scale-105 active:scale-95 ${darkMode ? 'text-gray-400 hover:text-white' : 'text-gray-400 hover:text-white'}`}>FAQ</a></li>
                  <li><a href="#" className={`transition-colors hover:scale-105 active:scale-95 ${darkMode ? 'text-gray-400 hover:text-white' : 'text-gray-400 hover:text-white'}`}>Yetkazib berish</a></li>
                  <li><a href="#" className={`transition-colors hover:scale-105 active:scale-95 ${darkMode ? 'text-gray-400 hover:text-white' : 'text-gray-400 hover:text-white'}`}>Qaytarish</a></li>
                  <li><a href="#" className={`transition-colors hover:scale-105 active:scale-95 ${darkMode ? 'text-gray-400 hover:text-white' : 'text-gray-400 hover:text-white'}`}>Kafolat</a></li>
                </ul>
              </div>

              <div>
                <h3 className={`font-bold text-lg mb-4 ${darkMode ? 'text-gray-300' : 'text-white'}`}>
                  Aloqa
                </h3>
                <p className={darkMode ? 'text-gray-400' : 'text-gray-400'}>+998 90 123 45 67</p>
                <p className={darkMode ? 'text-gray-400' : 'text-gray-400'}>info@techshop.uz</p>
                <p className={darkMode ? 'text-gray-400' : 'text-gray-400'}>Toshkent shahri</p>
              </div>
            </div>

            <div className={`border-t mt-8 pt-8 text-center ${darkMode ? 'border-gray-700 text-gray-500' : 'border-gray-800 text-gray-400'
              }`}>
              <p>© 2024 TechShop. Barcha huquqlar himoyalangan.</p>
            </div>
          </div>
        </footer>
      </AnimatedSection>

      {/* CSS Animation uchun style qo'shish */}
      <style>{`
        @keyframes slide-in {
          from {
            transform: translateX(100%);
            opacity: 0;
          }
          to {
            transform: translateX(0);
            opacity: 1;
          }
        }
        
        @keyframes scale-in {
          from {
            transform: scale(0.9);
            opacity: 0;
          }
          to {
            transform: scale(1);
            opacity: 1;
          }
        }
        
        @keyframes slide-in-right {
          from {
            transform: translateX(100%);
          }
          to {
            transform: translateX(0);
          }
        }
        
        @keyframes fade-up {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @keyframes fade-in {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }
        
        @keyframes slide-left {
          from {
            transform: translateX(100%);
          }
          to {
            transform: translateX(0);
          }
        }
        
        .animate-slide-in {
          animation: slide-in 0.3s ease-out;
        }
        
        .animate-scale-in {
          animation: scale-in 0.2s ease-out;
        }
        
        .animate-slide-in-right {
          animation: slide-in-right 0.3s ease-out;
        }
        
        /* Dark mode uchun qo'shimcha stillar */
        .dark {
          color-scheme: dark;
        }
        
        .dark input, .dark select, .dark textarea {
          background-color: #374151;
          border-color: #4B5563;
          color: #F9FAFB;
        }
        
        .dark input::placeholder {
          color: #9CA3AF;
        }
        
        /* Smooth scroll behavior */
        html {
          scroll-behavior: smooth;
        }
        
        /* Performance optimizations */
        .will-change-transform {
          will-change: transform;
        }
        
        .backface-hidden {
          backface-visibility: hidden;
        }
      `}</style>
    </div>
  );
};

export default App;