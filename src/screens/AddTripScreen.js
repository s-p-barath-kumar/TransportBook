import React, { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  TextInput,
  Modal,
} from "react-native";
import { useNavigation } from "@react-navigation/native";
import PartyBillingTabs from "../components/PartyBillingTabs";
import DateTimePicker from "@react-native-community/datetimepicker";
import { addTrip } from "../redux/tripSlice";
import { useDispatch } from "react-redux";
import { SCREENS } from "../constants/screens";
import SelectInput from "../components/SelectInput";
import MaterialCommunityIcons from "react-native-vector-icons/MaterialCommunityIcons";
import Input from "../components/Input";

export default function AddTripScreen() {
  const navigation = useNavigation();
  const dispatch = useDispatch();

  const [party, setParty] = useState("");
  const [truck, setTruck] = useState("");
  const [origin, setOrigin] = useState("");
  const [destination, setDestination] = useState("");
  const [date, setDate] = useState(new Date());
  const [showPicker, setShowPicker] = useState(false);
  const [billingData, setBillingData] = useState({});

  const [detailsModal, setDetailsModal] = useState(false);

  const [tripNo, setTripNo] = useState("");
  const [material, setMaterial] = useState("");
  const [startKm, setStartKm] = useState("");
  const [note, setNote] = useState("");

  // 🔹 Error state
  const [errors, setErrors] = useState({});

  const validateFields = () => {
    let tempErrors = {};
    let valid = true;

    if (!party) {
      tempErrors.party = "Please select Customer Name";
      valid = false;
    }
    if (!tripNo.trim()) {
      tempErrors.tripNo = "Please enter Trip / LR No";
      valid = false;
    }
    if (!origin) {
      tempErrors.origin = "Please select Origin";
      valid = false;
    }
    if (!destination) {
      tempErrors.destination = "Please select Destination";
      valid = false;
    }
    if (!billingData.freightType) {
      tempErrors.billingType = "Please select Party Billing Type";
      valid = false;
    }

    setErrors(tempErrors);
    return valid;
  };

  const handleSaveTrip = () => {
    if (!validateFields()) return;

    const trip = {
      id: Date.now().toString(),

      partyName: party,
      tripNo,
      truck,

      from: origin,
      to: destination,
      date: date.toISOString().split("T")[0],

      status: "Trip Started",
      statusStep: 0,
      pod: "Not Uploaded",

      driver: {
        name: null,
        ledger: [],
        balance: 0,
      },
      lrNo: tripNo,
      distance: startKm ? `${startKm} KM` : "",
      material,

      freightAmount: billingData.freightAmount || 0,
      advances: [],
      charges: [],
      payments: [],
    };

    dispatch(addTrip(trip));
    navigation.goBack();
  };

  const handleFocus = (field) => {
    setErrors({ ...errors, [field]: null }); // clear error on focus
  };

  return (
    <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
      <View>

        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <MaterialCommunityIcons name="arrow-left" size={24} color="#111827" />
          </TouchableOpacity>
          <Text style={styles.title}>Add Trips</Text>
          <View style={{ width: 24 }} />
        </View>

        <View style={styles.card}>
          <SelectInput
            label="Party / Customer Name"
            value={party}
            onPress={() =>
              navigation.navigate(SCREENS.SELECT_PARTY, {
                onSelect: (val) => {
                  setParty(val);
                  handleFocus("party");
                },
              })
            }
          />
          {errors.party && <Text style={styles.errorText}>{errors.party}</Text>}

          <SelectInput
            label="Truck No."
            value={truck}
            onPress={() =>
              navigation.navigate(SCREENS.SELECT_TRUCK, {
                onSelect: setTruck,
              })
            }
          />

          <View style={styles.row}>
            <SelectInput
              label="Origin"
              value={origin}
              onPress={() =>
                navigation.navigate(SCREENS.SELECT_LOCATION, {
                  title: "Origin",
                  onSelect: (val) => {
                    setOrigin(val);
                    handleFocus("origin");
                  },
                })
              }
              style={{ flex: 1 }}
            />
            <SelectInput
              label="Destination"
              value={destination}
              onPress={() =>
                navigation.navigate(SCREENS.SELECT_LOCATION, {
                  title: "Destination",
                  onSelect: (val) => {
                    setDestination(val);
                    handleFocus("destination");
                  },
                })
              }
              style={{ flex: 1 }}
            />
          </View>
          {errors.origin && <Text style={styles.errorText}>{errors.origin}</Text>}
          {errors.destination && <Text style={styles.errorText}>{errors.destination}</Text>}

          <View style={{ marginTop: 16 }}>
            <Text style={{ marginBottom: 8 }}>Party Billing Type</Text>
            <PartyBillingTabs
              onChange={(data) => {
                setBillingData(data);
                handleFocus("billingType");
              }}
            />
            {errors.billingType && <Text style={styles.errorText}>{errors.billingType}</Text>}
          </View>

          <SelectInput
            label="Trip Start Date"
            value={date.toDateString()}
            onPress={() => setShowPicker(true)}
          />
          {showPicker && (
            <DateTimePicker
              value={date}
              mode="date"
              display="default"
              onChange={(event, selectedDate) => {
                setShowPicker(false);
                if (selectedDate) {
                  setDate(selectedDate);
                }
              }}
            />
          )}

          <TouchableOpacity
            style={styles.addMoreBtn}
            onPress={() => setDetailsModal(true)}
          >
            <Text style={styles.addMoreText}>+ Add More Details</Text>
          </TouchableOpacity>

        </View>
      </View>
      <TouchableOpacity style={styles.saveBtn} onPress={() => handleSaveTrip()}>
        <Text style={styles.saveText}>Save Trip</Text>
      </TouchableOpacity>
      <Modal visible={detailsModal} animationType="slide" transparent>
        <View style={styles.modalOverlay}>
          <View style={styles.modal}>
            <Text style={styles.modalTitle}>Trip Details</Text>

            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Trip Details</Text>
              <TouchableOpacity onPress={() => setDetailsModal(false)}>
                <Text style={{ fontSize: 20 }}>✕</Text>
              </TouchableOpacity>
            </View>

            {/* Trip / LR No */}
            <TextInput
              placeholder="Trip / LR No"
              value={tripNo}
              onChangeText={setTripNo}
              onFocus={() => handleFocus("tripNo")}
              style={styles.input}
            />
            {errors.tripNo && <Text style={styles.errorText}>{errors.tripNo}</Text>}

            {/* Material */}
            <TextInput
              placeholder="Material"
              value={material}
              onChangeText={setMaterial}
              style={styles.input}
            />

            {/* Start KM with ₹ icon */}
            <Input
              value={startKm}
              onChangeText={setStartKm}
              placeholder="Start KM"
              keyboardType="numeric"
            />

            {/* Note */}
            <TextInput
              placeholder="Note"
              value={note}
              onChangeText={setNote}
              style={[styles.input, { height: 80 }]}
              multiline
            />

            <TouchableOpacity
              style={styles.saveBtn}
              onPress={() => setDetailsModal(false)}
            >
              <Text style={styles.saveText}>Save</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flexGrow: 1, justifyContent: 'space-between' },
  header: {
    flexDirection: "row",
    gap: 20,
    padding: 16,
    backgroundColor: "#fff",
  },
  back: { fontSize: 22 },
  title: { fontSize: 18, fontWeight: "600" },
  card: {
    backgroundColor: '#fff',
    margin: 6,
    borderRadius: 14,
    padding: 16,
  },
  modalHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    padding: 16,
    borderBottomWidth: 1,
    borderColor: "#e5e7eb",
  },
  input: {
    borderWidth: 1,
    borderColor: "#E5E7EB",
    borderRadius: 10,
    padding: 18,
    marginBottom: 12,
  },
  row: { flexDirection: "row", gap: 10 },
  addMoreBtn: {
    marginTop: 16,
    padding: 14,
    borderWidth: 1,
    borderColor: "#10B981",
    borderRadius: 10,
    alignItems: "center",
    width: '50%',
  },
  addMoreText: {
    color: "#10B981",
    fontWeight: "600",
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.4)",
    justifyContent: "flex-end",
  },
  modal: {
    backgroundColor: "#fff",
    padding: 16,
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
  },
  modalTitle: {
    fontSize: 16,
    fontWeight: "700",
    marginBottom: 12,
  },
  saveBtn: {
    backgroundColor: "#10B981",
    padding: 14,
    borderRadius: 10,
    margin: 20,
  },
  saveText: {
    textAlign: "center",
    color: "#fff",
    fontWeight: "600",
  },
  errorText: {
    color: "red",
    fontSize: 12,
    marginBottom: 8,
  },
});
