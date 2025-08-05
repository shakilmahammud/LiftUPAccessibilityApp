import { useTheme } from "../contexts/ThemeContext";

export const useTextStyle = () => {
  const {
    isDarkMode,
    isHighContrast,
    isBiggerText,
    textSpacing,
    isDyslexia,
    textAlign,
    lineHeight,
    highlightLinks,
  } = useTheme();

  const textColor = isHighContrast
    ? isDarkMode
      ? "#FFFF00"
      : "#000000"
    : isDarkMode
    ? "#f0f0f0"
    : "#333333";

  const backgroundColor = isHighContrast
    ? isDarkMode
      ? "#000000"
      : "#FFFF00"
    : undefined;

  const getTextStyle = (baseStyle = {}) => {
    const baseFontSize = baseStyle.fontSize || 16;
    const baseLineHeight = baseStyle.lineHeight || baseFontSize * 1.2;

    return {
      ...baseStyle,
      color: textColor,
      backgroundColor: backgroundColor,
      fontSize: isBiggerText ? baseFontSize * 1.3 : baseFontSize,
      letterSpacing: textSpacing,
      fontFamily: isDyslexia ? "OpenDyslexic" : "System",
      textAlign: textAlign,
      lineHeight: baseLineHeight * lineHeight,
      textDecorationLine: highlightLinks ? "underline" : "none",
    };
  };

  return { getTextStyle, textColor };
};
