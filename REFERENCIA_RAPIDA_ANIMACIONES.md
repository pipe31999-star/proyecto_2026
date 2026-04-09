# ⚡ REFERENCIA RÁPIDA - Animaciones por Componente

## 📊 Tabla de Búsqueda Rápida

| Componente | Ubicación | Tipo | Animaciones Existentes | Recomendadas | Prioridad |
|------------|-----------|------|------------------------|--------------|-----------|
| **Button** | `components/ui/Button.tsx` | Button | `active: scale(0.98)` | hover-scale, focus-ring | 🔴 ALTA |
| **InputField** | `components/ui/InputField.tsx` | Input | None | label-float, focus-glow, underline-slide | 🔴 ALTA |
| **Breadcrumbs** | `components/ui/Breadcrumbs.tsx` | Nav | `transition-colors` | underline-slide, chevron-rotate | 🟡 MEDIA |
| **CookieBanner** | `components/ui/CookieBanner.tsx` | Banner | Delay 1s | slide-up, slide-down-exit | 🟢 BAJA |
| **CookiePolicyModal** | `components/ui/CookiePolicyModal.tsx` | Modal | None | fade-in, zoom-in, scroll-indicator | 🟡 MEDIA |
| **PrivacyPolicyModal** | `components/ui/PrivacyPolicyModal.tsx` | Modal | None | fade-in, zoom-in, scroll-indicator | 🟡 MEDIA |
| **TermsModal** | `components/ui/TermsModal.tsx` | Modal | None | fade-in, zoom-in, scroll-indicator | 🟡 MEDIA |
| **AppLayout** | `components/layout/AppLayout.tsx` | Layout | None | header-fade-in, content-slide-in | 🟢 BAJA |
| **AuthLayout** | `components/layout/AuthLayout.tsx` | Layout | None | form-container-fade-in | 🟢 BAJA |
| **DashboardFooter** | `components/layout/DashboardFooter.tsx` | Footer | None | fade-in | 🟢 BAJA |
| **StatCard** | `modules/dashboard-jefe/components/StatCard.tsx` | Card | `hover:shadow-md` | hover-lift, counter-animation, icon-pulse | 🔴 ALTA |
| **DeleteConfirmModal** | `modules/dashboard-jefe/components/DeleteConfirmModal.tsx` | Modal | None | fade-in-backdrop, zoom-in-modal, shake-option | 🔴 ALTA |
| **CreateUserForm** | `modules/dashboard-jefe/components/CreateUserForm.tsx` | Form | None | field-stagger, error-shake, success-toast | 🟡 MEDIA |
| **ProductCreateModal** | `modules/dashboard-jefe/components/ProductCreateModal.tsx` | Modal | None | form-fade-in, drag-hover-highlight | 🟡 MEDIA |
| **ProductEditModal** | `modules/dashboard-jefe/components/ProductEditModal.tsx` | Modal | None | form-fade-in, drag-hover-highlight | 🟡 MEDIA |
| **ContactClientModal** | `modules/dashboard-jefe/components/ContactClientModal.tsx` | Modal | None | fade-in, slide-in-from-right | 🟡 MEDIA |
| **StatusConfirmModal** | `modules/dashboard-jefe/components/StatusConfirmModal.tsx` | Modal | None | fade-in, zoom-in | 🟡 MEDIA |
| **OrderFormModal** | `modules/dashboard-jefe/components/OrderFormModal.tsx` | Modal | None | items-slide-in, add-bounce | 🟡 MEDIA |
| **AdjustInventoryModal** | `modules/dashboard-jefe/components/AdjustInventoryModal.tsx` | Modal | None | counter-animation, success-check | 🟡 MEDIA |
| **ImageViewerModal** | `modules/dashboard-jefe/components/ImageViewerModal.tsx` | Modal | None | zoom-in, fade-in, carousel-slide | 🟡 MEDIA |
| **StyleFormModal** | `modules/dashboard-jefe/components/catalog/StyleFormModal.tsx` | Modal | None | form-fade-in, stagger-fields | 🟡 MEDIA |
| **WhatsAppButton** | `modules/landing/components/WhatsAppButton.tsx` | Button | `hover:scale-110, transition-all duration-300` | pulse-infinite, glow-effect, tooltip-fade | 🟡 MEDIA |
| **LandingHeader** | `modules/landing/components/LandingHeader.tsx` | Header | `transition-colors duration-200` | sticky-shadow, mobile-menu-slide, link-underline | 🔴 ALTA |
| **LandingFooter** | `modules/landing/components/LandingFooter.tsx` | Footer | None | fade-in, link-hover-color | 🟢 BAJA |
| **HeroSection** | `modules/landing/components/sections/HeroSection.tsx` | Hero | None | text-fade-in, button-bounce, parallax | 🟡 MEDIA |
| **CategoriesSection** | `modules/landing/components/sections/CategoriesSection.tsx` | Section | `hover:shadow-md, group-hover:scale-105` | parallax, text-slide-up, overlay-fade | 🟡 MEDIA |
| **AsessoriaSection** | `modules/landing/components/sections/AsessoriaSection.tsx` | Section | None | scroll-trigger-fade, icon-scale | 🟢 BAJA |
| **WhyChooseUsSection** | `modules/landing/components/sections/WhyChooseUsSection.tsx` | Section | None | scroll-trigger-fade, item-stagger | 🟢 BAJA |
| **CTAFinalSection** | `modules/landing/components/sections/CTAFinalSection.tsx` | CTA | None | scroll-trigger-zoom, button-bounce | 🟢 BAJA |
| **MetricsSection** | `modules/landing/components/sections/MetricsSection.tsx` | Section | None | counter-animation, scroll-trigger | 🟢 BAJA |
| **LoginPage** | `modules/auth/pages/LoginPage.tsx` | Page | None | form-fade-in, label-float | 🟡 MEDIA |
| **RegisterPage** | `modules/auth/pages/RegisterPage.tsx` | Page | None | form-fade-in, label-float | 🟡 MEDIA |
| **ForgotPasswordPage** | `modules/auth/pages/ForgotPasswordPage.tsx` | Page | None | form-fade-in, email-submit-feedback | 🟡 MEDIA |
| **ResetPasswordPage** | `modules/auth/pages/ResetPasswordPage.tsx` | Page | None | form-fade-in, password-strength-meter | 🟡 MEDIA |
| **ChangePasswordPage** | `modules/auth/pages/ChangePasswordPage.tsx` | Page | None | form-fade-in, password-strength-meter | 🟡 MEDIA |
| **PublicCatalogPage** | `modules/landing/pages/PublicCatalogPage.tsx` | Page | `scroll-trigger, hover:scale-110` | card-stagger, badge-slide, search-highlight | 🟡 MEDIA |
| **CatalogPage (Admin)** | `modules/dashboard-jefe/pages/CatalogPage.tsx` | Page | `overflow-x-auto` | table-hover-highlight, scroll-indicator | 🟡 MEDIA |
| **OrdersPage** | `modules/dashboard-jefe/pages/OrdersPage.tsx` | Page | `hover:bg-gray-50 transition-colors` | table-hover-lift, row-stagger, status-pulse | 🟡 MEDIA |
| **ClientsPage** | `modules/dashboard-jefe/pages/ClientsPage.tsx` | Page | `hover:bg-gray-50` | table-hover-lift, row-stagger | 🟡 MEDIA |
| **EmployeesPage** | `modules/dashboard-jefe/pages/EmployeesPage.tsx` | Page | None | table-hover-lift, row-stagger | 🟡 MEDIA |
| **InventoryPage** | `modules/dashboard-jefe/pages/InventoryPage.tsx` | Page | None | table-hover-lift, stock-indicator-pulse | 🟡 MEDIA |
| **UsersManagementPage** | `modules/dashboard-jefe/pages/UsersManagementPage.tsx` | Page | None | table-hover-lift, row-stagger | 🟡 MEDIA |
| **DashboardPage (Admin)** | `modules/dashboard-jefe/pages/DashboardPage.tsx` | Page | None | card-stagger, chart-animate | 🟡 MEDIA |
| **LandingPage** | `modules/landing/pages/LandingPage.tsx` | Page | None | section-fade-in, scroll-trigger-cascade | 🟡 MEDIA |

