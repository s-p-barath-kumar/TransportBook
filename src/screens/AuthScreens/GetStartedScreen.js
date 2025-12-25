// src/screens/GetStartedScreen.js
import React from "react";
import { View, Text, StyleSheet, Image, KeyboardAvoidingView, ScrollView, Platform } from "react-native";
import Button from "../../components/Button";
import TruckIcon from "../../assets/icons/truck.png"
import { AUTH_SCREENS } from "../../constants/authScreens";

export default function GetStartedScreen({ navigation }) {
  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
        <View style={styles.header}>
          <Text style={styles.title}>
            <Image source={TruckIcon} style={styles.appIcon} />
            <Text style={{ fontWeight: "600" }}>Transport</Text>
            <Text style={{ fontWeight: "200" }}>Book</Text>
          </Text>
        </View>
        <View style={styles.card} >
          <Text style={styles.headerText}>One app for all your</Text>
          <Text style={styles.decription}>Transport needs</Text>
          <View style={{ paddingVertical: 30 }}>
            <Text style={styles.subtitle}>Join India's #1</Text>
            <Text style={styles.subtitle}>Transport Directory</Text>
          </View>

          <Button
            title="Get Start"
            onPress={() => navigation.navigate(AUTH_SCREENS.LOGIN)}
          />

        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({

  container: { padding: 20, flex: 1, justifyContent: 'space-between', backgroundColor: '#0c8c59' },
  link: {
    marginTop: 15,
    color: "#0c8c59",
    textAlign: "center",
    fontSize: 15,
  },
  card: {
    width: "100%",
    borderRadius: 28,
    padding: 24,
    backgroundColor: "#fff",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.15,
    shadowRadius: 20,
    elevation: 10,
  },
  header: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  headerText: {
    fontSize: 26,
    fontWeight: "400",
    color: "#858597ff",
  },
  title: {
    fontSize: 26,
    fontWeight: "400",
    textAlign: "center",
    color: "#fff",
  },
  decription: {
    fontSize: 26,
    fontWeight: "600",
    paddingVertical: 10
  },
  appIcon: {
    width: 30,
    height: 30,
    tintColor: "#fff",
  },

  subtitle: {
    fontSize: 16,
    fontWeight: "400",

  },
  image: {
    width: 270,
    height: 420,
  }
});
