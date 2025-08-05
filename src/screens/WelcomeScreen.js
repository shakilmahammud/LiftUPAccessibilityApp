import React, { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
  StatusBar,
  ScrollView,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { AccessibilityModal } from "../components/AccessibilityModal";
import { useTheme } from "../contexts/ThemeContext";
import { useTextStyle } from "../hooks/useTextStyle";

export const WelcomeScreen = () => {
  const [modalVisible, setModalVisible] = useState(false);
  const { isDarkMode, highlightLinks, cursor } = useTheme();
  const { getTextStyle, textColor } = useTextStyle();

  const gradientColors = isDarkMode
    ? ["#2d1b2e", "#1a1a1a", "#000000"]
    : ["#ecc8f2", "#f2dbdc", "#efd0f5", "#eeccf7"];

  return (
    <LinearGradient
      colors={gradientColors}
      style={[styles.container, cursor && styles.cursor]}
    >
      <StatusBar
        barStyle={isDarkMode ? "light-content" : "dark-content"}
        backgroundColor="transparent"
        translucent
      />

      {/* Accessibility Header */}
      <View style={styles.header}>
        <TouchableOpacity
          style={[
            styles.accessibilityButton,
            highlightLinks && styles.highlighted,
          ]}
          onPress={() => setModalVisible(true)}
          accessibilityLabel="Open accessibility settings"
        >
          <Ionicons name="accessibility" size={20} color="#000" />
          <Text style={styles.accessibilityButtonText}>Accessibility</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[
            styles.languageSelector,
            highlightLinks && styles.highlighted,
          ]}
        >
          <Text style={[styles.languageText, { color: textColor }]}>
            🇿🇦 English
          </Text>
          <Ionicons name="chevron-down" size={16} color="#000" />
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.mainContent}>
        {/* Logo */}
        <Text style={[styles.logo, getTextStyle(styles.logo)]}>
          <Text style={styles.logoBold}>LiftUP</Text>
          <Text style={styles.logoLight}> Ai</Text>
        </Text>

        <View style={styles.welcomeContainer}>
          <Text style={[styles.title, getTextStyle(styles.title)]}>
            Welcome to
          </Text>
          <Text
            style={[
              styles.subtitle,
              getTextStyle(styles.subtitle),
              { color: "#c31ef9" },
            ]}
          >
            LiftUP Ai
          </Text>
          <Text style={[styles.description, getTextStyle(styles.description)]}>
            Your Smart Learning Companion!
          </Text>
        </View>

        <View style={styles.buttonGroup}>
          <TouchableOpacity
            style={[
              styles.getStartedWrapper,
              highlightLinks && styles.highlighted,
            ]}
          >
            <LinearGradient
              colors={["#F9D423", "#C74EF2"]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={styles.getStartedButton}
            >
              <Text style={styles.getStartedText}>Get Started</Text>
              <Ionicons name="chevron-forward" size={20} color="#fff" />
            </LinearGradient>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.loginButton, highlightLinks && styles.highlighted]}
          >
            <Text style={[styles.loginText, { color: textColor }]}>Log in</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>

      {/* Accessibility Modal */}
      <AccessibilityModal
        visible={modalVisible}
        onClose={() => setModalVisible(false)}
      />
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  cursor: {
    borderColor: "#c31ef9",
    borderWidth: 2,
    borderStyle: "dashed",
  },
  header: {
    paddingTop: 60,
    paddingHorizontal: 20,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  accessibilityButton: {
    flexDirection: "row",
    backgroundColor: "#fff",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    alignItems: "center",
  },
  accessibilityButtonText: {
    marginLeft: 6,
    fontSize: 14,
    fontWeight: "600",
  },
  languageSelector: {
    flexDirection: "row",
    alignItems: "center",
  },
  languageText: {
    fontWeight: "500",
    marginRight: 4,
  },
  mainContent: {
    flexGrow: 1,
    justifyContent: "flex-end",
    paddingHorizontal: 20,
    paddingBottom: 40,
  },
  logo: {
    fontSize: 32,
    fontWeight: "bold",
    marginBottom: 20,
    textAlign: "center",
  },
  logoBold: {
    fontWeight: "700",
    color: "#4B0082",
  },
  logoLight: {
    fontWeight: "400",
    color: "#000",
  },
  welcomeContainer: {
    marginBottom: 40,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 4,
    textAlign: "center",
    color: "#000",
  },
  subtitle: {
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 8,
    textAlign: "center",
  },
  description: {
    fontSize: 16,
    textAlign: "center",
    lineHeight: 22,
    opacity: 0.8,
    color: "#333",
  },
  buttonGroup: {
    width: "100%",
    gap: 16,
  },
  getStartedWrapper: {
    borderRadius: 25,
    overflow: "hidden",
  },
  getStartedButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 16,
    paddingHorizontal: 32,
  },
  getStartedText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
    marginRight: 8,
  },
  loginButton: {
    backgroundColor: "rgba(255, 255, 255, 0.4)",
    borderRadius: 25,
    paddingVertical: 16,
    paddingHorizontal: 32,
    alignItems: "center",
  },
  loginText: {
    fontSize: 16,
    fontWeight: "600",
  },
  highlighted: {
    borderWidth: 2,
    borderColor: "#c04",
  },
});
