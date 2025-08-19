export const typography = {
  // Font sizes
  fontSize: {
    xs: 12,
    sm: 14,
    base: 16,
    lg: 18,
    xl: 20,
    "2xl": 24,
    "3xl": 30,
    "4xl": 36,
    "5xl": 48,
  },

  // Font weights
  fontWeight: {
    normal: "400" as const,
    medium: "500" as const,
    semibold: "600" as const,
    bold: "700" as const,
  },

  // Line heights
  lineHeight: {
    none: 1,
    tight: 1.25,
    snug: 1.375,
    normal: 1.5,
    relaxed: 1.625,
    loose: 2,
  },

  // Text styles for common use cases
  textStyles: {
    // Headings
    h1: {
      fontSize: 30,
      fontWeight: "700" as const,
      lineHeight: 1.25,
    },
    h2: {
      fontSize: 24,
      fontWeight: "600" as const,
      lineHeight: 1.25,
    },
    h3: {
      fontSize: 20,
      fontWeight: "600" as const,
      lineHeight: 1.375,
    },
    h4: {
      fontSize: 18,
      fontWeight: "600" as const,
      lineHeight: 1.375,
    },
    h5: {
      fontSize: 16,
      fontWeight: "600" as const,
      lineHeight: 1.5,
    },
    h6: {
      fontSize: 14,
      fontWeight: "600" as const,
      lineHeight: 1.5,
    },

    // Body text
    body: {
      fontSize: 16,
      fontWeight: "400" as const,
      lineHeight: 1.5,
    },
    bodySmall: {
      fontSize: 14,
      fontWeight: "400" as const,
      lineHeight: 1.5,
    },
    caption: {
      fontSize: 12,
      fontWeight: "400" as const,
      lineHeight: 1.5,
    },

    // Button text
    button: {
      fontSize: 16,
      fontWeight: "600" as const,
      lineHeight: 1.5,
    },
    buttonSmall: {
      fontSize: 14,
      fontWeight: "600" as const,
      lineHeight: 1.5,
    },

    // Input text
    input: {
      fontSize: 16,
      fontWeight: "400" as const,
      lineHeight: 1.5,
    },
  },
};

export const { fontSize, fontWeight, lineHeight, textStyles } = typography;
