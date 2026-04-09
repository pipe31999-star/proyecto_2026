# 🎨 GUÍA PRÁCTICA - Implementación de Animaciones

## Ejemplos de Código para cada Tipo de Componente

---

## 1. BOTONES CON ANIMACIONES

### Opción A: Usando Tailwind CSS (Recomendado)

```tsx
// Button.tsx - MEJORADO
import { useState } from 'react';

interface ButtonProps {
  children: React.ReactNode;
  type?: "button" | "submit" | "reset";
  fullWidth?: boolean;
  isLoading?: boolean;
  disabled?: boolean;
  variant?: "primary" | "secondary";
  onClick?: () => void;
}

export function Button({
  children,
  type = "button",
  fullWidth = false,
  isLoading = false,
  disabled = false,
  variant = "primary",
  onClick,
}: ButtonProps) {
  const [isPressed, setIsPressed] = useState(false);

  const baseClasses =
    "btn-glow rounded-lg px-6 py-3 text-sm font-semibold " +
    "transition-all duration-200 " +  // ← CAMBIO: duration-* añadido
    "disabled:cursor-not-allowed disabled:opacity-60 " +
    "relative overflow-hidden " +
    "hover:scale-105 hover:shadow-lg " +  // ← NUEVO: scale + shadow
    "active:scale-95 " +                    // ← NUEVO: active scale
    "focus:outline-none focus:ring-2 focus:ring-offset-2 " + // ← NUEVO: focus ring
    "focus:ring-blue-500"; // ← NUEVO: color del ring

  const variantClasses =
    variant === "primary"
      ? "bg-[#1e3a8a] text-white hover:bg-[#1e40af] shadow-md hover:shadow-lg"
      : "border border-gray-300 bg-white text-gray-700 hover:bg-gray-50 hover:border-gray-400";

  const widthClass = fullWidth ? "w-full" : "";

  return (
    <>
      <style>{`
        .btn-glow {
          position: relative;
          overflow: hidden;
        }
        
        .btn-glow::before {
          content: '';
          position: absolute;
          top: 50%;
          left: 50%;
          width: 0;
          height: 0;
          border-radius: 50%;
          background: rgba(255, 255, 255, 0.3);
          transform: translate(-50%, -50%);
          transition: width 0.6s, height 0.6s;
        }
        
        .btn-glow:active::before {
          width: 300px;
          height: 300px;
        }
        
        .btn-glow:disabled {
          animation: none;
        }
        
        @keyframes pulse-subtle {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.8; }
        }
        
        .btn-glow:disabled {
          animation: pulse-subtle 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
        }
      `}</style>
      <button
        type={type}
        disabled={isLoading || disabled}
        onClick={onClick}
        onMouseDown={() => setIsPressed(true)}
        onMouseUp={() => setIsPressed(false)}
        className={`${baseClasses} ${variantClasses} ${widthClass}`}
      >
        {isLoading && (
          <span className="inline-block mr-2 animate-spin">
            ⟳
          </span>
        )}
        {children}
      </button>
    </>
  );
}
```

### Opción B: Usando Framer Motion (Animaciones más suaves)

```tsx
import { motion } from 'framer-motion';
import { useState } from 'react';

export function ButtonWithFramer({
  children,
  onClick,
  isLoading = false,
  disabled = false,
  variant = "primary",
}: ButtonProps) {
  const variants = {
    idle: { scale: 1 },
    hover: { scale: 1.08 },
    tap: { scale: 0.95 },
  };

  return (
    <motion.button
      variants={variants}
      initial="idle"
      whileHover="hover"
      whileTap="tap"
      disabled={disabled || isLoading}
      onClick={onClick}
      className={`px-6 py-3 rounded-lg font-semibold transition-colors 
        ${variant === "primary" 
          ? "bg-blue-700 text-white hover:bg-blue-800" 
          : "border border-gray-300 hover:bg-gray-50"
        }`}
    >
      <motion.div
        animate={{ rotate: isLoading ? 360 : 0 }}
        transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
      >
        {children}
      </motion.div>
    </motion.button>
  );
}
```

---

## 2. INPUTS CON ANIMACIONES

