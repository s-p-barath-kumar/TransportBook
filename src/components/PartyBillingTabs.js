import React, { useState } from "react";
import { View, Text, TextInput, StyleSheet, TouchableOpacity, Dimensions } from "react-native";
import { Picker } from "@react-native-picker/picker";
import MaterialCommunityIcons from "react-native-vector-icons/MaterialCommunityIcons";


const MORE_TYPES = ["KM", "Trip", "Day", "Hour", "Litre", "Bag", "Box"];

export default function PartyBillingTabs({ onChange }) {
  const toNumber = (v) => Number(v) || 0;

  const [selectedTab, setSelectedTab] = useState("fixed");
  const [state, setState] = useState({
    fixedAmount: "",
    perTonneRate: "",
    totalTonnes: "",
    perKgRate: "",
    totalKgs: "",
    moreType: "",
    moreRate: "",
    moreQty: "",
  });

  const calculateFreight = (data = state) => {
  switch (selectedTab) {
    case "fixed":
      return toNumber(data.fixedAmount);

    case "per_tonne":
      return (
        toNumber(data.perTonneRate) *
        toNumber(data.totalTonnes)
      );

    case "per_kg":
      return (
        toNumber(data.perKgRate) *
        toNumber(data.totalKgs)
      );

    case "more":
      return (
        toNumber(data.moreRate) *
        toNumber(data.moreQty)
      );

      default:
        return 0;
    }
  };


  const update = (key, value) => {
    const updated = { ...state, [key]: value };

    const freightAmount = calculateFreight(updated);

    setState(updated);

    onChange?.({
      freightType: selectedTab,
      freightAmount,
    });
  };

  const renderCard = () => {
    switch (selectedTab) {
      case "fixed":
        return (
          <Card>
            <Input
              value={state.fixedAmount}
              onChangeText={(v) => update("fixedAmount", v)}
              placeholder="Party Freight Amount"
            />
          </Card>
        );
      case "per_tonne":
        return (
          <Card>
            <View style={styles.row}>
              <Input
                style={styles.halfInput}
                value={state.perTonneRate}
                onChangeText={(v) => update("perTonneRate", v)}
                placeholder="Rate / Tonne"
              />
              <Input
                style={styles.halfInput}
                value={state.totalTonnes}
                onChangeText={(v) => update("totalTonnes", v)}
                placeholder="Total Tonnes"
              />
            </View>

            <Text style={styles.helperText}>
              Freight Amount (Rate × Number of Tonnes)
            </Text>
          </Card>
        );

      case "per_kg":
        return (
          <Card>
            <View style={styles.row}>
              <Input
                style={styles.halfInput}
                value={state.perKgRate}
                onChangeText={(v) => update("perKgRate", v)}
                placeholder="Rate / KG"
              />
              <Input
                style={styles.halfInput}
                value={state.totalKgs}
                onChangeText={(v) => update("totalKgs", v)}
                placeholder="Total KGs"
              />
            </View>
              <Text style={styles.helperText}>
                Freight Amount (Rate × Number of KGs)
              </Text>
          </Card>
        );

      case "more":
        return (
          <Card>
            <View style={styles.dropdown}>
              <Picker
                selectedValue={state.moreType}
                onValueChange={(v) => {
                  update("moreType", v);
                  update("moreRate", "");
                  update("moreQty", "");
                }}
              >
                <Picker.Item label="Select Option" value="" />
                {MORE_TYPES.map((t) => (
                  <Picker.Item key={t} label={`Per ${t}`} value={t} />
                ))}
              </Picker>
            </View>
            {state.moreType !== "" && (
              <>
              <View style={styles.row}>
                <Input
                  style={styles.halfInput}
                  value={state.moreRate}
                  onChangeText={(v) => update("moreRate", v)}
                  placeholder={`Rate / ${state.moreType}`}
                  />
                <Input
                  style={styles.halfInput}
                  value={state.moreQty}
                  onChangeText={(v) => update("moreQty", v)}
                  placeholder={`Total ${state.moreType}`}
                  />
              </View>
               <Text style={styles.helperText}>
                { `Freight Amount (Rate × Number of ${state.moreType})` }
              </Text>
                  </>
            )}

          </Card>
        );
      default:
        return null;
    }
  };

  return (
    <View >
      {/* Tabs */}
      <View style={styles.tabsContainer}>
        {["fixed", "per_tonne", "per_kg", "more"].map((tab) => (
          <TouchableOpacity
            key={tab}
            style={[styles.tab, selectedTab === tab && styles.activeTab]}
            onPress={() => setSelectedTab(tab)}
          >
            <Text style={[styles.tabText, selectedTab === tab && styles.activeTabText]}>
              {tab.replace("_", " ")}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Card */}
      {renderCard()}
    </View>
  );
}

/* 🔹 UI Components */
const Card = ({ children }) => <View>{children}</View>;
const Input = ({ style, ...props }) => (
  <View style={[styles.inputContainer, style]}>
    
    <TextInput
      {...props}
      style={styles.inputBox}
      keyboardType="numeric"
    />
    <MaterialCommunityIcons
      name="currency-inr"
      size={18}
      color="#9CA3AF"
      style={styles.icon}
    />
  </View>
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
    borderColor: '#007AFF',
    borderWidth: 1,
  },
  tabText: {
    fontWeight: "400",
  },
  activeTabText: {
    color: "#007AFF",
    fontWeight: '400',
  },
  input: {
    borderWidth: 1,
    borderColor: "#E5E7EB",
    borderRadius: 10,
    padding: 18,
    marginVertical: 12,
  },
  dropdown: {
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 8,
    backgroundColor: "#f9f9f9",
    marginBottom: 10,
  },
  row: {
  flexDirection: "row",
  gap: 10,            // RN ≥ 0.71
},
halfInput: {
  flex: 1,
},
helperText: {
  margin: 4,
  color: "#6B7280",
  fontSize: 13,
},
  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#E5E7EB",
    borderRadius: 10,
    paddingHorizontal: 10,
    marginVertical: 12,
  },
  icon: {
    marginRight: 8,
  },
  inputBox: {
    flex: 1,
    paddingVertical: 20,
    fontSize: 16,
  },

});
