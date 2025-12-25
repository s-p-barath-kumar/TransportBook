import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  Modal,
  StyleSheet,
  TextInput,
  TouchableOpacity,
} from "react-native";
import DateTimePicker from "@react-native-community/datetimepicker";
import PaymentModeTabs from "../tripDetails/PaymentModeTabs";
import { useNavigation } from "@react-navigation/native";
import { SCREENS } from "../../constants/screens";
import SelectInput from "../SelectInput";

export default function AddAdvanceModal({
  visible,
  onSave,
  onClose,
  initialAmount = 0,
  type = "advance",
}) {
  const [amount, setAmount] = useState("");
  const [date, setDate] = useState(new Date());
  const [paymentMode, setPaymentMode] = useState("Cash");
  const [note, setNote] = useState("");
  const [showPicker, setShowPicker] = useState(false);

  const [chargeTypeMode, setChargeTypeMode] = useState("add");
  const [chargeType, setChargeType] = useState("");

  const navigation = useNavigation();


  useEffect(() => {
    if (visible) {
      setAmount(String(initialAmount || ""));
      setDate(new Date());
      setPaymentMode("Cash");
      setNote("");
      setChargeType("");
      setChargeTypeMode("add");
    }
  }, [visible, initialAmount]);

  const handleSave = () => {
    onSave({
      type,
      amount: Number(amount),
      date,
      paymentMode: type === "charges" ? null : paymentMode,
      chargeMode: type === "charges" ? chargeTypeMode : null,
      chargeType: type === "charges" ? chargeType : null,
      note,
    });
  };

  const getTitle = () => {
    if (type === "advance") return "Add Advance";
    if (type === "charges") return "Add Charges";
    if (type === "payment") return "Add Payment";
    return "Add Amount";
  };

  return (
    <Modal visible={visible} transparent animationType="slide">
      <View style={styles.overlay}>
        <View style={styles.card}>
          <View style={styles.modalHeader}>
            <Text style={styles.title}>{getTitle()}</Text>
            <TouchableOpacity onPress={onClose}>
              <Text style={{ fontSize: 20 }}>✕</Text>
            </TouchableOpacity>
          </View>

          {type === "charges" && (
            <View style={styles.radioGroup}>
              <TouchableOpacity
                style={styles.radioRow}
                onPress={() => setChargeTypeMode("add")}
              >
                <View style={styles.radioOuter}>
                  {chargeTypeMode === "add" && (
                    <View style={styles.radioInner} />
                  )}
                </View>
                <Text style={styles.radioText}>Add to Bill</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.radioRow}
                onPress={() => setChargeTypeMode("reduce")}
              >
                <View style={styles.radioOuter}>
                  {chargeTypeMode === "reduce" && (
                    <View style={styles.radioInner} />
                  )}
                </View>
                <Text style={styles.radioText}>Reduce from Bill</Text>
              </TouchableOpacity>
            </View>
          )}


          {/* Charge / Deduction Type */}
          {type === "charges" && (
            <TouchableOpacity style={styles.input} onPress={() =>
              navigation.navigate(SCREENS.SELECT_CHARGE, {
                onSelect: setChargeType,
                mode: chargeTypeMode,
              })
            }>
              <Text style={{ color: chargeType ? "#000" : "#9CA3AF" }}>
                {chargeType
                  ? chargeType
                  : chargeTypeMode === "add"
                    ? "Charge Type (Loading, Toll, etc)"
                    : "Deduction Type (Shortage, Damage)"}
              </Text>
            </TouchableOpacity>
          )}

          {/* Amount */}
          <TextInput
            style={styles.input}
            placeholder={
              type === "charges"
                ? chargeTypeMode === "add"
                  ? "Charge Amount"
                  : "Deduction Amount"
                : "Amount"
            }
            keyboardType="numeric"
            value={amount}
            onChangeText={setAmount}
          />

          {/* Date */}
          <SelectInput
            label="Date"
            value={date.toDateString()}
            onPress={() => setShowPicker(true)}
          />

          {/* Payment Mode (NOT for charges) */}
          {type !== "charges" && (
            <View style={{ marginVertical: 12 }}>
              <Text style={{ marginBottom: 8 }}>Payment Mode</Text>
              <PaymentModeTabs
                onChange={({ paymentMode }) =>
                  setPaymentMode(paymentMode)
                }
              />
            </View>
          )}

          <TextInput
            style={[styles.input, { height: 80 }]}
            placeholder="Note (optional)"
            multiline
            value={note}
            onChangeText={setNote}
          />

          <TouchableOpacity style={styles.saveBtn} onPress={handleSave}>
            <Text style={styles.saveText}>Save</Text>
          </TouchableOpacity>
        </View>

        {showPicker && (
          <DateTimePicker
            value={date}
            mode="date"
            display="default"
            onChange={(e, d) => {
              setShowPicker(false);
              if (d) setDate(d);
            }}
          />
        )}
      </View>
    </Modal>
  );
}


const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.4)",
    justifyContent: "flex-end",
  },

  card: {
    padding: 20,
    backgroundColor: "#fff",
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
  },

  title: {
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 12,
  },
  input: {
    borderWidth: 1,
    borderColor: "#E5E7EB",
    borderRadius: 10,
    padding: 18,
    marginBottom: 12,
  },
  
  modalHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    padding: 16,
    borderBottomWidth: 1,
    borderColor: "#e5e7eb",
  },

  saveBtn: {
    backgroundColor: "#10B981",
    padding: 14,
    borderRadius: 10,
    margin: 10,
  },
  saveText: {
    textAlign: "center",
    color: "#fff",
    fontWeight: "600",
  },
  radioGroup: {
    marginVertical: 15,
    flexDirection: "row",
    justifyContent: "space-around",
  },
  radioRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
  },

  radioOuter: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: "#16A34A", // green
    alignItems: "center",
    justifyContent: "center",
    marginRight: 10,
  },

  radioInner: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: "#16A34A",
  },

  radioText: {
    fontSize: 16,
    color: "#111",
  },
})
