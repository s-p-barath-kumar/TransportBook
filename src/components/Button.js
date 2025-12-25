import React from "react";
import {
  TouchableOpacity,
  Text,
  ActivityIndicator,
  StyleSheet,
} from "react-native";
import LinearGradient from "react-native-linear-gradient";

export default function Button({
  title,
  onPress,
  loading,
  style,
  colors = ["#10ce82ff", "#00ff80ff"],
  textColor = "#FFFFFF",
  variant = "gradient", // "gradient" | "outline"
  borderColor = "#10ce82ff",
}) {
  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={loading}
      style={[{ width: "100%", padding : "10" }, style]}
      activeOpacity={0.8}
    >
      {variant === "outline" ? (
        // ----------- OUTLINE BUTTON -----------
        <TouchableOpacity
          style={[styles.outlineButton, { borderColor }]}
          onPress={onPress}
          activeOpacity={0.8}
        >
          {loading ? (
            <ActivityIndicator color={borderColor} />
          ) : (
            <Text style={[styles.outlineText, { color: borderColor }]}>
              {title}
            </Text>
          )}
        </TouchableOpacity>
      ) : (
        // ----------- GRADIENT BUTTON -----------
        <LinearGradient
          colors={colors}
          start={{ x: 0, y: 1 }}
          end={{ x: 0, y: 0 }}
          style={styles.button}
        >
          {loading ? (
            <ActivityIndicator color={textColor} />
          ) : (
            <Text style={[styles.text, { color: textColor }]}>{title}</Text>
          )}
        </LinearGradient>
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    paddingVertical: 12,
    borderRadius: 15,
    justifyContent: "center",
    alignItems: "center",
  },
  outlineButton: {
    paddingVertical: 11,
    borderRadius: 15,
    borderWidth: 2,
    backgroundColor: "#FFFFFF",
    justifyContent: "center",
    alignItems: "center",
  },
  text: {
    fontSize: 15,
    fontWeight: "600",
  },
  outlineText: {
    fontSize: 15,
    fontWeight: "600",
  },
});
