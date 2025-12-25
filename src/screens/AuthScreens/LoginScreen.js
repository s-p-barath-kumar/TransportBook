import React, { useState } from "react";
import { View, Text, StyleSheet, Image, KeyboardAvoidingView, Platform, ScrollView, Alert } from "react-native";
import Input from "../../components/Input";
import Button from "../../components/Button";
import EmailIcon from "../../assets/icons/email.png"
import PasswordIcon from "../../assets/icons/finger-scan.png"
import EyeCloseIcon from "../../assets/icons/eye-slash.png"
import EyeIcon from "../../assets/icons/eye.png"
import TruckIcon from "../../assets/icons/truck.png"

import { useDispatch, useSelector } from "react-redux";
import { login } from "../../redux/authSlice";
import { AUTH_SCREENS } from "../../constants/authScreens";
import { SCREENS } from "../../constants/screens";


export default function LoginScreen({ navigation }) {
  const dispatch = useDispatch();
  const { loading } = useSelector((state) => state.auth);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [showPass, setShowPass] = useState(false);

  const validateForm = () => {
    let newErrors = {};

    if (!/\S+@\S+\.\S+/.test(email)) newErrors.email = "Invalid email address";
    if (password.length < 6)
      newErrors.password = "Password must be at least 6 characters";

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

const handleSignin = async () => {
  setTouched({ email: true, password: true });

  if (!validateForm()) return;

  try {
    await dispatch(login({ email, password })).unwrap();

    // navigation.reset({
    //   index: 0,
    //   routes: [{ name: SCREENS.DASHBOARD }],
    // });

  } catch (err) {
    Alert.alert("Login Failed", err);
  }
};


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
          <Input
            label="Email"
            placeholder="Enter your Email"
            value={email}
            onChangeText={setEmail}
            iconLeft={EmailIcon}
            error={errors.email}
            touched={touched.email}
            onBlur={() => setTouched({ ...touched, email: true })}
          />

          <Input
            label="Password"
            placeholder="My password"
            secureTextEntry={!showPass}
            value={password}
            onChangeText={setPassword}
            iconLeft={PasswordIcon}
            iconRight={showPass ? EyeIcon : EyeCloseIcon}
            onRightPress={() => setShowPass(!showPass)}
            error={errors.password}
            touched={touched.password}
            onBlur={() => setTouched({ ...touched, password: true })}
          />


          <Button title="Login" onPress={handleSignin} loading={loading} />

          <View style={styles.row}>
            <View style={styles.line} />
            <Text style={styles.centerText}>or</Text>
            <View style={styles.line} />
          </View>


          <Button title="Sign in With Phone" onPress={() => navigation.navigate(AUTH_SCREENS.LOGIN_PHONE)} loading={loading} variant="outline" />
          <Button title="Register Here" onPress={() => navigation.navigate(AUTH_SCREENS.SIGNUP)} loading={loading} />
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
  title: {
    fontSize: 26,
    fontWeight: "400",
    textAlign: "center",
    color: "#fff",
  },

  subtitle: {
    fontSize: 16,
    fontWeight: "400",
    marginBottom: 20,
    textAlign: "center",
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    marginVertical: 20,
  },
  line: {
    flex: 1,
    height: 1,
    backgroundColor: "#ccc",
  },
  centerText: {
    marginHorizontal: 10,
    fontSize: 14,
    color: "#666",
  },
  appIcon: {
    width: 30,
    height: 30,
    tintColor: "#fff",
  }
});
