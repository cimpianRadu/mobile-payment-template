export * from "./colors";
export * from "./typography";
export * from "./spacing";

import { colors } from "./colors";
import { typography } from "./typography";
import { spacing, borderRadius, shadows } from "./spacing";

// Main theme object that combines all theme properties
export const theme = {
  colors,
  typography,
  spacing,
  borderRadius,
  shadows,
};

export default theme;