---

## 🎯 QUICK START - Por Tipo de Componente

### 🔵 BOTONES
```tsx
// Ubicaciones: Button.tsx, WhatsAppButton.tsx, LandingHeader.tsx
// Animaciones: hover-scale, active-scale, focus-ring, ripple, glow

// Básico (Tailwind):
className="hover:scale-105 active:scale-95 transition-transform duration-200"

// Avanzado (Framer):
whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
```

### 📝 INPUTS
```tsx
// Ubicaciones: InputField.tsx, CreateUserForm.tsx, todas las páginas auth
// Animaciones: label-float, focus-glow, focus-underline-slide, error-shake

// Básico:
focus:ring-2 focus:ring-blue-300 focus:scale-y-110
```

### 💳 TARJETAS
```tsx
// Ubicaciones: StatCard.tsx, CategoryCard, ProductCard
// Animaciones: hover-lift, counter-animation, icon-pulse, parallax

// Básico:
hover:scale-105 hover:-translate-y-2 transition-all duration-300
```

### 🪟 MODALES
```tsx
// Ubicaciones: Todos los Modal.tsx files
// Animaciones: fade-in-backdrop, zoom-in-modal, slide-in-content

// Con Framer:
initial={{ opacity: 0, scale: 0.95 }}
animate={{ opacity: 1, scale: 1 }}
exit={{ opacity: 0, scale: 0.95 }}
transition={{ type: "spring", damping: 25, stiffness: 300 }}
```