### InputField Mejorado con Label Flotante

```tsx
import { useState, type ReactNode } from "react";
import { Eye, EyeOff } from "lucide-react";

interface InputFieldProps {
  label: string;
  name: string;
  type?: string;
  error?: string;
  value: string;
  placeholder?: string;
  icon?: ReactNode;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

export function InputField({
  label,
  name,
  type = "text",
  error,
  value,
  placeholder,
  icon,
  onChange,
}: InputFieldProps) {
  const [showPassword, setShowPassword] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const isPassword = type === "password";
  const inputType = isPassword ? (showPassword ? "text" : "password") : type;
  const hasValue = value.length > 0;

  return (
    <div className="mb-4">
      <style>{`
        .input-label {
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
          transform-origin: left;
        }
        
        .input-label.floating {
          transform: translateY(-24px) scale(0.85);
          color: #1e40af;
        }
        
        .input-wrapper {
          position: relative;
        }
        
        .input-wrapper input:focus {
          outline: none;
        }
        
        .input-underline {
          position: absolute;
          bottom: 0;
          left: 0;
          width: 100%;
          height: 2px;
          background: linear-gradient(90deg, #1e40af, #1e3a8a);
          transform: scaleX(0);
          transform-origin: left;
          transition: transform 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        }
        
        .input-wrapper input:focus ~ .input-underline,
        .input-wrapper.has-value .input-underline {
          transform: scaleX(1);
        }
        
        .input-error {
          animation: shake 0.3s cubic-bezier(0.36, 0, 0.66, -0.56);
        }
        
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          25% { transform: translateX(-5px); }
          75% { transform: translateX(5px); }
        }
      `}</style>
      
      <div 
        className={`input-wrapper ${hasValue || isFocused ? 'has-value' : ''} 
          ${error ? 'input-error' : ''}`}
      >
        <label
          htmlFor={name}
          className={`input-label absolute text-sm font-medium text-gray-700 mb-1 block
            ${hasValue || isFocused ? 'floating' : ''}`}
        >
          {label}
        </label>
        
        <div className="flex items-center gap-2 relative">
          {icon && (
            <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 transition-colors duration-200">
              {icon}
            </span>
          )}
          
          <input
            id={name}
            name={name}
            type={inputType}
            value={value}
            placeholder={placeholder}
            onChange={onChange}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            className={`w-full px-3 ${icon ? 'pl-10' : ''} py-3 border rounded-lg 
              transition-all duration-200
              ${error 
                ? 'border-red-500 focus:ring-2 focus:ring-red-300 bg-red-50' 
                : isFocused
                ? 'border-blue-500 focus:ring-2 focus:ring-blue-300 bg-blue-50'
                : hasValue
                ? 'border-blue-300'
                : 'border-gray-300'
              }`}
          />
          
          {isPassword && (
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-1/2 transform -translate-y-1/2 
                text-gray-500 hover:text-gray-700 transition-colors duration-200
                hover:scale-110"
            >
              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          )}
          
          <div className="input-underline" />
        </div>
      </div>
      
      {error && (
        <p className="mt-1 text-sm text-red-600 animate-in fade-in slide-in-from-top-1 duration-200">
          {error}
        </p>
      )}
    </div>
  );
}
```

---

## 3. TARJETAS CON ANIMACIONES

### StatCard Mejorado

