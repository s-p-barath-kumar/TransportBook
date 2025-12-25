import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import AsyncStorage from "@react-native-async-storage/async-storage";

/* Load trips */
export const loadTrips = createAsyncThunk("trip/loadTrips", async () => {
  const data = await AsyncStorage.getItem("trips");
  return data ? JSON.parse(data) : [];
});

/* Add trip */
export const addTrip = createAsyncThunk(
  "trip/addTrip",
  async (trip, { getState }) => {
    const { trips } = getState().trip;
    const updatedTrips = [...trips, trip];
    await AsyncStorage.setItem("trips", JSON.stringify(updatedTrips));
    return trip;
  }
);

/* Update trip */
export const updateTrip = createAsyncThunk(
  "trip/updateTrip",
  async (updatedTrip, { getState }) => {
    const { trips } = getState().trip;
    const updatedTrips = trips.map((t) =>
      t.id === updatedTrip.id ? updatedTrip : t
    );
    await AsyncStorage.setItem("trips", JSON.stringify(updatedTrips));
    return updatedTrip;
  }
);

/* Remove trip */
export const removeTrip = createAsyncThunk(
  "trip/removeTrip",
  async (tripId, { getState }) => {
    const { trips } = getState().trip;
    const updatedTrips = trips.filter((t) => t.id !== tripId);
    await AsyncStorage.setItem("trips", JSON.stringify(updatedTrips));
    return tripId;
  }
);

export const addAdvance = createAsyncThunk(
  "trip/addAdvance",
  async ({ tripId, entry }, { getState }) => {
    const { trips } = getState().trip;

    const updatedTrips = trips.map((trip) =>
      trip.id === tripId
    ? { ...trip, advances: [...(trip.advances || []), entry] }
    : trip
  );
    await AsyncStorage.setItem("trips", JSON.stringify(updatedTrips));
    return { tripId, entry };
  }
);

export const addPayment = createAsyncThunk(
  "trip/addPayment",
  async ({ tripId, entry }, { getState }) => {
    const { trips } = getState().trip;
    const updatedTrips = trips.map((trip) =>
      trip.id === tripId
        ? { ...trip, payments: [...(trip.payments || []), entry] }
        : trip
    );
    await AsyncStorage.setItem("trips", JSON.stringify(updatedTrips));
    return { tripId, entry };
  }
);


/* Add charge / deduction */
export const addCharge = createAsyncThunk(
  "trip/addCharge",
  async ({ tripId, entry }, { getState }) => {
    const { trips } = getState().trip;

    const updatedTrips = trips.map((trip) =>
      trip.id === tripId
        ? { ...trip, charges: [...(trip.charges || []), entry] }
        : trip
    );

    await AsyncStorage.setItem("trips", JSON.stringify(updatedTrips));
    return { tripId, entry };
  }
);
export const assignDriver = createAsyncThunk(
  "trip/assignDriver",
  async ({ tripId, driver }, { getState }) => {
    const { trips } = getState().trip;
    
    const updatedTrips = trips.map((trip) =>
      trip.id === tripId
        ? {
            ...trip,
            driver: {
              ...driver,
              ledger: driver.ledger || [],
              balance: driver.balance || 0,
            },
          }
        : trip
    );

    await AsyncStorage.setItem("trips", JSON.stringify(updatedTrips));
    return { tripId, driver };
  }
);

export const addDriverGot = createAsyncThunk(
  "trip/addDriverGot",
  async ({ tripId, entry }, { getState }) => {
    const { trips } = getState().trip;

    const updatedTrips = trips.map((trip) =>
      trip.id === tripId
        ? {
            ...trip,
            driver: {
              ...trip.driver,
              ledger: [
                ...(trip.driver?.ledger || []),
                { ...entry, type: "got" },
              ],
              balance: (trip.driver?.balance || 0) + entry.amount,
            },
          }
        : trip
    );

    await AsyncStorage.setItem("trips", JSON.stringify(updatedTrips));
    return { tripId, entry };
  }
);

