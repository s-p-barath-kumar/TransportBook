import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from "react-native";

import PartyTab from "../../components/tripDetails/PartyTab";
import ProfitTab from "../../components/tripDetails/ProfitTab";
import DriverTab from "../../components/tripDetails/DriverTab";
import MoreTab from "../../components/tripDetails/MoreTab";
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';


export default function TripDetailsScreen({ route, navigation }) {
  const { trip } = route.params;
  const [activeTab, setActiveTab] = useState("Party");
  return (
    <ScrollView style={styles.container}>
      {/* Header */}
      {/* <View style={styles.header}>
        <View style={styles.headLeft}>
          <Text style={styles.back}>←</Text>
          <Text style={styles.headerTitle}>Trip Details</Text>
        </View>
        <TouchableOpacity>
          <Text style={styles.edit}>Edit</Text>
        </TouchableOpacity>
      </View> */}

      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <MaterialCommunityIcons name="arrow-left" size={24} color="#111827" />
        </TouchableOpacity>
        <Text style={styles.title}>Trip Details</Text>
        <View style={{ width: 24 }} />
      </View>

      {/* Vehicle Card */}
      <View style={styles.vehicleCard}>
        <View style={styles.innerVehicleCard}>
          <Text style={styles.vehicleText}>🚚 {trip?.truck}</Text>
          {trip?.driver && <Text style={styles.driverText}>👤 {trip?.driver?.name}</Text>}
        </View>
      </View>


      {/* Tabs */}
      <View style={styles.tabs}>
        {["Party", "Profit", "Driver", "More"].map((tab) => (
          <TouchableOpacity key={tab} onPress={() => setActiveTab(tab)}>
            <Text
              style={[
                styles.tab,
                activeTab === tab && styles.activeTab,
              ]}
            >
              {tab}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* TAB CONTENT */}
      {activeTab === "Party" && <PartyTab tripId={trip.id} />}
      {activeTab === "Profit" && <ProfitTab trip={trip} />}
      {activeTab === "Driver" && <DriverTab trip={trip.id} />}
      {activeTab === "More" && <MoreTab trip={trip} />}

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f4f6fb" },

  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: "#fff",
    paddingBottom: 10,
    paddingTop: 10,
    paddingHorizontal: 16,
  },
  headLeft: { flexDirection: 'row', alignItems: 'center' },
  back: { fontSize: 22 },
  headerTitle: { fontSize: 18, fontWeight: "600" },
  edit: { color: "#2563eb", fontWeight: "600" },

  vehicleCard: {
    backgroundColor: "#0f172a",
    padding: 14,
  },
  innerVehicleCard: {
    flexDirection: "row",
    justifyContent: "space-between",
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 8
  },
  vehicleText: { color: "#2563eb", fontWeight: "600" },
  driverText: { color: "#2563eb" },

  tabs: {
    flexDirection: "row",
    backgroundColor: "#fff",
    paddingHorizontal: 16,
  },
  tab: {
    marginRight: 20,
    paddingVertical: 12,
    color: "#94a3b8",
  },
  activeTab: {
    color: "#2563eb",
    borderBottomWidth: 2,
    borderColor: "#2563eb",
  },
});
