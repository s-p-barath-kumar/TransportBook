import React, { useEffect } from "react";
import { Provider, useDispatch, useSelector } from "react-redux";
import { store } from "./src/redux/store";
import { loadCurrentUser, loadToken } from "./src/redux/authSlice";
import AppNavigator from "./src/navigation/AppNavigator";
import { loadTrips } from "./src/redux/tripSlice";

function Root() {
  const dispatch = useDispatch();
  const userToken = useSelector((state) => state.auth.userToken);

  useEffect(() => {
    dispatch(loadToken());
    dispatch(loadCurrentUser());
  }, [dispatch]);

  useEffect(() => {
    if (userToken) {
      dispatch(loadTrips());
    }
  }, [userToken, dispatch]);

  return <AppNavigator />;
}

export default function App() {
  return (
    <Provider store={store}>
      <Root />
    </Provider>
  );
}
