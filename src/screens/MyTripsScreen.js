import React, { useMemo } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  ScrollView,
  Modal,
} from "react-native";
import { useSelector } from "react-redux";
import { SCREENS } from "../constants/screens";
import { FILTER_TABS } from "../constants/Mytrips"
import MaterialCommunityIcons from "react-native-vector-icons/MaterialCommunityIcons";



export default function MyTripsScreen({ navigation }) {
  const [filterVisible, setFilterVisible] = React.useState(false);
  const [activeTab, setActiveTab] = React.useState("Start Date");
  const tripsData = useSelector((state) => state.trip.trips || []);


  const [selectedFilters, setSelectedFilters] = React.useState({
    startDate: null,
    status: [],
    pod: [],
    truck: [],
    party: [],
    route: [],
  });

  const FilterCheckbox = ({ label, value, filterKey }) => {

    if (!filterKey) return null;

    const checked = selectedFilters[filterKey]?.includes(value);

    const toggle = () => {
      setSelectedFilters((prev) => ({
        ...prev,
        [filterKey]: checked
          ? prev[filterKey].filter((v) => v !== value)
          : [...prev[filterKey], value],
      }));
    };

    return (
      <TouchableOpacity style={styles.checkboxRow} onPress={toggle}>
        <View style={[styles.checkbox, checked && styles.checked]} />
        <Text>{label}</Text>
      </TouchableOpacity>
    );
  };

  const renderFilterContent = () => {
    switch (activeTab) {
      case "Start Date":
        return (
          <>
            <TouchableOpacity style={styles.primaryBtn}>
              <Text style={styles.primaryText}>Choose Date Range</Text>
            </TouchableOpacity>

            <Text style={styles.orText}>OR</Text>

            <Text style={styles.sectionTitle}>Choose Trip Start Month</Text>
            <FilterCheckbox label="November 2025 (4 Trips)" />
            <FilterCheckbox label="October 2021 (1 Trip)" />
          </>
        );

      case "Trip Status":
        return (
          <>
            <FilterCheckbox label="Trip Started" value="Trip Started" filterKey="status" />
            <FilterCheckbox label="Completed" value="Completed" filterKey="status" />
          </>
        );

      case "POD Challan":
        return (
          <>
            <FilterCheckbox label="Uploaded" value="Uploaded" filterKey="pod" />
            <FilterCheckbox label="Not Uploaded" value="Not Uploaded" filterKey="pod" />
          </>
        );

      case "Party":
        return (
          <>
            <FilterCheckbox label="Barath Kumar" value="Barath Kumar" filterKey="party" />
            <FilterCheckbox label="Rajesh Kumar" value="Rajesh Kumar" filterKey="party" />
          </>
        );

      case "Truck":
        return (
          <>
            <FilterCheckbox label="RJ147687" value="RJ147687" filterKey="truck" />
            <FilterCheckbox label="RJ5626" value="RJ5626" filterKey="truck" />
            <FilterCheckbox label="RJ6789" value="RJ6789" filterKey="truck" />
          </>
        );

      case "Routes":
        return (
          <>
            <FilterCheckbox
              label="Bangalore → Chennai"
              value="Bangalore-Chennai"
              filterKey="route"
            />
            <FilterCheckbox
              label="Delhi → Ahmedabad"
              value="Delhi-Ahmedabad"
              filterKey="route"
            />
          </>
        );

      default:
        return <Text>Select a filter</Text>;
    }
  };

  const filteredTrips = useMemo(() => {
    return tripsData.filter((trip) => {
      if (
        selectedFilters.status.length &&
        !selectedFilters.status.includes(trip.status)
      )
        return false;

      if (selectedFilters.pod.length && !selectedFilters.pod.includes(trip.pod))
        return false;

      if (
        selectedFilters.truck.length &&
        !selectedFilters.truck.includes(trip.truck)
      )
        return false;

      if (
        selectedFilters.party.length &&
        !selectedFilters.party.includes(trip.partyName)
      )
        return false;

      if (
        selectedFilters.route.length &&
        !selectedFilters.route.includes(`${trip.from}-${trip.to}`)
      )
        return false;

      return true;
    });
  }, [tripsData, selectedFilters]);

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <MaterialCommunityIcons
            name="arrow-left"
            size={24}
            color="#111827"
          />
        </TouchableOpacity>
        <Text style={styles.title}>Trips</Text>
        <View style={{ width: 24 }} />
      </View>

      {/* Search & Filter */}
      <View style={styles.searchRow}>
        <View style={styles.searchBox}>
          <MaterialCommunityIcons
            name="magnify"
            size={20}
            color="#64748b"
          />
          <TextInput
            placeholder="Search for Trips"
            style={styles.searchInput}
            placeholderTextColor="#94a3b8"
          />
        </View>

        <TouchableOpacity
          style={styles.filterBtn}
          onPress={() => setFilterVisible(true)}
        >
          <MaterialCommunityIcons
            name="filter-variant"
            size={20}
            color="#111827"
          />
          <Text style={styles.filterText}>Filters</Text>
        </TouchableOpacity>

      </View>

      {/* Trips List */}
      <ScrollView contentContainerStyle={{ paddingBottom: 120 }}>
        {filteredTrips.map((trip) => (
          <TouchableOpacity
            key={trip.id}
            style={styles.tripCard}
            activeOpacity={0.85}
            onPress={() => {
              navigation.navigate(SCREENS.TRIP_DETAILS, { trip })
            }
            }
          >
            <View style={styles.rowBetween}>
              <View>
                <Text style={styles.sample}>{trip.partyName}</Text>
                <Text style={styles.tripNo}>{trip.truck}</Text>
              </View>

              <View style={styles.amountBadge}>
                <Text style={styles.amountText}>₹{trip?.freightAmount}</Text>
              </View>
            </View>

            <View style={styles.routeRow}>
              {/* From */}
              <View style={styles.fromBlock}>
                <Text style={styles.city}>{trip.from}</Text>
                <Text style={styles.dateText}>{trip.date}</Text>
              </View>

              {/* Arrow */}
              <MaterialCommunityIcons
                name="arrow-right"
                size={30}
                color="#94a3b8"
                style={styles.arrowIcon}
              />

              {/* To */}
              <View style={styles.toBlock}>
                <Text style={styles.toCity}>{trip.to}</Text>
                <Text style={styles.dateText}>{trip?.endDate}</Text>
              </View>
            </View>

            <View style={styles.rowBetween}>
              <View style={styles.statusRow}>
                <View style={styles.dot} />
                <Text style={styles.status}>{trip.status}</Text>
              </View>

              <Text style={styles.lr}>#{trip.tripNo}</Text>
            </View>
          </TouchableOpacity>

        ))}
      </ScrollView>

      {/* Add Trip Button */}
      <TouchableOpacity
        style={styles.addBtn}
        onPress={() => {
          navigation.navigate(SCREENS.ADD_TRIP)
        }
        }
      >
        <Text style={styles.addText}>＋ ADD TRIP</Text>
      </TouchableOpacity>

      <Modal
        visible={filterVisible}
        transparent
        animationType="slide"
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContainer}>

            {/* Header */}
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Filters</Text>
              <TouchableOpacity onPress={() => setFilterVisible(false)}>
                <Text style={{ fontSize: 20 }}>✕</Text>
              </TouchableOpacity>
            </View>

            <View style={styles.modalBody}>

              {/* Left Tabs */}
              <View style={styles.leftTabs}>
                {FILTER_TABS.map((tab) => (
                  <TouchableOpacity
                    key={tab}
                    style={[
                      styles.tabItem,
                      activeTab === tab && styles.activeTab,
                    ]}
                    onPress={() => setActiveTab(tab)}
                  >
                    <Text
                      style={[
                        styles.tabText,
                        activeTab === tab && styles.activeTabText,
                      ]}
                    >
                      {tab}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>

              {/* Right Content */}
              <View style={styles.rightContent}>
                {renderFilterContent()}
              </View>

            </View>

            {/* Footer */}
            <View style={styles.modalFooter}>
              <Text>{filteredTrips.length} Trips selected</Text>

              <TouchableOpacity
                style={styles.applyBtn}
                onPress={() => setFilterVisible(false)}
              >
                <Text style={styles.applyText}>APPLY FILTERS</Text>
              </TouchableOpacity>
            </View>

          </View>
        </View>
      </Modal>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f6f8",
  },

  header: {
    flexDirection: "row",
    gap: 20,
    padding: 16,
    backgroundColor: "#fff",
  },
  back: { fontSize: 22 },
  title: { fontSize: 18, fontWeight: "600" },

  searchRow: {
    flexDirection: "row",
    padding: 16,
    gap: 10,
  },
  searchBox: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    borderRadius: 10,
    paddingHorizontal: 10,
  },
  searchInput: {
    marginLeft: 8,
    flex: 1,
  },
  filterBtn: {
    backgroundColor: "#fff",
    borderRadius: 10,
    paddingHorizontal: 14,
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },

  filterText: {
    fontWeight: "500",
    color: "#111827",
  },

  tripCard: {
    backgroundColor: "#fff",
    marginHorizontal: 16,
    marginBottom: 12,
    borderRadius: 14,
    padding: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 4,
    elevation: 2,
  },
  rowBetween: {
    flexDirection: "row",
    justifyContent: "space-between",
  },

  sample: {
    color: "#94a3b8",
    fontSize: 12,
  },
  tripNo: {
    fontSize: 16,
    fontWeight: "600",
    color: "#2563eb",
  },

  amountBadge: {
    backgroundColor: "#f1f5f9",
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 20,
    justifyContent: 'center'
  },
  amountText: {
    fontWeight: "600",
  },

  
  routeRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 10,
  },

  fromBlock: {
    flex: 1,
  },

  toBlock: {
    flex: 1,
  },

  city: {
    fontSize: 16,
    fontWeight: "500",
    textAlign: "left",
  },

  toCity: {
    fontSize: 16,
    fontWeight: "500",
    textAlign: "right",
  },

  arrowIcon: {
    marginHorizontal: 8,
  },
  dateText: {
    fontSize: 12,
    color: "#64748b",
    marginTop: 2,
  },
  arrow: {
    marginHorizontal: 10,
    fontSize: 18,
  },

  date: {
    marginTop: 6,
    color: "#64748b",
  },

  statusRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 10,
  },
  dot: {
    width: 8,
    height: 8,
    backgroundColor: "#2563eb",
    borderRadius: 4,
    marginRight: 6,
  },
  status: {
    color: "#2563eb",
    fontWeight: "500",
  },

  lr: {
    marginTop: 10,
    color: "#64748b",
  },

  addBtn: {
    position: "absolute",
    bottom: 20,
    alignSelf: "center",
    backgroundColor: "#16a34a",
    paddingHorizontal: 30,
    paddingVertical: 14,
    borderRadius: 30,
    elevation: 4,
  },
  addText: {
    color: "#fff",
    fontWeight: "700",
    fontSize: 16,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.4)",
    justifyContent: "flex-end",
  },

  modalContainer: {
    backgroundColor: "#fff",
    height: "75%",
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
  },

  modalHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    padding: 16,
    borderBottomWidth: 1,
    borderColor: "#e5e7eb",
  },

  modalTitle: {
    fontSize: 18,
    fontWeight: "600",
  },

  modalBody: {
    flex: 1,
    flexDirection: "row",
  },

  leftTabs: {
    width: 120,
    borderRightWidth: 1,
    borderColor: "#e5e7eb",
  },

  tabItem: {
    padding: 14,
  },

  activeTab: {
    backgroundColor: "#f1f5f9",
  },

  tabText: {
    color: "#475569",
  },

  activeTabText: {
    color: "#2563eb",
    fontWeight: "600",
  },

  rightContent: {
    flex: 1,
    padding: 16,
  },

  modalFooter: {
    padding: 16,
    borderTopWidth: 1,
    borderColor: "#e5e7eb",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  applyBtn: {
    backgroundColor: "#e5e7eb",
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 8,
  },

  applyText: {
    fontWeight: "600",
  },

  checkboxRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
  },

  checkbox: {
    width: 18,
    height: 18,
    borderWidth: 2,
    borderColor: "#2563eb",
    borderRadius: 4,
    marginRight: 10,
  },

  checked: {
    backgroundColor: "#2563eb",
  },


  checkboxText: {
    fontSize: 14,
  },

  primaryBtn: {
    borderWidth: 1,
    borderColor: "#2563eb",
    padding: 12,
    borderRadius: 10,
    alignItems: "center",
  },

  primaryText: {
    color: "#2563eb",
    fontWeight: "600",
  },

  orText: {
    textAlign: "center",
    marginVertical: 10,
    color: "#64748b",
  },

  sectionTitle: {
    marginVertical: 10,
    fontWeight: "600",
  },

});
