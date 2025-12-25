import React, { useState } from "react";
import {
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  KeyboardAvoidingView,
  Image,
  Platform,
  View,
} from "react-native";

import Input from "../../components/Input";
import Button from "../../components/Button";
import AppIcon from "../../assets/icons/truck.png";
import UserIcon from "../../assets/icons/user.png"
import EyeCloseIcon from "../../assets/icons/eye-slash.png"
import EyeIcon from "../../assets/icons/eye.png"
import PhoneIcon from "../../assets/icons/phone.png"
import EmailIcon from "../../assets/icons/email.png"
import PasswordIcon from "../../assets/icons/finger-scan.png"
import { useDispatch, useSelector } from "react-redux";
import { register } from "../../redux/authSlice";
import { AUTH_SCREENS } from "../../constants/authScreens";


export default function SignupScreen({ navigation }) {
  const dispatch = useDispatch();
  const { loading } = useSelector((state) => state.auth);

  const [bussnessType, setBusinessType] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [showPass, setShowPass] = useState(false);
  const [showConfirmPass, setShowConfirmPass] = useState(false);


  // --------------------- VALIDATION ---------------------
  const validateForm = () => {
    let newErrors = {};
    if (!bussnessType) newErrors.bussnessType = "Business Type is required";
    if (!name) newErrors.name = "Name is required";
    if (!/\S+@\S+\.\S+/.test(email)) newErrors.email = "Invalid email address";
    if (!/^[0-9]{10}$/.test(phone)) newErrors.phone = "Phone must be 10 digits";
    if (password.length < 6)
      newErrors.password = "Password must be at least 6 characters";
    if (password !== confirmPassword)
      newErrors.confirmPassword = "Passwords do not match";

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleReset = () => {
    setBusinessType("");
    setName("");
    setEmail("");
    setPhone("");
    setPassword("");
    setConfirmPassword("");
    setErrors({});
    setTouched({});
  };

  const handleSignup = async () => {
    setTouched({
      bussnessType: true,
      name: true,
      email: true,
      phone: true,
      password: true,
      confirmPassword: true,
    });

    if (!validateForm()) return;

    dispatch(
      register({
        bussnessType,
        name,
        email,
        phone,
        password,
      })
    ).then((res) => {
      if (!res.error) {
        navigation.navigate(AUTH_SCREENS.LOGIN);
      }
    });

  };


  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
        <Image source={AppIcon} style={styles.image} resizeMode="contain" />

        <Input
          label="Business Type"
          placeholder="Business Type"
          value={bussnessType}
          onChangeText={setBusinessType}
          // iconLeft={UserIcon}
          error={errors.bussnessType}
          touched={touched.bussnessType}
          onBlur={() => setTouched({ ...touched, bussnessType: true })}
        />

        <Input
          label="Name"
          placeholder="Enter your Name"
          value={name}
          onChangeText={setName}
          iconLeft={UserIcon}
          error={errors.name}
          touched={touched.name}
          onBlur={() => setTouched({ ...touched, name: true })}
        />
        <Input
          label="Phone Number"
          placeholder="Enter your Phone number"
          value={phone}
          onChangeText={setPhone}
          keyboardType="number-pad"
          maxLength={10}
          iconLeft={PhoneIcon}
          error={errors.phone}
          touched={touched.phone}
          onBlur={() => setTouched({ ...touched, phone: true })}
        />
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

        <Input
          label="Confirm Password"
          placeholder="Confirm Password"
          secureTextEntry={!showConfirmPass}
          value={confirmPassword}
          onChangeText={setConfirmPassword}
          iconLeft={PasswordIcon}
          iconRight={showConfirmPass ? EyeIcon : EyeCloseIcon}
          onRightPress={() => setShowConfirmPass(!showConfirmPass)}
          error={errors.confirmPassword}
          touched={touched.confirmPassword}
          onBlur={() => setTouched({ ...touched, confirmPassword: true })}
        />

        <View style={{ flex: 1, flexDirection: 'row', justifyContent: 'space-between' }}>

          <Button title="Reset" onPress={handleReset} loading={loading} variant='outline' style={{ width: '50%' }} />
          <Button title="Register" onPress={handleSignup} loading={loading} style={{ width: '50%' }} />
        </View>


        <TouchableOpacity onPress={() => navigation.navigate(AUTH_SCREENS.LOGIN)}>
          <Text>Already have an account?<Text style={styles.link}> Sign In</Text></Text>
        </TouchableOpacity>


      </ScrollView>

    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    flexGrow: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#F8F8F8",
  },

  title: {
    fontSize: 26,
    fontWeight: "400",
    textAlign: "center",
  },

  subtitle: {
    fontSize: 16,
    fontWeight: "400",
    marginBottom: 20,
    textAlign: "center",
  },

  button: {
    background: "#5E5DF0",
    borderRadius: "999px",
    color: "#FFFFFF",
    cursor: 'pointer',
    padding: 8,
    border: 0
  },

  resendIT: {
    fontSize: 14,
    fontWeight: "400",
    marginBottom: 20,
    textAlign: "center",
  },
  link: {
    marginTop: 15,
    color: "#0c8c59",
    textAlign: "center",
    fontSize: 15,
  },

  image: {
    width: 60,
    height: 60,
    borderRadius: 18,
    margin: 10,
  },
  modalContainer: {
    flex: 1,
    justifyContent: "flex-end",
    backgroundColor: "rgba(0, 0, 0, 0.82)",
  },

  modalTopImage: {
    width: 70,
    height: 70,
    position: "absolute",
    top: -30, // make it float above modal
    alignSelf: "center",
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 20,
  },
  otpContainer: {
    marginBottom: 20,
  },
  otpInput: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 5,
    width: 40,
    height: 50,
    textAlign: "center",
    fontSize: 18,
    marginHorizontal: 5,
  },
  footerContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 16,
    marginTop: 20,
  },

});
