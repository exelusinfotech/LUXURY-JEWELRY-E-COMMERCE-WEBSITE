import React from 'react';
import { motion } from 'framer-motion';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'text';
  size?: 'sm' | 'md' | 'lg';
}

export const Button: React.FC<ButtonProps> = ({ 
  children, 
  variant = 'primary', 
  size = 'md', 
  className = '', 
  ...props 
}) => {
  const baseStyles = "inline-flex items-center justify-center transition-all duration-300 font-display tracking-wider uppercase disabled:opacity-50 disabled:cursor-not-allowed";
  
  const variants = {
    primary: "bg-gold-400 text-white hover:bg-gold-500 shadow-lg hover:shadow-gold-200/50",
    secondary: "bg-luxury-charcoal text-white hover:bg-black",
    outline: "border border-gold-400 text-gold-600 hover:bg-gold-400 hover:text-white",
    text: "text-luxury-charcoal hover:text-gold-400 underline-offset-4 hover:underline"
  };

  const sizes = {
    sm: "text-xs px-4 py-2",
    md: "text-sm px-6 py-3",
    lg: "text-base px-8 py-4"
  };

  return (
    <motion.button
      whileTap={{ scale: 0.98 }}
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {children}
    </motion.button>
  );
};

export const SectionTitle: React.FC<{ title: string; subtitle?: string; centered?: boolean, light?: boolean }> = ({ title, subtitle, centered = false, light = false }) => (
  <div className={`mb-12 ${centered ? 'text-center' : ''}`}>
    <motion.h2 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className={`font-serif text-3xl md:text-5xl mb-4 ${light ? 'text-white' : 'text-luxury-charcoal'}`}
    >
      {title}
    </motion.h2>
    {subtitle && (
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className={`h-px w-24 bg-gold-400 mb-4 ${centered ? 'mx-auto' : ''}`}
      />
    )}
    {subtitle && (
      <motion.p 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.3 }}
        className={`font-sans text-sm md:text-base tracking-widest uppercase ${light ? 'text-gray-300' : 'text-gray-500'}`}
      >
        {subtitle}
      </motion.p>
    )}
  </div>
);
