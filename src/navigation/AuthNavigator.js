import { createNativeStackNavigator } from "@react-navigation/native-stack";
import LoginScreen from "../screens/AuthScreens/LoginScreen";
import SignupScreen from "../screens/AuthScreens/SignupScreen";
import GetStartedScreen from "../screens/AuthScreens/GetStartedScreen";
import LoginWithPhoneNo from "../screens/AuthScreens/LoginWithPhoneNo";
import { AUTH_SCREENS } from "../constants/authScreens";

const Stack = createNativeStackNavigator();

export default function AuthNavigator() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false } }>
      <Stack.Screen name={AUTH_SCREENS.GET_STARTED} component={GetStartedScreen} />
      <Stack.Screen name={AUTH_SCREENS.LOGIN} component={LoginScreen} />
      <Stack.Screen name={AUTH_SCREENS.SIGNUP} component={SignupScreen} />
      <Stack.Screen name={AUTH_SCREENS.LOGIN_PHONE} component={LoginWithPhoneNo} />
    </Stack.Navigator>
  );
}