### 🧭 NAVEGACIÓN
```tsx
// Ubicaciones: LandingHeader.tsx, Breadcrumbs.tsx, AppLayout.tsx
// Animaciones: sticky-shadow, mobile-menu-slide, link-underline, chevron-rotate

// Underline slide:
initial={{ width: 0 }}
whileHover={{ width: '100%' }}
transition={{ duration: 0.3 }}
```

### 📊 TABLAS
```tsx
// Ubicaciones: OrdersPage.tsx, ClientsPage.tsx, CatalogPage.tsx
// Animaciones: hover-highlight, row-stagger, scroll-indicator

// Hover effect:
hover:bg-gray-50 hover:shadow-md transition-all duration-300
```

---

## 📂 ESTRUCTURA DE CARPETAS

```
fe/src/
├── components/
│   ├── ui/               ← INPUT, BUTTON, MODALES COMUNES
│   └── layout/           ← LAYOUTS, HEADER, FOOTER
├── modules/
│   ├── landing/
│   │   ├── components/   ← LANDING SPECIFIC COMPONENTS
│   │   │   └── sections/ ← HERO, CATEGORIES, CTA
│   │   └── pages/
│   ├── auth/
│   │   └── pages/        ← LOGIN, REGISTER, FORMS
│   └── dashboard-jefe/
│       ├── components/   ← MODALES, CARDS, FORMS ADMIN
│       │   └── catalog/  ← CATALOG MODALES
│       └── pages/        ← ADMIN PAGES, TABLAS
```

---

## 🚀 PASOS PARA IMPLEMENTAR ANIMACIONES

### 1. SIMPLE (Tailwind CSS)
```tsx
// Agregar a className
"transition-all duration-300 hover:scale-105 hover:shadow-lg"
```

### 2. MEDIA (Custom CSS)
```tsx
<style>{`
  .my-animation {
    animation: float 3s ease-in-out infinite;
  }
  @keyframes float {
    0%, 100% { transform: translateY(0); }
    50% { transform: translateY(-10px); }
  }
`}</style>
```

### 3. AVANZADA (Framer Motion)
```tsx
import { motion } from 'framer-motion';
<motion.div
  initial={{ opacity: 0 }}
  animate={{ opacity: 1 }}
  whileHover={{ scale: 1.05 }}
/>
```

---

## ⚙️ CONFIGURACIÓN GLOBAL

### tailwind.config.ts
```ts
extend: {
  animation: {
    'glow-pulse': 'glow-pulse 2s infinite',
    'float': 'float 3s ease-in-out infinite',
  },
  keyframes: {
    'glow-pulse': {
      '0%, 100%': { opacity: '1' },
      '50%': { opacity: '0.5' },
    },
  }
}
```

### CSS Global (globals.css)
```css
@media (prefers-reduced-motion: reduce) {
  * {
    animation: none !important;
    transition: none !important;
  }
}
```

---

## 📈 IMPACT SCORE (Importancia UX)

| Componente | Score | Razón |
|------------|-------|-------|
| Button hover | 9/10 | Feedback inmediato crucial |
| Input label float | 8/10 | Mejora mucho la UX |
| StatCard counter | 7/10 | Visual polish |
| Modal entrance | 8/10 | Transición profesional |
| Table hover | 6/10 | Claridad visual |
| Link underline | 5/10 | Polish cosmético |
| Icon pulse | 4/10 | Atrae atención |
| Parallax | 5/10 | Visual appeal |

---

## ✅ CHECKLIST FINAL

### Por Prioridad

**🔴 ALTA - Implementar Primero**
- [ ] Button hover/active states (Button.tsx)
- [ ] Input label float (InputField.tsx)
- [ ] Modal fade-in/zoom (DeleteConfirmModal.tsx)
- [ ] StatCard hover lift (StatCard.tsx)
- [ ] LandingHeader sticky shadow (LandingHeader.tsx)

**🟡 MEDIA - Implementar Segundo**
- [ ] Form field stagger (CreateUserForm.tsx)
- [ ] Table row hover (OrdersPage.tsx)
- [ ] Breadcrumbs underline (Breadcrumbs.tsx)
- [ ] CTA button animations (HeroSection.tsx)
- [ ] Category card parallax (CategoriesSection.tsx)

**🟢 BAJA - Implementar Último**
- [ ] Icon pulse animations
- [ ] Footer fade-in
- [ ] Link hover effects
- [ ] Badge animations
- [ ] Background gradients

---

## 🔗 REFERENCIAS RÁPIDAS

### Sincronización de Animaciones
```tsx
// Stagger children
transition={{
  staggerChildren: 0.1,
  delayChildren: 0.2,
}}
```

### Ciclos Infinitos
```tsx
transition={{
  duration: 2,
  repeat: Infinity,
  repeatType: "loop",
  ease: "ease-in-out"
}}
```

### Efectos de Resorte
```tsx
transition={{
  type: "spring",
  stiffness: 300,
  damping: 20
}}
```

---

**Última actualización:** Abril 2026
**Versión:** 1.0
**Mantenedor:** Frontend Team
