import React from "react";
import {
  View,
  Text,
  TouchableOpacity,
  Modal,
  StyleSheet,
  Animated,
  Dimensions,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { AccessibilityOption } from "./AccessibilityOption";
import { useTheme } from "../contexts/ThemeContext";
import { LinearGradient } from "expo-linear-gradient";

const { width, height } = Dimensions.get("window");

export const AccessibilityModal = ({ visible, onClose }) => {
  const {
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
  } = useTheme();

  const slideAnim = React.useRef(new Animated.Value(height)).current;

  React.useEffect(() => {
    Animated.spring(slideAnim, {
      toValue: visible ? 0 : height,
      useNativeDriver: true,
      tension: 100,
      friction: 8,
    }).start();
  }, [visible]);

  const toggleTextSpacing = () => {
    setTextSpacing(textSpacing === 0 ? 2 : 0);
  };

  const toggleTextAlign = () => {
    const alignments = ["left", "center", "right"];
    const currentIndex = alignments.indexOf(textAlign);
    const nextIndex = (currentIndex + 1) % alignments.length;
    setTextAlign(alignments[nextIndex]);
  };

  const toggleLineHeight = () => {
    setLineHeight(lineHeight === 1.2 ? 1.8 : 1.2);
  };

  const ContentWrapper = ({ children }) =>
    isDarkMode ? (
      <View style={[styles.modalContent, styles.modalContentDark]}>
        {children}
      </View>
    ) : (
      <LinearGradient
        colors={["#f6edf6", "#e6d6ea"]}
        style={styles.modalContent}
      >
        {children}
      </LinearGradient>
    );

  return (
    <Modal
      visible={visible}
      transparent
      animationType="none"
      onRequestClose={onClose}
    >
      <View style={styles.modalOverlay}>
        <TouchableOpacity style={styles.modalBackdrop} onPress={onClose} />
        <Animated.View style={{ transform: [{ translateY: slideAnim }] }}>
          <ContentWrapper>
            {/* Header */}
            <View style={styles.modalHeader}>
              <Text
                style={[styles.modalTitle, isDarkMode && styles.modalTitleDark]}
              >
                Accessibility Menu
              </Text>
              <TouchableOpacity
                onPress={onClose}
                style={styles.closeButton}
                accessibilityLabel="Close accessibility menu"
              >
                <Ionicons
                  name="close"
                  size={24}
                  color={isDarkMode ? "#fff" : "#666"}
                />
              </TouchableOpacity>
            </View>

            {/* Options Grid */}
            <View style={styles.optionsGrid}>
              <AccessibilityOption
                icon="contrast"
                title="Contrast+"
                isActive={isHighContrast}
                onPress={() => setIsHighContrast(!isHighContrast)}
              />
              <AccessibilityOption
                icon={isDarkMode ? "sunny" : "moon"}
                title={isDarkMode ? "Light Mode" : "Dark Mode"}
                isActive={isDarkMode}
                onPress={() => setIsDarkMode(!isDarkMode)}
              />
              <AccessibilityOption
                icon="link"
                title="Highlight Links"
                isActive={highlightLinks}
                onPress={() => setHighlightLinks(!highlightLinks)}
              />
              <AccessibilityOption
                icon="text"
                title="Bigger Text"
                isActive={isBiggerText}
                onPress={() => setIsBiggerText(!isBiggerText)}
              />
              <AccessibilityOption
                icon="resize"
                title="Text Spacing"
                isActive={textSpacing > 0}
                onPress={toggleTextSpacing}
              />
              <AccessibilityOption
                icon="pause"
                title="Pause Animations"
                isActive={pauseAnimations}
                onPress={() => setPauseAnimations(!pauseAnimations)}
              />
              <AccessibilityOption
                icon="accessibility"
                title="Dyslexia"
                isActive={isDyslexia}
                onPress={() => setIsDyslexia(!isDyslexia)}
              />
              {/* <AccessibilityOption
                icon="locate"
                title="Cursor"
                isActive={cursor}
                onPress={() => setCursor(!cursor)}
              /> */}
              <AccessibilityOption
                icon="text"
                title="Text Align"
                isActive={textAlign !== "left"}
                onPress={toggleTextAlign}
              />
              <AccessibilityOption
                icon="list"
                title="Line Height"
                isActive={lineHeight > 1.2}
                onPress={toggleLineHeight}
              />
            </View>

            <TouchableOpacity
              style={styles.resetButton}
              onPress={resetAllAccessibility}
            >
              <Ionicons name="refresh" size={20} color="#fff" />
              <Text style={styles.resetButtonText}>
                Reset All Accessibility
              </Text>
            </TouchableOpacity>
          </ContentWrapper>
        </Animated.View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "flex-end",
  },
  modalBackdrop: {
    flex: 1,
  },
  modalContent: {
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    paddingTop: 20,
    paddingHorizontal: 20,
    paddingBottom: 40,
    marginHorizontal: 0,
    maxHeight: height * 0.75,
    elevation: 8,
  },
  modalContentDark: {
    backgroundColor: "#1a1a1a",
  },
  modalHeader: {
    alignItems: "center",
    justifyContent: "center",
    position: "relative",
    marginBottom: 20,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#333",
    textAlign: "center",
  },
  modalTitleDark: {
    color: "#fff",
  },
  closeButton: {
    position: "absolute",
    right: 0,
    top: -4,
    padding: 8,
  },
  optionsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    rowGap: 12,
  },
  resetButton: {
    backgroundColor: "#c31ef9",
    borderRadius: 24,
    paddingVertical: 14,
    paddingHorizontal: 24,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 8,
  },
  resetButtonText: {
    color: "#fff",
    fontSize: 15,
    fontWeight: "600",
  },
});