```tsx
import { ReactNode, useState, useEffect } from 'react';
import { motion } from 'framer-motion';

interface StatCardProps {
  label: string;
  value: number | string;
  icon: ReactNode;
  color: 'blue' | 'green' | 'red' | 'orange' | 'purple' | 'yellow';
}

export default function StatCard({ 
  label, 
  value, 
  icon, 
  color 
}: StatCardProps) {
  const [displayValue, setDisplayValue] = useState(0);
  const numericValue = typeof value === 'number' ? value : parseInt(value);

  const colorClasses = {
    blue: { bg: 'bg-blue-100', text: 'text-blue-600', number: 'text-blue-600' },
    green: { bg: 'bg-green-100', text: 'text-green-600', number: 'text-green-600' },
    red: { bg: 'bg-red-100', text: 'text-red-600', number: 'text-red-600' },
    orange: { bg: 'bg-orange-100', text: 'text-orange-600', number: 'text-orange-600' },
    purple: { bg: 'bg-purple-100', text: 'text-purple-600', number: 'text-purple-600' },
    yellow: { bg: 'bg-yellow-100', text: 'text-yellow-600', number: 'text-yellow-600' },
  };

  const c = colorClasses[color];

  // Animar el número contador
  useEffect(() => {
    if (typeof value !== 'number') return;
    
    let start = 0;
    const end = value;
    const duration = 1000; // ms
    const increment = end / (duration / 50);
    
    const timer = setInterval(() => {
      start += increment;
      if (start >= end) {
        setDisplayValue(end);
        clearInterval(timer);
      } else {
        setDisplayValue(Math.floor(start));
      }
    }, 50);
    
    return () => clearInterval(timer);
  }, [value]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      whileHover={{ 
        y: -8, 
        boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1)"
      }}
      className="bg-white rounded-xl border border-gray-200 p-6 
        shadow-sm transition-all duration-300 cursor-pointer group"
    >
      <div className="flex items-start justify-between mb-4">
        <div>
          <motion.p 
            className="text-sm font-medium text-gray-600 mb-1"
            animate={{ opacity: [0.7, 1, 0.7] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            {label}
          </motion.p>
          
          <motion.p 
            className={`text-4xl font-bold ${c.number}`}
            key={displayValue}
            initial={{ scale: 0.8 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", stiffness: 100 }}
          >
            {displayValue}
          </motion.p>
        </div>
        
        <motion.div 
          className={`${c.bg} p-3 rounded-lg`}
          animate={{ 
            rotate: [0, 10, -10, 0],
            scale: [1, 1.1, 1]
          }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <div className={`${c.text}`}>{icon}</div>
        </motion.div>
      </div>
      
      {/* Barra de progreso animada opcional */}
      <div className="h-1 bg-gray-100 rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: '100%' }}
          transition={{ duration: 2, ease: "easeInOut" }}
          className={`h-full ${c.bg}`}
        />
      </div>
    </motion.div>
  );
}
```

---

## 4. MODALES CON ANIMACIONES

### DeleteConfirmModal Mejorado

```tsx
import { AlertTriangle, Trash2, X } from 'lucide-react';
import { Product } from '../services/catalogService';
import { motion, AnimatePresence } from 'framer-motion';

interface DeleteConfirmModalProps {
  isOpen: boolean;
  product: Product | null;
  loading: boolean;
  onConfirm: () => Promise<void>;
  onCancel: () => void;
}

export default function DeleteConfirmModal({
  isOpen,
  product,
  loading,
  onConfirm,
  onCancel,
}: DeleteConfirmModalProps) {
  return (
    <AnimatePresence>
      {isOpen && product && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onCancel}
            className="fixed inset-0 bg-gradient-to-br from-black/30 via-black/20 to-black/30 backdrop-blur-sm z-40"
          />
          
          {/* Modal */}
          <motion.div
            initial={{ 
              opacity: 0, 
              scale: 0.95,
              y: 20
            }}
            animate={{ 
              opacity: 1, 
              scale: 1,
              y: 0
            }}
            exit={{ 
              opacity: 0, 
              scale: 0.95,
              y: 20
            }}
            transition={{ 
              type: "spring",
              damping: 25,
              stiffness: 300
            }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 pointer-events-none"
            onClick={e => e.stopPropagation()}
          >
            <div className="bg-white rounded-2xl max-w-md w-full overflow-hidden shadow-2xl pointer-events-auto">
              {/* Header */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 }}
                className="bg-red-50 px-6 py-4 flex items-center gap-3"
              >
                <motion.div
                  animate={{ rotate: [0, -10, 10, -10, 0] }}
                  transition={{ duration: 0.6, delay: 0.3 }}
                  className="p-2 bg-red-100 rounded-lg"
                >
                  <AlertTriangle className="text-red-600" size={24} />
                </motion.div>
                <div>
                  <h2 className="text-lg font-bold text-gray-900">Eliminar Producto</h2>
                  <p className="text-sm text-gray-600">Esta acción no se puede deshacer</p>
                </div>
              </motion.div>

              {/* Body */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.15 }}
                className="p-6 space-y-4"
              >
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                  className="bg-gray-50 rounded-lg p-4 border border-gray-200"
                >
                  <p className="text-xs text-gray-600 font-medium mb-2">PRODUCTO A ELIMINAR</p>
                  <p className="font-semibold text-gray-900">{product.style_name || product.name}</p>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.25 }}
                  className="bg-red-50 border border-red-200 rounded-lg p-3"
                >
                  <p className="text-sm text-red-800">
                    <span className="font-semibold">⚠️ Advertencia:</span> Se eliminarán todos los datos asociados.
                  </p>
                </motion.div>
              </motion.div>

              {/* Footer */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="flex items-center gap-3 p-6 border-t border-gray-200 bg-gray-50"
              >
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={onCancel}
                  disabled={loading}
                  className="flex-1 px-4 py-2 border border-gray-300 rounded-lg 
                    text-gray-700 font-medium hover:bg-gray-50 transition-colors 
                    disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Cancelar
                </motion.button>
                
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={onConfirm}
                  disabled={loading}
                  className="flex-1 px-4 py-2 bg-red-600 text-white rounded-lg font-medium 
                    hover:bg-red-700 transition-colors disabled:opacity-50 
                    disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  {loading ? (
                    <>
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 1, repeat: Infinity }}
                      >
                        ⟳
                      </motion.div>
                      Eliminando...
                    </>
                  ) : (
                    <>
                      <Trash2 size={16} />
                      Eliminar
                    </>
                  )}
                </motion.button>
              </motion.div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
```

