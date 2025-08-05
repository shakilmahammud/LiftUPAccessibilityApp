import React from "react";
import { TouchableOpacity, Text, StyleSheet, Dimensions } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useTheme } from "../contexts/ThemeContext";

const { width } = Dimensions.get("window");

export const AccessibilityOption = ({
  icon,
  title,
  isActive,
  onPress,
  accessibilityLabel,
}) => {
  const { isDarkMode } = useTheme();

  return (
    <TouchableOpacity
      style={[
        styles.optionButton,
        isActive && styles.optionButtonActive,
        isDarkMode && styles.optionButtonDark,
      ]}
      onPress={onPress}
      accessibilityLabel={accessibilityLabel}
      accessibilityRole="button"
      accessibilityState={{ selected: isActive }}
    >
      <Ionicons
        name={icon}
        size={24}
        color={isDarkMode ? "#fff" : isActive ? "#8b5a8c" : "#666"}
      />
      <Text
        style={[
          styles.optionText,
          isActive && styles.optionTextActive,
          isDarkMode && styles.optionTextDark,
        ]}
      >
        {title}
      </Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  optionButton: {
    width: (width - 80) / 3,
    aspectRatio: 1,
    backgroundColor: "#f5f5f5",
    borderRadius: 12,
    padding: 12,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 12,
  },
  optionButtonActive: {
    backgroundColor: "#e5d2eb",
    borderColor: "#8b5a8c",
    borderWidth: 2,
  },
  optionButtonDark: {
    backgroundColor: "#2a2a2a",
  },
  optionText: {
    fontSize: 12,
    fontWeight: "500",
    color: "#666",
    textAlign: "center",
    marginTop: 6,
  },
  optionTextActive: {
    color: "#8b5a8c",
    fontWeight: "600",
  },
  optionTextDark: {
    color: "#ccc",
  },
});
