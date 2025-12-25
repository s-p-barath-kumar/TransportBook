import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  Image,
} from "react-native";

export default function Input({
  label,
  iconLeft,
  iconRight,
  onRightPress,
  error,          // <-- new
  touched,        // <-- new
  onBlur,
  onFocus,
  style,
  ...props
}) {
  const [isFocused, setIsFocused] = useState(false);

  const handleFocus = () => {
    setIsFocused(true);
    onFocus && onFocus();
  };

  const handleBlur = () => {
    setIsFocused(false);
    onBlur && onBlur();
  };

  return (
    <View style={styles.wrapper}>
      {label && (
        <Text
          style={[
            styles.label,
            error && touched ? { color: "red" } : {}
          ]}
        >
          {label}
        </Text>
      )}

      <View
        style={[
          styles.inputContainer,
          isFocused && { borderColor: "#0c8c59" },
          error && touched && { borderColor: "red" }
        ]}
      >
        {iconLeft && (
          <Image source={iconLeft} style={styles.leftImage} />
        )}

        <TextInput
          style={[styles.input, style]}
          placeholderTextColor="#A2A3B2"
          onFocus={handleFocus}
          onBlur={handleBlur}
          {...props}
        />

        {iconRight && (
          <TouchableOpacity onPress={onRightPress}>
            <Image source={iconRight} style={styles.rightImage} />
          </TouchableOpacity>
        )}
      </View>

      {error && touched && (
        <Text style={styles.errorText}>{error}</Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    width: "100%",
    marginBottom: 15,
  },

  label: {
    fontSize: 14,
    color: "#333",
    marginBottom: 5,
    fontWeight: "500",
  },

  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1.2,
    borderColor: "#d9d9e5",
    borderRadius: 10,
    paddingHorizontal: 12,
    backgroundColor: "#fff",
    height: 55,
  },

  leftImage: {
    width: 20,
    height: 20,
    tintColor: "#0c8c59",
    marginRight: 10,
  },

  input: {
    flex: 1,
    fontSize: 15,
    color: "#333",
  },

  rightImage: {
    width: 22,
    height: 22,
    tintColor: "#0c8c59",
    marginLeft: 10,
  },

  errorText: {
    color: "red",
    fontSize: 13,
    marginTop: 5,
  },
});
