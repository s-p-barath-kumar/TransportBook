import React from "react";
import { View, StyleSheet, Text } from "react-native";
import StepIndicator from "react-native-step-indicator";
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';

const customStyles = {
  stepIndicatorSize: 14,
  currentStepIndicatorSize: 14,

  separatorStrokeWidth: 2,

  stepStrokeWidth: 2,
  currentStepStrokeWidth: 2,

  stepStrokeFinishedColor: "#4aae4f",
  stepStrokeCurrentColor: "#4aae4f",
  stepStrokeUnFinishedColor: "#cccccc",

  separatorFinishedColor: "#4aae4f",
  // separatorUnFinishedColor: "#cccccc",

  stepIndicatorFinishedColor: "#4aae4f",
  // stepIndicatorCurrentColor: "#ffffff",
  // stepIndicatorUnFinishedColor: "#ffffff",

  // 🔥 Hide numbers completely
  stepIndicatorLabelFontSize: 0,
  currentStepIndicatorLabelFontSize: 0,

  // Optional (if labels below are used)
  labelSize: 9,
  labelColor: "#999999",
  currentStepLabelColor: "#4aae4f",
};


export default function StepIndicatorComponent({ labels = [], currentStep = 0, onStepPress }) {
  // Render tick for finished steps
  const renderStepIndicator = ({ position, stepStatus }) => {
    if (stepStatus === "finished" || stepStatus === "current") {
      return (
        <View style={styles.tickContainer}>
          <MaterialCommunityIcons name="check" size={13} color="#fff" />
        </View>
      );
    } else {
      return (
        <View
              style={{
                width: 15,
                height: 15,
                borderRadius: 20,
                backgroundColor:
                     stepStatus === "finished"
                    ? "#4aae4f"
                    : "#aaaaaa",
              }}
            />
      );
    }
  };

  return (
    <View style={styles.container}>
      <StepIndicator
        stepCount={labels.length}
        customStyles={customStyles}
        currentPosition={currentStep}
        labels={labels}
        direction="horizontal"
        renderStepIndicator={renderStepIndicator}
        onPress={onStepPress}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingVertical: 20,
  },
  tickContainer: {
    width: 15,
    height: 15,
    borderRadius: 15,
    backgroundColor: "#4aae4f",
    justifyContent: "center",
    alignItems: "center",
  },
  numberContainer: {
    width: 15,
    height: 15,
    borderRadius: 15,
    backgroundColor: "#ffffff",
    justifyContent: "center",
    alignItems: "center",
  },
});
