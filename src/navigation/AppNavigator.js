import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { useSelector } from "react-redux";
import AuthNavigator from "./AuthNavigator";
import DashboardStack from "./DashboardStack";
import { StatusBar, StyleSheet, View } from "react-native";

export default function AppNavigator() {
  const userToken = useSelector((state) => state.auth.userToken);
  
  return (
    <NavigationContainer>
      <View style={styles.statusBarBackground} />
       <StatusBar
        barStyle="dark-content"
        backgroundColor={'#00885a'}
        />
      {userToken ? <DashboardStack /> : <AuthNavigator />}
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  statusBarBackground: {
    height: StatusBar.currentHeight - 10,
    backgroundColor: '#00885a',
  },
});
