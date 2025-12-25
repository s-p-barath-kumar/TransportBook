import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  Modal,
  TextInput,
  TouchableOpacity,
  Switch,
  StyleSheet,
} from "react-native";
import DateTimePicker from "@react-native-community/datetimepicker";
import PaymentModeTabs from "../tripDetails/PaymentModeTabs";
import { useNavigation } from "@react-navigation/native";
import { SCREENS } from "../../constants/screens";
import SelectInput from "../SelectInput";


export default function AddExpenseModal({ visible, onSave, onClose }) {
  const navigation = useNavigation();

  const [expenseType, setExpenseType] = useState("");
  const [amount, setAmount] = useState("");
  const [date, setDate] = useState(new Date());
  const [paymentMode, setPaymentMode] = useState("Cash");
  const [addToPartyBill, setAddToPartyBill] = useState(false);
  const [partyName, setPartyName] = useState("");
  const [partyAmount, setPartyAmount] = useState("");
  const [note, setNote] = useState("");
  const [showPicker, setShowPicker] = useState(false);

  useEffect(() => {
    if (visible) {
      setExpenseType("");
      setAmount("");
      setDate(new Date());
      setPaymentMode("Cash");
      setAddToPartyBill(false);
      setPartyName("");
      setPartyAmount("");
      setNote("");
    }
  }, [visible]);

  const handleSave = () => {
    onSave({
      expenseType,
      amount: Number(amount),
      date,
      paymentMode,
      addToPartyBill,
      partyName: addToPartyBill ? partyName : null,
      partyAmount: addToPartyBill ? Number(partyAmount) : null,
      note,
    });
  };

  return (
    <>
      <Modal visible={visible} transparent animationType="slide">
        <View style={styles.overlay}>
          <View style={styles.card}>
            <View style={styles.modalHeader}>
              <Text style={styles.title}>Add Expense</Text>
              <TouchableOpacity onPress={onClose}>
                <Text style={{ fontSize: 20 }}>✕</Text>
              </TouchableOpacity>
            </View>
            {/* Expense Type */}
            <SelectInput
              label="Select Expense Type"
              value={expenseType}
              onPress={() =>
                navigation.navigate(SCREENS.SELECT_EXPENSE, { onSelect: setExpenseType })
              }
            />

            {/* Amount */}
            <TextInput
              style={styles.input}
              placeholder="Amount"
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

            {/* Payment Mode */}
            <View style={{ marginVertical: 12 }}>
              <Text style={{ marginBottom: 8 }}>Payment Mode</Text>
              <PaymentModeTabs
                onChange={({ paymentMode }) => setPaymentMode(paymentMode)}
              />
            </View>

            {/* Add to Party Bill */}
            <View style={styles.switchRow}>
              <Text>Add to Party Bill</Text>
              <Switch value={addToPartyBill} onValueChange={setAddToPartyBill} />
            </View>

            {addToPartyBill && (
              <>
                <SelectInput
                  label="Select Party"
                  value={partyName}
                  onPress={() =>
                    navigation.navigate(SCREENS.SELECT_PARTY, { onSelect: setPartyName })
                  }
                />
                <TextInput
                  style={styles.input}
                  placeholder="Party Amount"
                  keyboardType="numeric"
                  value={partyAmount}
                  onChangeText={setPartyAmount}
                />
              </>
            )}

            {/* Note */}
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

        </View>
      </Modal>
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
    </>
  );
}

const styles = StyleSheet.create({
  overlay: { flex: 1, backgroundColor: "rgba(0,0,0,0.4)", justifyContent: "flex-end" },
  card: { padding: 20, backgroundColor: "#fff", borderTopLeftRadius: 20, borderTopRightRadius: 20 },
  title: { fontSize: 18, fontWeight: "600", marginBottom: 12 },
  input: { borderWidth: 1, borderColor: "#E5E7EB", borderRadius: 10, padding: 18, marginBottom: 12 },
  saveBtn: { backgroundColor: "#10B981", padding: 14, borderRadius: 10, marginTop: 10 },
  saveText: { textAlign: "center", color: "#fff", fontWeight: "600" },
  switchRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginVertical: 12 },
    modalHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    padding: 16,
    borderBottomWidth: 1,
    borderColor: "#e5e7eb",
  },

});