---

## 5. NAVEGACIÓN CON ANIMACIONES

### LandingHeader con Menú Móvil Animado

```tsx
import { Link } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const navLinks = [
  { label: 'Inicio', href: '/' },
  { label: 'Catálogo', href: '/catalog' },
  { label: 'Nosotros', href: '/#nosotros' },
  { label: 'Contacto', href: '/#contacto' },
];

export default function LandingHeader() {
  const [menuOpen, setMenuOpen] = useState(false);

  const navVariants = {
    hidden: { opacity: 0, x: -300 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.3,
        staggerChildren: 0.1,
        delayChildren: 0.1,
      },
    },
    exit: { opacity: 0, x: -300, transition: { duration: 0.2 } },
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: { opacity: 1, x: 0 },
  };

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-gray-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between h-16">
        {/* Logo */}
        <motion.div
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <Link to="/" className="flex items-center">
            <img src="/logo.png" alt="CALZADO J&R" className="h-16 w-16 object-contain" />
          </Link>
        </motion.div>

        {/* Nav desktop */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link, idx) => (
            <motion.a
              key={link.label}
              href={link.href}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.05 }}
              className="text-black-600 font-medium position-relative group"
              whileHover={{ scale: 1.05 }}
            >
              {link.label}
              
              {/* Animated underline */}
              <motion.div
                className="absolute bottom-0 left-0 h-0.5 bg-gradient-to-r from-blue-800 to-blue-600"
                initial={{ width: 0 }}
                whileHover={{ width: '100%' }}
                transition={{ duration: 0.3 }}
              />
            </motion.a>
          ))}
        </nav>

        {/* Botones desktop */}
        <div className="hidden md:flex items-center gap-3">
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Link to="/auth/register" className="px-4 py-2 border border-blue-800 text-blue-800 rounded-lg font-medium">
              Regístrate
            </Link>
          </motion.div>
          
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Link to="/auth/login" className="px-4 py-2 bg-blue-800 text-white rounded-lg font-medium hover:bg-blue-900">
              Ingresar
            </Link>
          </motion.div>
        </div>

        {/* Hamburger */}
        <motion.button
          className="md:hidden"
          onClick={() => setMenuOpen(!menuOpen)}
          whileTap={{ scale: 0.9 }}
        >
          {menuOpen ? (
            <X className="w-6 h-6" />
          ) : (
            <Menu className="w-6 h-6" />
          )}
        </motion.button>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            initial="hidden"
            animate="visible"
            exit="exit"
            variants={navVariants}
            className="md:hidden absolute top-16 left-0 right-0 bg-white border-b border-gray-200 shadow-lg"
          >
            <div className="px-6 py-4 space-y-4">
              {navLinks.map((link) => (
                <motion.a
                  key={link.label}
                  href={link.href}
                  variants={itemVariants}
                  onClick={() => setMenuOpen(false)}
                  className="block text-black-600 font-medium hover:text-blue-800 transition-colors"
                >
                  {link.label}
                </motion.a>
              ))}
              
              <motion.div variants={itemVariants} className="flex gap-2 pt-2">
                <Link to="/auth/register" className="flex-1 px-4 py-2 border border-blue-800 text-blue-800 rounded-lg font-medium text-center">
                  Regístrate
                </Link>
                <Link to="/auth/login" className="flex-1 px-4 py-2 bg-blue-800 text-white rounded-lg font-medium text-center">
                  Ingresar
                </Link>
              </motion.div>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
```