export const addDriverGave = createAsyncThunk(
  "trip/addDriverGave",
  async ({ tripId, entry }, { getState }) => {
    const { trips } = getState().trip;

    const updatedTrips = trips.map((trip) =>
      trip.id === tripId
        ? {
            ...trip,
            driver: {
              ...trip.driver,
              ledger: [
                ...(trip.driver?.ledger || []),
                { ...entry, type: "gave" },
              ],
              balance: (trip.driver?.balance || 0) - entry.amount,
            },
          }
        : trip
    );

    await AsyncStorage.setItem("trips", JSON.stringify(updatedTrips));
    return { tripId, entry };
  }
);

export const updateTripStatus = createAsyncThunk(
  "trip/updateTripStatus",
  async ({ tripId, data }, { getState }) => {
    const { trips } = getState().trip;

    const updatedTrips = trips.map((t) =>
      t.id === tripId ? { ...t, ...data } : t
    );

    await AsyncStorage.setItem("trips", JSON.stringify(updatedTrips));
    return { tripId, data };
  }
);




const tripSlice = createSlice({
  name: "trip",
  initialState: {
    trips: [],
    loading: false,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(loadTrips.pending, (state) => {
        state.loading = true;
      })

      .addCase(loadTrips.fulfilled, (state, action) => {
        state.trips = action.payload.map((t) => ({
          ...t,
          advances: t.advances || [],
          charges: t.charges || [],
          payments: t.payments || [],
        }));
        state.loading = false;
      })

      .addCase(addTrip.fulfilled, (state, action) => {
        state.trips.push(action.payload);
      })

      .addCase(updateTrip.fulfilled, (state, action) => {
        const index = state.trips.findIndex(
          (t) => t.id === action.payload.id
        );
        if (index !== -1) {
          state.trips[index] = action.payload;
        }
      })

      .addCase(removeTrip.fulfilled, (state, action) => {
        state.trips = state.trips.filter(
          (trip) => trip.id !== action.payload
        );
      })

      .addCase(addCharge.fulfilled, (state, action) => {
        const trip = state.trips.find(
          (t) => t.id === action.payload.tripId
        );
        if (trip) {
          trip.charges.push(action.payload.entry);
        }
      })
         .addCase(assignDriver.fulfilled, (state, action) => {
      const { tripId, driver } = action.payload;
      const trip = state.trips.find((t) => t.id === tripId);
      if (trip) trip.driver = { ...driver, ledger: driver.ledger || [], balance: driver.balance || 0 };
    })
    .addCase(addDriverGot.fulfilled, (state, action) => {
      const { tripId, entry } = action.payload;
      const trip = state.trips.find((t) => t.id === tripId);
      if (trip && trip.driver) {
        trip.driver.ledger.push({ ...entry, type: "got", date: new Date().toLocaleDateString() });
        trip.driver.balance += entry.amount;
      }
    })
    .addCase(addDriverGave.fulfilled, (state, action) => {
      const { tripId, entry } = action.payload;
      const trip = state.trips.find((t) => t.id === tripId);
      if (trip && trip.driver) {
        trip.driver.ledger.push({ ...entry, type: "gave", date: new Date().toLocaleDateString() });
        trip.driver.balance -= entry.amount;
      }
    })
    .addCase(updateTripStatus.fulfilled, (state, action) => {
      const { tripId, data } = action.payload;
      const trip = state.trips.find((t) => t.id === tripId);
      if (trip) Object.assign(trip, data);
    })
          .addCase(addAdvance.pending, (state) => {
        state.loading = true;
      })
      .addCase(addAdvance.fulfilled, (state, action) => {
        const { tripId, entry } = action.payload;

        // 🔥 UPDATE REDUX STATE IMMEDIATELY
        state.trips = state.trips.map((trip) =>
          trip.id === tripId
            ? {
                ...trip,
                advances: [...(trip.advances || []), entry],
              }
            : trip
        );

        state.loading = false;
      })
      .addCase(addAdvance.rejected, (state) => {
        state.loading = false;
      })
      

  },
});

export default tripSlice.reducer;
