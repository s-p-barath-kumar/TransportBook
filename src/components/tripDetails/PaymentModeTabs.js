import React, { useState } from "react";
import { View, Text, TextInput, StyleSheet, TouchableOpacity } from "react-native";

export default function PaymentModeTabs({ onChange }) {
  const toNumber = (v) => Number(v) || 0;

  const [selectedTab, setSelectedTab] = useState("cash");
  const [state, setState] = useState({
    cash: "",
    cheque: "",
    upi: "",
    bank: "",
  });

  const update = (key, value) => {
    const updated = { ...state, [key]: value };
    setState(updated);

    onChange?.({
      paymentMode: selectedTab,
      amount: toNumber(value),
    });
  };

  const renderCard = () => {
    switch (selectedTab) {

      case "cheque":
        return (
          <Card>
            <Input
              placeholder="Cheque Amount"
              value={state.cheque}
              onChangeText={(v) => update("cheque", v)}
            />
          </Card>
        );

      case "upi":
        return (
          <Card>
            <Input
              placeholder="UPI Amount"
              value={state.upi}
              onChangeText={(v) => update("upi", v)}
            />
          </Card>
        );

      case "bank":
        return (
          <Card>
            <Input
              placeholder="Bank Transfer Amount"
              value={state.bank}
              onChangeText={(v) => update("bank", v)}
            />
          </Card>
        );

      default:
        return null;
    }
  };

  return (
    <View>
      {/* 🔹 Tabs */}
      <View style={styles.tabsContainer}>
        {[
          { key: "cash", label: "Cash" },
          { key: "cheque", label: "Cheque" },
          { key: "upi", label: "UPI" },
          { key: "bank", label: "Bank Transfer" },
        ].map((tab) => (
          <TouchableOpacity
            key={tab.key}
            style={[styles.tab, selectedTab === tab.key && styles.activeTab]}
            onPress={() => setSelectedTab(tab.key)}
          >
            <Text
              style={[
                styles.tabText,
                selectedTab === tab.key && styles.activeTabText,
              ]}
            >
              {tab.label}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* 🔹 Card */}
      {renderCard()}
    </View>
  );
}

/* 🔹 UI Components */
const Card = ({ children }) => <View>{children}</View>;

const Input = ({ style, ...props }) => (
  <TextInput
    {...props}
    keyboardType="numeric"
    style={[styles.input, style]}
  />
);

const styles = StyleSheet.create({
  tabsContainer: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginVertical: 10,
  },
  tab: {
    paddingVertical: 5,
    paddingHorizontal: 12,
    borderRadius: 20,
    backgroundColor: "#c7c7c7",
  },
  activeTab: {
    backgroundColor: "#cfdbfc",
    borderColor: "#007AFF",
    borderWidth: 1,
  },
  tabText: {
    fontWeight: "400",
  },
  activeTabText: {
    color: "#007AFF",
    fontWeight: "400",
  },
  input: {
    borderWidth: 1,
    borderColor: "#E5E7EB",
    borderRadius: 10,
    padding: 18,
    marginVertical: 12,
  },
});
