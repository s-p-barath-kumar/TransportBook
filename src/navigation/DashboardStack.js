// navigation/DashboardStack.js
import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { SCREENS } from "../constants/screens";

// Dashboard & Trip screens
import DashboardScreen from "../screens/DashboardScreen";
import MyTripsScreen from "../screens/MyTripsScreen";
import TripDetailsScreen from "../screens/TripDetails/TripDetailsScreen";

// TripDetails selection screens
import SelectChargeTypeScreen from "../screens/TripDetails/SelectChargeTypeScreen";
import SelectExpenseTypeScreen from "../screens/TripDetails/SelectExpenseTypeScreen";
import SelectDriverScreen from "../screens/TripDetails/SelectDriverScreen";
import SelectReasonScreen from "../screens/TripDetails/SelectReasonScreen";

// AddTrip flow screens
import AddTripScreen from "../screens/AddTripScreen";
import SelectPartyScreen from "../screens/SelectPartyScreen";
import SelectTruckScreen from "../screens/SelectTruckScreen";
import SelectLocationScreen from "../screens/SelectLocationScreen";
import SelectDateScreen from "../screens/SelectDateScreen";

const Stack = createNativeStackNavigator();

const screenOptions = {
  headerShown: false,
};

export default function DashboardStack() {
  return (
    <Stack.Navigator screenOptions={screenOptions} initialRouteName={SCREENS.DASHBOARD}>
      {/* Dashboard & My Trips */}
      <Stack.Screen name={SCREENS.DASHBOARD} component={DashboardScreen} />
      <Stack.Screen name={SCREENS.MY_TRIPS} component={MyTripsScreen} />

      {/* Trip Details */}
      <Stack.Screen name={SCREENS.TRIP_DETAILS} component={TripDetailsScreen} />
      <Stack.Screen name={SCREENS.SELECT_CHARGE} component={SelectChargeTypeScreen} />
      <Stack.Screen name={SCREENS.SELECT_EXPENSE} component={SelectExpenseTypeScreen} />
      <Stack.Screen name={SCREENS.SELECT_REASON} component={SelectReasonScreen} />
      <Stack.Screen name={SCREENS.SELECT_DRIVER} component={SelectDriverScreen} />

      {/* Add Trip Flow */}
      <Stack.Screen name={SCREENS.ADD_TRIP} component={AddTripScreen} />
      <Stack.Screen name={SCREENS.SELECT_PARTY} component={SelectPartyScreen} />
      <Stack.Screen name={SCREENS.SELECT_TRUCK} component={SelectTruckScreen} />
      <Stack.Screen name={SCREENS.SELECT_LOCATION} component={SelectLocationScreen} />
      <Stack.Screen name={SCREENS.SELECT_DATE} component={SelectDateScreen} />
    </Stack.Navigator>
  );
}
