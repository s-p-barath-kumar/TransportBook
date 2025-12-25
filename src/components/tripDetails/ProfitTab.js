import React, { useState } from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import AddExpenseModal from "./AddExpenseModal";

export default function ProfitTab({ trip }) {
  const [modalVisible, setModalVisible] = useState(false);
const [expenses, setExpenses] = useState(trip.expenses || []);

  // Calculate totals
  const totalCharges = (trip.charges || []).reduce((sum, c) => sum + c.amount, 0);
  const totalDeductions = (trip.deductions || []).reduce((sum, d) => sum + d.amount, 0);
  const revenue = (trip.freightAmount || 0) + totalCharges - totalDeductions;

 const totalExpenses = expenses.reduce((sum, e) => sum + e.amount, 0);


  const profit = revenue - totalExpenses;

  return (
    <View style={styles.container}>
      <View style={styles.innerContainer}>
      {/* Revenue Section */}
      <View style={styles.rowContent}>
        <Text style={styles.sectionTitle}>(+) Revenue</Text>
        <Text style={styles.totalAmount}>₹{revenue.toLocaleString()}</Text>
      </View>

      <View style={styles.card}>
        <View style={styles.rowContent}>
        <Text style={styles.label}>Freight Amount</Text>
        <Text style={styles.value}>₹{trip.freightAmount.toLocaleString()}</Text>
        </View>
        <View style={styles.rowContent}>
        <Text style={styles.label}>Charges</Text>
        <Text style={styles.value}>₹{totalCharges.toLocaleString()}</Text>
        </View>
        <View style={styles.rowContent}>
        <Text style={styles.label}>Deductions</Text>
        <Text style={styles.value}>- ₹{totalDeductions.toLocaleString()}</Text>
        </View>
      </View>

      {/* Expenses Section */}
      <View style={styles.rowContent}>
      <Text style={styles.sectionTitle}>(-) Expenses</Text>
      <Text style={styles.totalAmount}>₹{totalExpenses.toLocaleString()}</Text>
      </View>

      <View style={styles.card}>
        {expenses.map((exp) => (
          <View key={exp.id} style={styles.rowBetween}>
            <Text style={{ flex: 1 }}>{exp.expenseType}</Text>
            <Text>₹{exp.amount.toLocaleString()}</Text>
          </View>
        ))}

        <TouchableOpacity onPress={() => setModalVisible(true)}>
          <Text style={styles.addExpense}>Add Expense</Text>
        </TouchableOpacity>
      </View>

      {/* Profit */}
      <View style={styles.profitRow}>
        <Text style={styles.profitLabel}>Profit</Text>
        <Text style={styles.profitAmount}>₹{profit.toLocaleString()}</Text>
      </View>
      </View>
      <AddExpenseModal
        visible={modalVisible}
        onClose={() => setModalVisible(false)}
        onSave={(newExpense) => {
          setExpenses([...expenses, { id: Date.now(), ...newExpense }]);
          setModalVisible(false);
        }}
      />

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 16,
    backgroundColor: "#f9fafb",
    flex: 1,
  },
  innerContainer: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 16,
  },
  sectionTitle: {
    fontWeight: "600",
    fontSize: 16,
  },
  totalAmount: {
    fontWeight: "700",
    fontSize: 16,
    marginBottom: 8,
  },
  card: {
    backgroundColor: "#f9fafb",
    borderRadius: 12,
    padding: 12,
    marginBottom: 16,
  },
  rowBetween: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginVertical: 4,
  },
  label: { color: "#64748b" },
  rowContent: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginVertical: 4,
  },
  value: { fontWeight: "600" },
  addExpense: {
    color: "#2563eb",
    fontWeight: "600",
    marginTop: 8,
  },
  profitRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    padding: 16,
    borderTopWidth: 1,
    borderColor: "#e5e7eb",
    marginTop: 12,
  },
  profitLabel: { fontWeight: "700", fontSize: 16 },
  profitAmount: { fontWeight: "700", fontSize: 16, color: "#16a34a" },
});
