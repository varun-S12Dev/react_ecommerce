"use client";

import { useTheme } from "next-themes";
import { Toaster as Sonner, ToasterProps } from "sonner";

const Toaster = ({ ...props }: ToasterProps) => {
  const { theme = "system" } = useTheme();

  return (
<Sonner
  position="top-right"
  richColors
  closeButton
  theme={theme as ToasterProps["theme"]}
  toastOptions={{
    style: {
      background: "#7C3AED",
      color: "#FFFFFF",
      border: "1px solid #6D28D9",
      borderRadius: "12px",
    },
  }}
  {...props}
/>
  );
};

export { Toaster };
