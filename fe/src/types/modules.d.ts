/* Declaración de tipos para los módulos principales del proyecto */

/// <reference types="react" />
/// <reference types="react-dom" />

declare module "react" {
  export * from "react";
}

declare module "react-dom" {
  export * from "react-dom";
}

declare module "react-router-dom" {
  export * from "react-router-dom";
}

declare module "lucide-react" {
  export * from "lucide-react";
}

declare module "@/components/ui/Button" {
  export * from "@/components/ui/Button";
}

declare module "@/components/ui/InputField" {
  export * from "@/components/ui/InputField";
}

declare module "@/context/AuthContext" {
  export * from "@/context/AuthContext";
}

declare module "@/hooks/useAuth" {
  export * from "@/hooks/useAuth";
}
