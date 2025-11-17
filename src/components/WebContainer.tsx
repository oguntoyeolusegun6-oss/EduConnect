import React from "react";
import { View, Platform } from "react-native";

interface WebContainerProps {
  children: React.ReactNode;
  maxWidth?: "sm" | "md" | "lg" | "xl" | "2xl" | "full";
  className?: string;
}

const maxWidthClasses = {
  sm: "max-w-screen-sm",
  md: "max-w-screen-md",
  lg: "max-w-screen-lg",
  xl: "max-w-screen-xl",
  "2xl": "max-w-screen-2xl",
  full: "w-full",
};

export default function WebContainer({
  children,
  maxWidth = "xl",
  className = "",
}: WebContainerProps) {
  if (Platform.OS !== "web") {
    return <>{children}</>;
  }

  return (
    <View className={`w-full ${maxWidthClasses[maxWidth]} mx-auto ${className}`}>
      {children}
    </View>
  );
}
