import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  Modal,
  Image,
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from "react-native";
import { useDispatch, useSelector } from "react-redux";
import Input from "../../components/Input";
import Button from "../../components/Button";
import PhoneIcon from "../../assets/icons/phone.png";
import EmailOtpIcon from "../../assets/emailOtp.png";
import { OtpInput } from "react-native-otp-entry";
import { checkPhoneExists, loginWithPhone } from "../../redux/authSlice";
import TruckIcon from "../../assets/icons/truck.png"
import { AUTH_SCREENS } from "../../constants/authScreens";
import { SCREENS } from "../../constants/screens";


export default function LoginWithPhoneNo({ navigation }) {
  const dispatch = useDispatch();
  const { loading } = useSelector((state) => state.auth);

  const [phoneNO, setPhoneNO] = useState("");
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [otpModalVisible, setOtpModalVisible] = useState(false);
  const [otp, setOtp] = useState("");

  // ---------------- VALIDATION ----------------
  const validateForm = () => {
    let newErrors = {};
    if (!/^[0-9]{10}$/.test(phoneNO)) {
      newErrors.phone = "Phone must be 10 digits";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // ---------------- LOGIN (STEP 1) ----------------
  const handleLogin = () => {
    setTouched({ phone: true });
    if (!validateForm()) return;

    dispatch(checkPhoneExists(phoneNO)).then((res) => {
      if (res.error) {
        Alert.alert("Error", res.payload);
      } else {
        setOtpModalVisible(true);
      }
    });
  };

  // ---------------- VERIFY OTP (STEP 2) ----------------
  const handleVerify = () => {

    // MOCK OTP = 123456
    if (otp.length !== 6) {
      return Alert.alert("Invalid OTP", "Enter all 6 digits");
    }

    // MOCK OTP
    if (otp !== "123456") {
      return Alert.alert("Invalid OTP", "Please enter correct OTP");
    }

    dispatch(loginWithPhone(phoneNO)).then((res) => {
      if (res.error) {
        Alert.alert("Login failed", res.payload);
        setOtpModalVisible(false);
      } else {
        setOtpModalVisible(false);
      }
    });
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
            label="Phone Number"
            placeholder="Enter your Phone number"
            value={phoneNO}
            onChangeText={setPhoneNO}
            keyboardType="number-pad"
            maxLength={10}
            iconLeft={PhoneIcon}
            error={errors.phone}
            touched={touched.phone}
            onBlur={() => setTouched({ ...touched, phone: true })}
          />

          <Button title="Send OTP" onPress={handleLogin} loading={loading} />

          <View style={styles.row}>
            <View style={styles.line} />
            <Text style={styles.centerText}>or</Text>
            <View style={styles.line} />
          </View>

          <Button
            title="Sign in With Email"
            onPress={() => navigation.navigate(AUTH_SCREENS.LOGIN)}
            variant="outline"
          />

          <Button
            title="Register Here"
            onPress={() => navigation.navigate(AUTH_SCREENS.SIGNUP)}
          />
        </View>
        {/* ---------------- OTP MODAL ---------------- */}
        <Modal visible={otpModalVisible} transparent animationType="slide">
          <View style={styles.modalContainer}>
            <View style={styles.modalBoxBottom}>
              <Image source={EmailOtpIcon} style={styles.modalTopImage} />

              <Text style={styles.modalTitle}>Phone Verification</Text>
              <Text style={styles.subtitle}>
                Enter the OTP sent to {phoneNO}
              </Text>
              <Text style={styles.subtitle}>
                Your OTP is 123456
              </Text>
              <OtpInput
                numberOfDigits={6}
                onTextChange={setOtp}
                autoFocus
                theme={{
                  containerStyle: styles.otpContainer,
                  pinCodeContainerStyle: styles.otpInput,
                }}
              />

              <Button title="Submit" onPress={handleVerify} />
              <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>

                <Button
                  title="Register Here"
                  onPress={() => navigation.navigate(AUTH_SCREENS.SIGNUP)}
                  style={{ width: '45%' }}
                />
                <Button
                  title="Sign in With Email"
                  onPress={() => navigation.navigate(AUTH_SCREENS.LOGIN)}
                  style={{ width: '55%' }}
                  variant="outline"
                />
              </View>
            </View>
          </View>
        </Modal>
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
  modalContainer: {
    flex: 1,
    justifyContent: "flex-end",
    backgroundColor: "rgba(0, 0, 0, 0.82)",
  },
      modalHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    padding: 16,
    borderBottomWidth: 1,
    borderColor: "#e5e7eb",
  },
  appIcon: {
    width: 30,
    height: 30,
    tintColor: "#fff",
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
  modalBoxBottom: {
    width: "100%",
    padding: 20,
    backgroundColor: "#fff",
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    alignItems: "center",
    paddingTop: 40, // space for top image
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
});
