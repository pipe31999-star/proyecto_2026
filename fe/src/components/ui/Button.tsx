/**
 * Archivo: components/ui/Button.tsx
 * Descripción: Botón reutilizable con estado de carga y alineación estandarizada.
 * 
 * ¿Qué? Componente de botón con variantes primary/secondary y spinner de carga.
 * ¿Para qué? Estandarizar la UI y cumplir con la restricción RD-003 (alineación) y WCAG.
 * ¿Impacto? Centraliza el diseño de acciones y previene el uso de degradados prohibidos (RD-001).
 */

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

  const baseClasses =
    "btn-glow rounded-lg px-6 py-3 text-sm font-semibold transition-all duration-300 disabled:cursor-not-allowed disabled:opacity-60 relative overflow-hidden " +
    "hover:scale-105 hover:shadow-lg active:scale-95 " +
    "focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500";

  const variantClasses =
    variant === "primary"
      ? "bg-[#1e3a8a] text-white hover:bg-[#1e40af] shadow-md hover:shadow-xl"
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
          transition: width 0.6s ease-out, height 0.6s ease-out;
        }
        
        .btn-glow:active::before {
          width: 300px;
          height: 300px;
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
        aria-busy={isLoading}
        aria-label={isLoading ? "Procesando, por favor espera" : undefined}
        className={`${baseClasses} ${variantClasses} ${widthClass}`}
      >
        <span className="relative z-10">
          {isLoading ? (
            <span className="flex items-center justify-center gap-2">
              <svg
                className="h-4 w-4 animate-spin"
                viewBox="0 0 24 24"
                fill="none"
              >
                <circle
                  className="opacity-25"
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  strokeWidth="4"
                />
                <path
                  className="opacity-75"
                  fill="currentColor"
                  d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                />
              </svg>
              Procesando...
            </span>
          ) : (
            children
          )}
        </span>
      </button>
    </>
  );
}
