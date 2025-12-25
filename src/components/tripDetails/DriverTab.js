import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Modal,
  TextInput,
} from "react-native";
import { useDispatch, useSelector } from "react-redux";
import { addDriverGot, addDriverGave } from "../../redux/tripSlice";
import DriverBalanceModal from "./DriverBalanceModal";
import { useNavigation, useRoute } from "@react-navigation/native";
import DateTimePicker from "@react-native-community/datetimepicker";
import { SCREENS } from "../../constants/screens";
import SelectInput from "../SelectInput";


export default function DriverTab() {
  const route = useRoute();
  const trips = route.params;
  const tripId = trips?.trip?.id;

  const [modalVisible, setModalVisible] = useState(false);
  const [type, setType] = useState("got");
  const [settleModalVisible, setSettleModalVisible] = useState(false);
  const [note, setNote] = useState("");
  const [date, setDate] = useState(new Date());
  const [showPicker, setShowPicker] = useState(false);


  const navigation = useNavigation();
  const dispatch = useDispatch();


  const trip = useSelector((state) =>
    state.trip.trips.find((t) => t.id === tripId)
  );

  const driver = trip?.driver;
  const isDriverAssigned = !!driver?.name;

  const handleSettle = () => {
    if (!driver || driver.balance <= 0) return;

    dispatch(
      addDriverGave({
        tripId,
        entry: {
          amount: driver.balance,
          reason: "Settlement",
          note: note || "Amount settled",
          date: date.toISOString().split("T")[0],
        },
      })
    );

    setSettleModalVisible(false);
    setNote("");
  };


  return (
    <View style={styles.container}>


      {/* If driver is null → show assign button */}
      {!isDriverAssigned && (
        <TouchableOpacity
          style={styles.assignBtn}
          onPress={() => navigation.navigate(SCREENS.SELECT_DRIVER, { tripId: trip.id })}
        >
          <Text style={styles.assignText}>Assign Driver</Text>
        </TouchableOpacity>
      )}

      {/* If driver exists → show balance & ledger */}
      {isDriverAssigned && (
        <>{/* DRIVER CARD */}
          <View style={styles.driverCard}>
            <View style={styles.driverRow}>
              <View style={styles.driverLeft}>
                <View style={styles.driverIcon}>
                  <Text style={styles.iconText}>🚗</Text>
                </View>
                <Text style={styles.driverName}>
                  {driver?.name || "No Driver Assigned"}
                </Text>
              </View>

              <View style={styles.statusRow}>
                <View style={styles.statusDot} />
                <Text style={styles.statusText}>
                  {driver ? "On Trip" : "Assign Driver"}
                </Text>
              </View>
            </View>
          </View>
          {/* BALANCE */}
          <View style={styles.balanceRow}>
            <Text style={styles.balanceLabel}>Collect from driver : <Text style={styles.balanceValue}>₹{driver.balance || 0}</Text></Text>

            {driver?.balance > 0 && (
              <TouchableOpacity
                style={styles.settleBtn}
                onPress={() => setSettleModalVisible(true)}
              >
                <Text style={styles.settleText}>Settle Amount</Text>
              </TouchableOpacity>
            )}
          </View>

          {/* VIEW REPORT */}
          <TouchableOpacity style={styles.reportBtn}>
            <Text style={styles.reportIcon}>📄</Text>
            <Text style={styles.reportText}>View Report</Text>
          </TouchableOpacity>

          {/* TABLE HEADER */}
          <View style={styles.tableHeader}>
            <Text style={styles.headerText}>REASON</Text>
            <Text style={styles.headerText}>DRIVER GAVE</Text>
            <Text style={styles.headerText}>DRIVER GOT</Text>
          </View>

          {/* LEDGER ROWS */}
          {driver.ledger.length > 0 ? (
            [...driver.ledger].reverse().map((item, index) => (
              <View key={index} style={styles.tableRow}>
                <View>
                  <Text style={styles.reason}>{item.reason}</Text>
                  <Text style={styles.date}>{item.date}</Text>
                </View>

                <Text style={styles.negative}>
                  {item.type === "gave" ? `- ₹${item.amount}` : ""}
                </Text>

                <View style={styles.positiveWrap}>
                  <Text style={styles.positive}>
                    {item.type === "got" ? `₹${item.amount}` : ""}
                  </Text>
                </View>
              </View>
            ))
          ) : (
            <Text style={{ textAlign: "center", color: "#94A3B8", marginTop: 20 }}>
              No driver transactions
            </Text>
          )}

          {/* BOTTOM FIXED BUTTONS */}
          {driver && (
            <View style={styles.bottomFooter}>
              <TouchableOpacity
                style={styles.gaveBtn}
                onPress={() => {
                  setType("gave");
                  setModalVisible(true);
                }}
              >
                <Text style={styles.footerText}>− Driver Gave</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.gotBtn}
                onPress={() => {
                  setType("got");
                  setModalVisible(true);
                }}
              >
                <Text style={styles.footerText}>+ Driver Got</Text>
              </TouchableOpacity>
            </View>
          )}


          {/* MODAL */}
          <DriverBalanceModal
            visible={modalVisible}
            type={type}
            navigation={navigation}
            onClose={() => setModalVisible(false)}
            onSubmit={(data) => {
              if (type === "got") {
                dispatch(addDriverGot({ tripId, entry: data }));
              } else {
                dispatch(addDriverGave({ tripId, entry: data }));
              }
              setModalVisible(false);
            }}
          />
        </>
      )}
      <Modal visible={settleModalVisible} transparent animationType="slide">
        <View style={styles.modalOverlay}>
          <View style={styles.modal}>

            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Settle Amount</Text>
              <TouchableOpacity onPress={() => setSettleModalVisible(false)}>
                <Text style={{ fontSize: 20 }}>✕</Text>
              </TouchableOpacity>
            </View>

            <TextInput
              value={driver?.balance.toString()}
              editable={false} // read-only
              style={styles.disableInput}
            />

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
            <TextInput
              value={note}
              onChangeText={setNote}
              placeholder="Enter note"
              style={styles.input}
            />

            <TouchableOpacity style={styles.saveBtn} onPress={handleSettle}>
              <Text style={styles.saveText}>Confirm</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F1F5F9",
    padding: 12,
    paddingBottom: 90, // IMPORTANT for bottom buttons
  },

  driverCard: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
  },

  driverRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  driverLeft: {
    flexDirection: "row",
    alignItems: "center",
  },

  driverIcon: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: "#E0F2FE",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 10,
  },

  iconText: { fontSize: 16 },

  driverName: {
    fontSize: 16,
    fontWeight: "600",
  },

  statusRow: {
    flexDirection: "row",
    alignItems: "center",
  },
    input: {
    borderWidth: 1,
    borderColor: "#E5E7EB",
    borderRadius: 10,
    padding: 18,
    marginBottom: 12,
  },

  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: "#2563EB",
    marginRight: 6,
  },

  statusText: {
    color: "#2563EB",
    fontSize: 12,
    fontWeight: "600",
  },

  assignBtn: {
    backgroundColor: "#2563EB",
    padding: 14,
    borderRadius: 10,
    alignItems: "center",
    marginVertical: 16,
  },

  assignText: {
    color: "#fff",
    fontWeight: "600",
  },

  balanceRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 12,
  },

  balanceLabel: {
    color: "#64748B",
  },

  balanceValue: {
    fontSize: 16,
    fontWeight: "700",
    color: "#16A34A",
  },

  reportBtn: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#DBEAFE",
    padding: 14,
    borderRadius: 10,
    justifyContent: "center",
    marginBottom: 16,
  },

  reportText: {
    color: "#1D4ED8",
    fontWeight: "600",
  },

  tableHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 8,
  },

  headerText: {
    fontSize: 12,
    color: "#64748B",
    width: "33%",
  },

  tableRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderColor: "#E5E7EB",
  },

  reason: { fontWeight: "600" },

  date: {
    fontSize: 12,
    color: "#64748B",
    marginTop: 4,
  },

  negative: {
    color: "#DC2626",
    fontWeight: "600",
    width: "33%",
    textAlign: "center",
  },

  positive: {
    color: "#16A34A",
    fontWeight: "700",
    width: "33%",
    textAlign: "right",
  },
  positiveWrap: { alignItems: "flex-end", width: "33%" },

  settleBtn: {
    padding: 7,
    borderWidth: 1,
    borderColor: "#2563EB",
    borderRadius: 10,
  },

  settleText: {
    color: "#2563EB",
    fontWeight: "600",
  },

  /* 🔥 FIXED BOTTOM FOOTER */
  bottomFooter: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    flexDirection: "row",
    padding: 12,
    backgroundColor: "#F1F5F9",
  },
    disableInput:{
    backgroundColor: "#E5E7EB",
    borderRadius: 10,
    padding: 18,
    marginBottom: 12,
  },


  gaveBtn: {
    flex: 1,
    backgroundColor: "#DC2626",
    padding: 14,
    borderRadius: 30,
    alignItems: "center",
    marginRight: 8,
  },

  gotBtn: {
    flex: 1,
    backgroundColor: "#16A34A",
    padding: 14,
    borderRadius: 30,
    alignItems: "center",
    marginLeft: 8,
  },

  footerText: {
    color: "#fff",
    fontWeight: "700",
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
  modalHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    padding: 16,
    borderBottomWidth: 1,
    borderColor: "#e5e7eb",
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

