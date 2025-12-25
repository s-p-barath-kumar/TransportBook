import React, { useState } from "react";
import { View, Text, Modal, TouchableOpacity, TextInput, StyleSheet } from "react-native";
import DateTimePicker from "@react-native-community/datetimepicker";
import PaymentModeTabs from "./PaymentModeTabs";
import SelectInput from "../SelectInput";

export default function TripStatusModal({ visible, type, data, onClose, onConfirm }) {
  const [date, setDate] = useState(new Date());
  const [endKm, setEndKm] = useState("");
  const [mode, setMode] = useState("Cash");
  const [note, setNote] = useState("");
  const [showPicker, setShowPicker] = useState(false);
  

  const titleMap = {
    complete: "Mark Completed",
    podReceived: "Mark POD Received",
    podSubmitted: "Mark POD Submitted",
    settled: "Mark as Settled",
  };
  

  return (
    <Modal visible={visible} transparent animationType="slide">
      <View style={styles.overlay}>
        <View style={styles.card}>
          <Text style={styles.title}>{titleMap[type]}</Text>

          <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Filters</Text>
              <TouchableOpacity onPress={onClose}>
                <Text style={{ fontSize: 20 }}>✕</Text>
              </TouchableOpacity>
            </View>

          {/* Date */}
          <SelectInput
            label="Date"
            value={date.toDateString()}
            onPress={() => setShowPicker(true)}
          />
          
          {/* END KM */}
          {type === "complete" && (
            <TextInput
              placeholder="End KM Reading"
              keyboardType="numeric"
              value={endKm}
              onChangeText={setEndKm}
              style={styles.input}
            />
          )}

          {/* SETTLEMENT */}
          {type === "settled" && (
            <>
              <TextInput
                value={data?.amount.toString()}
                editable={false} // read-only
                style={styles.disableInput}
              />
              <TextInput placeholder="Payment Mode" style={styles.input} value={mode} onChangeText={setMode} />

              <View style={{ marginVertical: 12 }}>
              <Text style={{ marginBottom: 8 }}>Payment Mode</Text>
              <PaymentModeTabs
                onChange={({ paymentMode }) => setMode(paymentMode)}
                />
              </View>

              <TextInput placeholder="Note" style={styles.input} value={note} onChangeText={setNote} />
            </>
          )}

          <TouchableOpacity
            style={{ backgroundColor:"#16a34a", padding:12, borderRadius:8, marginTop:16 }}
            onPress={() =>
              onConfirm({ date, endKm, mode, note })
            }
          >
            <Text style={{ color:"#fff", textAlign:"center" }}>Confirm</Text>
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
  disableInput:{
    backgroundColor: "#E5E7EB",
    borderRadius: 10,
    padding: 18,
    marginBottom: 12,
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
    modalHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    padding: 16,
    borderBottomWidth: 1,
    borderColor: "#e5e7eb",
  },

})
