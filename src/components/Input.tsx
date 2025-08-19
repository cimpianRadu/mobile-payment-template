import React from "react";
import { TextInput, View, Text, StyleSheet, TextInputProps, ViewStyle } from "react-native";
import { colors, spacing, borderRadius, textStyles } from "../theme";

interface InputProps extends TextInputProps {
  label?: string;
  error?: string;
  containerStyle?: ViewStyle;
}

export const Input: React.FC<InputProps> = ({ label, error, style, containerStyle, ...props }) => {
  return (
    <View style={[styles.container, containerStyle]}>
      {label && <Text style={styles.label}>{label}</Text>}
      <TextInput style={[styles.input, error && styles.inputError, style]} placeholderTextColor={colors.text.tertiary} {...props} />
      {error && <Text style={styles.error}>{error}</Text>}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: spacing.sm,
  },
  label: {
    fontSize: 14,
    fontWeight: "500",
    color: colors.text.secondary,
    marginBottom: spacing[1],
  },
  input: {
    fontSize: 16,
    fontWeight: "400",
    borderWidth: 1,
    borderColor: colors.border.light,
    borderRadius: borderRadius.base,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    backgroundColor: colors.background.primary,
    color: colors.text.primary,
    minHeight: 44,
  },
  inputError: {
    borderColor: colors.error[500],
  },
  error: {
    fontSize: 12,
    fontWeight: "400",
    color: colors.error[500],
    marginTop: spacing[1],
  },
});
