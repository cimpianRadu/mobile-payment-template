import React from "react";
import { TouchableOpacity, Text, StyleSheet, ViewStyle, TextStyle, ActivityIndicator } from "react-native";
import { colors, spacing, borderRadius, textStyles, shadows } from "../theme";

type ButtonVariant = "primary" | "secondary" | "outline" | "ghost" | "destructive";
type ButtonSize = "sm" | "base" | "lg";

interface ButtonProps {
  title: string;
  onPress: () => void;
  variant?: ButtonVariant;
  size?: ButtonSize;
  disabled?: boolean;
  loading?: boolean;
  style?: ViewStyle;
  testID?: string;
}

export const Button: React.FC<ButtonProps> = ({ title, onPress, variant = "primary", size = "base", disabled = false, loading = false, style, testID }) => {
  const buttonStyle = [styles.base, styles[variant], styles[`${size}Size`], disabled && styles.disabled, style];

  const textStyle = [styles.text, styles[`${variant}Text`], styles[`${size}Text`], disabled && styles.disabledText];

  return (
    <TouchableOpacity style={buttonStyle} onPress={onPress} disabled={disabled || loading} activeOpacity={0.7} testID={testID}>
      {loading ? <ActivityIndicator size="small" color={variant === "primary" ? colors.white : colors.primary[500]} /> : <Text style={textStyle}>{title}</Text>}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  base: {
    borderRadius: borderRadius.base,
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "row",
    ...shadows.sm,
  },

  // Variants
  primary: {
    backgroundColor: colors.primary[500],
    borderWidth: 1,
    borderColor: colors.primary[500],
  },
  secondary: {
    backgroundColor: colors.secondary[500],
    borderWidth: 1,
    borderColor: colors.secondary[500],
  },
  outline: {
    backgroundColor: colors.white,
    borderWidth: 2,
    borderColor: colors.primary[500],
  },
  ghost: {
    backgroundColor: "transparent",
    borderWidth: 0,
  },
  destructive: {
    backgroundColor: colors.error[500],
    borderWidth: 1,
    borderColor: colors.error[500],
  },

  // Sizes
  smSize: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    minHeight: 40,
  },
  baseSize: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    minHeight: 48,
  },
  lgSize: {
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.lg,
    minHeight: 56,
  },

  // Text styles
  text: {
    fontSize: 16,
    fontWeight: "600",
    textAlign: "center",
  },
  primaryText: {
    color: colors.white,
  },
  secondaryText: {
    color: colors.text.primary,
  },
  outlineText: {
    color: colors.primary[600],
  },
  ghostText: {
    color: colors.primary[500],
  },
  destructiveText: {
    color: colors.white,
  },

  // Size-specific text styles
  smText: {
    fontSize: 14,
    fontWeight: "600",
  },
  baseText: {
    fontSize: 16,
    fontWeight: "600",
  },
  lgText: {
    fontSize: 18,
    fontWeight: "600",
  },

  // Disabled state
  disabled: {
    backgroundColor: colors.gray[300],
    borderColor: colors.gray[400],
    opacity: 1,
  },
  disabledText: {
    color: colors.gray[700],
  },
});