---

## 6. SCROLL ANIMATIONS CON AOS

### Implementar parallax en landing

```tsx
// LandingPage.tsx
import AOS from 'aos';
import 'aos/dist/aos.css';
import { useEffect } from 'react';

export default function LandingPage() {
  useEffect(() => {
    AOS.init({
      duration: 800,
      easing: 'ease-in-out-quart',
      once: false,
    });
  }, []);

  return (
    <div className="min-h-screen flex flex-col">
      <LandingHeader />
      <main className="flex-1">
        <div data-aos="fade-up" data-aos-duration="800">
          <HeroSection />
        </div>
        
        <div data-aos="zoom-in" data-aos-delay="100">
          <CategoriesSection />
        </div>
        
        <div data-aos="fade-up" data-aos-delay="200">
          <AsessoriaSection />
        </div>
      </main>
    </div>
  );
}
```

---

## 7. INSTALACIÓN DE DEPENDENCIAS

```bash
# Framer Motion (recomendado para animaciones complejas)
npm install framer-motion

# AOS (Animate On Scroll)
npm install aos

# Puede usar Tailwind CSS directamente para animaciones simples
npm install -D tailwindcss
```

---

## 8. CONFIGURACIÓN EN tailwind.config.ts

```ts
import type { Config } from 'tailwindcss';

const config: Config = {
  theme: {
    extend: {
      animation: {
        'glow-pulse': 'glow-pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float': 'float 3s ease-in-out infinite',
        'shimmer': 'shimmer 2s linear infinite',
      },
      keyframes: {
        'glow-pulse': {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.5' },
        },
        'float': {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        'shimmer': {
          '0%': { backgroundPosition: '-1000px 0' },
          '100%': { backgroundPosition: '1000px 0' },
        },
      },
    },
  },
  plugins: [],
};

export default config;
```

---

## 9. CHECKLIST DE IMPLEMENTACIÓN

- [ ] Button.tsx - Agregar hover scale + active scale
- [ ] InputField.tsx - Label flotante + focus underline
- [ ] StatCard - Contador numérico + hover lift
- [ ] DeleteConfirmModal - Fade-in backdrop + zoom-in modal
- [ ] LandingHeader - Mobile menu slide-in + link underline
- [ ] Breadcrumbs - Link underline animation
- [ ] Modales - Agregar exit animations
- [ ] Tablas - Hover highlight + scroll indicator
- [ ] Landing sections - Scroll-trigger animations (AOS)
- [ ] CookieBanner - Slide-up appear animation
- [ ] ProductCard - Zoom-in image + badge slide-in

---

## 10. NOTAS DE PERFORMANCE

```tsx
// ✅ BUENO - Usar transform3d para mejor performance
<div className="transition-transform duration-300 hover:scale-105">
  
// ❌ MALO - Cambiar height anima en GPU
<div className="transition-height duration-300 hover:h-full">

// ✅ BUENO - Usar will-change
<div className="will-change-transform hover:scale-110">

// ✅ BUENO - Respetar prefers-reduced-motion
@media (prefers-reduced-motion: reduce) {
  * { animation: none !important; transition: none !important; }
}
```

---

**Última actualización:** Abril 2026
