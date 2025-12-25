import React, { useState, useEffect } from "react";
import {
  Text,
  Modal,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  Pressable,
  View,
} from "react-native";
import DateTimePicker from "@react-native-community/datetimepicker";
import { SCREENS } from "../../constants/screens";
import SelectInput from "../SelectInput";


export default function DriverBalanceModal({
  visible,
  onClose,
  onSubmit,
  type = "got", // got | gave
  navigation,
}) {
  const [amount, setAmount] = useState("");
  const [reason, setReason] = useState("");
  const [date, setDate] = useState(new Date());
  const [showPicker, setShowPicker] = useState(false);
  const [note, setNote] = useState("");

  const isAdd = type === "got";

  useEffect(() => {
    if (!visible) {
      setAmount("");
      setReason("");
      setNote("");
    }
  }, [visible]);

  const handleSave = () => {
    if (!amount || Number(amount) <= 0) return;
    if (!reason) return;

    onSubmit({
      id: Date.now().toString(),
      amount: Number(amount),
      reason,
      date,
      note,
      type,
    });

    onClose();
  };

  return (
    <Modal visible={visible} transparent animationType="slide">
      {/* BACKDROP */}
      <Pressable style={styles.overlay} onPress={onClose}>
        <Pressable style={styles.card} onPress={() => { }}>

          <View style={styles.modalHeader}>
            <Text style={styles.title}>
              {isAdd ? "Add Driver Balance" : "Reduce Driver Balance"}
            </Text>
            <TouchableOpacity onPress={onClose}>
              <Text style={{ fontSize: 20 }}>✕</Text>
            </TouchableOpacity>
          </View>

          {/* Amount */}
          <TextInput
            style={styles.input}
            placeholder="Amount"
            keyboardType="numeric"
            value={amount}
            onChangeText={setAmount}
          />

          {/* Reason */}
          <TouchableOpacity
            style={styles.input}
            onPress={() =>
              navigation.navigate(SCREENS.SELECT_REASON, {
                type: type,
                onSelect: (value) => setReason(value),
              })
            }
          >
            <Text style={{ color: reason ? "#111" : "#9CA3AF" }}>
              {reason || "Select reason"}
            </Text>
          </TouchableOpacity>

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


          {/* Note */}
          <TextInput
            style={[styles.input, { height: 80, textAlignVertical: "top" }]}
            placeholder="Note (optional)"
            multiline
            value={note}
            onChangeText={setNote}
          />

          {/* Save Button */}
          <TouchableOpacity
            style={[
              styles.saveBtn,
              {
                backgroundColor:
                  !amount || !reason
                    ? "#9CA3AF"
                    : isAdd
                      ? "#10B981"
                      : "#EF4444",
              },
            ]}
            disabled={!amount || !reason}
            onPress={handleSave}
          >
            <Text style={styles.saveText}>
              {isAdd ? "Add Balance" : "Reduce Balance"}
            </Text>
          </TouchableOpacity>
        </Pressable>
      </Pressable>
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
    padding: 14,
    borderRadius: 10,
    marginTop: 10,
  },
  saveText: {
    textAlign: "center",
    color: "#fff",
    fontWeight: "600",
    fontSize: 15,
  },
});
