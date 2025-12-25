import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import AsyncStorage from "@react-native-async-storage/async-storage";

// Load token on app start
export const loadToken = createAsyncThunk("auth/loadToken", async () => {
  return await AsyncStorage.getItem("token");
});

// LOGIN
export const login = createAsyncThunk(
  "auth/login",
  async ({ email, password }, { rejectWithValue }) => {
    const users = JSON.parse(await AsyncStorage.getItem("users")) || [];

    const user = users.find(
      (u) => u.email === email && u.password === password
    );

    if (!user) {
      return rejectWithValue("Invalid email or password");
    }

    const token = Date.now().toString();
    await AsyncStorage.setItem("token", token);
    await AsyncStorage.setItem("currentUser", JSON.stringify(user));

    return token;
  }
);

// REGISTER (NO OTP / NO API)
export const register = createAsyncThunk(
  "auth/register",
  async (userData, { rejectWithValue }) => {
    const users = JSON.parse(await AsyncStorage.getItem("users")) || [];

    const exists = users.find((u) => u.email === userData.email);
    if (exists) {
      return rejectWithValue("User already exists");
    }
    users.push({ id: Date.now(), ...userData });
    await AsyncStorage.setItem("users", JSON.stringify(users));

    return true;
  }
);

// LOGIN WITH PHONE
export const loginWithPhone = createAsyncThunk(
  "auth/loginWithPhone",
  async (phone, { rejectWithValue }) => {
    const users = JSON.parse(await AsyncStorage.getItem("users")) || [];

    const user = users.find((u) => u.phone === phone);
    if (!user) {
      return rejectWithValue("Phone number not registered");
    }

    const token = Date.now().toString();
    await AsyncStorage.setItem("token", token);
    await AsyncStorage.setItem("currentUser", JSON.stringify(user));

    return token;
  }
);

// CHECK PHONE EXISTS
export const checkPhoneExists = createAsyncThunk(
  "auth/checkPhoneExists",
  async (phone, { rejectWithValue }) => {
    const users = JSON.parse(await AsyncStorage.getItem("users")) || [];
    const user = users.find((u) => u.phone === phone);
    if (!user) {
      return rejectWithValue("Phone number not registered");
    }

    return true;
  }
);
export const loadCurrentUser = createAsyncThunk(
  "auth/loadCurrentUser",
  async () => {
    const user = await AsyncStorage.getItem("currentUser");
    return user ? JSON.parse(user) : null;
  }
);


// LOGOUT
export const logout = createAsyncThunk("auth/logout", async () => {
  await AsyncStorage.removeItem("token");
  await AsyncStorage.removeItem("currentUser");
});

const authSlice = createSlice({
  name: "auth",
  initialState: {
    userToken: null,
    loading: false,
    currentUser: null,
    error: null,
  },
  extraReducers: (builder) => {
    builder
      .addCase(loadToken.fulfilled, (state, action) => {
        state.userToken = action.payload;
      })

      .addCase(login.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(login.fulfilled, (state, action) => {
        state.userToken = action.payload;
        state.loading = false;
      })
      .addCase(login.rejected, (state, action) => {
        state.error = action.payload;
        state.loading = false;
      })

      .addCase(register.pending, (state) => {
        state.loading = true;
      })
      .addCase(register.fulfilled, (state) => {
        state.loading = false;
      })
      .addCase(register.rejected, (state, action) => {
        state.error = action.payload;
        state.loading = false;
      })

      .addCase(loginWithPhone.pending, (state) => {
        state.loading = true;
      })
      .addCase(loginWithPhone.fulfilled, (state, action) => {
        state.userToken = action.payload;
        state.loading = false;
      })
      .addCase(loginWithPhone.rejected, (state, action) => {
        state.error = action.payload;
        state.loading = false;
      })

      .addCase(checkPhoneExists.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(checkPhoneExists.fulfilled, (state) => {
        state.loading = false;
      })
      .addCase(checkPhoneExists.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(loadCurrentUser.fulfilled, (state, action) => {
        state.currentUser = action.payload;
      })

      .addCase(logout.fulfilled, (state) => {
        state.userToken = null;
      });
  },
});

export default authSlice.reducer;
