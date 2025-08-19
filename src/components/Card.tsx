import React from "react";
import { View, StyleSheet, ViewStyle } from "react-native";
import { colors, spacing, borderRadius, shadows } from "../theme";

interface CardProps {
  children: React.ReactNode;
  style?: ViewStyle;
  padding?: number;
  shadow?: "none" | "sm" | "base" | "md" | "lg";
}

export const Card: React.FC<CardProps> = ({ children, style, padding = spacing.md, shadow = "base" }) => {
  return <View style={[styles.card, shadow !== "none" && shadows[shadow], { padding }, style]}>{children}</View>;
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.background.primary,
    borderRadius: borderRadius.base,
    borderWidth: 1,
    borderColor: colors.border.light,
  },
});
