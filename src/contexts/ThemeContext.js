import React, { createContext, useContext, useState } from "react";

const ThemeContext = createContext();

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error("useTheme must be used within a ThemeProvider");
  }
  return context;
};

export const ThemeProvider = ({ children }) => {
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [isHighContrast, setIsHighContrast] = useState(false);
  const [isBiggerText, setIsBiggerText] = useState(false);
  const [textSpacing, setTextSpacing] = useState(0);
  const [pauseAnimations, setPauseAnimations] = useState(false);
  const [isDyslexia, setIsDyslexia] = useState(false);
  const [cursor, setCursor] = useState(false);
  const [textAlign, setTextAlign] = useState("left");
  const [lineHeight, setLineHeight] = useState(1.2);
  const [highlightLinks, setHighlightLinks] = useState(false);

  const resetAllAccessibility = () => {
    setIsDarkMode(false);
    setIsHighContrast(false);
    setIsBiggerText(false);
    setTextSpacing(0);
    setPauseAnimations(false);
    setIsDyslexia(false);
    setCursor(false);
    setTextAlign("left");
    setLineHeight(1.2);
    setHighlightLinks(false);
  };

  const value = {
    isDarkMode,
    setIsDarkMode,
    isHighContrast,
    setIsHighContrast,
    isBiggerText,
    setIsBiggerText,
    textSpacing,
    setTextSpacing,
    pauseAnimations,
    setPauseAnimations,
    isDyslexia,
    setIsDyslexia,
    cursor,
    setCursor,
    textAlign,
    setTextAlign,
    lineHeight,
    setLineHeight,
    highlightLinks,
    setHighlightLinks,
    resetAllAccessibility,
  };

  return (
    <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
  );
};
