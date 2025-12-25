import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import MaterialIcons from "react-native-vector-icons/MaterialIcons";

export default function SelectInput({ label, value, onPress , style}) {
  const isFilled = !!value;

  return (
    <TouchableOpacity style={[styles.container, style]} onPress={onPress} activeOpacity={0.8}>
      {/* Floating Label */}
      {isFilled && (
        <View style={styles.labelContainer}>
          <Text style={styles.floatingLabel}>{label}</Text>
        </View>
      )}

      {/* Input Row */}
      <View style={styles.inputRow}>
        <Text style={[styles.text, !isFilled && styles.placeholder]}>
          {value || label}
        </Text>
        <MaterialIcons name="keyboard-arrow-down" size={24} color="#9CA3AF" />
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    borderWidth: 1,
    borderColor: "#E5E7EB",
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 16,
    marginBottom: 16,
    position: "relative",
  },
  labelContainer: {
    position: "absolute",
    top: -10,
    left: 12,
    backgroundColor: "#fff",
    paddingHorizontal: 4,
  },
  floatingLabel: {
    fontSize: 12,
    color: "#9CA3AF",
  },
  inputRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  text: {
    fontSize: 16,
    color: "#000",
  },
  placeholder: {
    color: "#9CA3AF",
  },
});
