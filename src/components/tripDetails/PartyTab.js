import React, { useEffect, useState } from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { useDispatch, useSelector } from "react-redux";

import ActionRow from "./ActionRow";
import AddAdvanceModal from "./AddAdvanceModal";
import StepIndicatorComponent from "../StepIndicatorComponent/StepIndicatorComponent";
import TripStatusModal from "./TripStatusModal";

import {
  addAdvance,
  addCharge,
  addPayment,
  updateTripStatus,
} from "../../redux/tripSlice";

export default function PartyTab({ tripId  }) {
  const dispatch = useDispatch();

   const trip = useSelector((state) =>
    state.trip.trips.find((t) => t.id === tripId)
  );
  
  const [showModal, setShowModal] = useState(false);
  const [modalType, setModalType] = useState(null);
  const [statusModalVisible, setStatusModalVisible] = useState(false);
  const [statusModalType, setStatusModalType] = useState(null);
  const [statusData, setStatusData] = useState({});


  const steps = ["Started", "Completed", "POD Received", "POD Submitted", "Settled"];

  /* -------------------- TOTALS -------------------- */
  const totalAdvance =
    trip.advances?.reduce((sum, i) => sum + (i.amount || 0), 0) || 0;

  const totalCharges =
    trip.charges?.reduce((sum, i) => sum + (i.amount || 0), 0) || 0;

  const totalPayments =
    trip.payments?.reduce((sum, i) => sum + (i.amount || 0), 0) || 0;

  /* -------------------- PENDING -------------------- */
  const pending =
    trip.freightAmount + totalCharges - totalAdvance - totalPayments;

  /* -------------------- STEP PRESS -------------------- */
  const handleStepPress = (stepIndex) => {
    dispatch(
      updateTripStatus({
        tripId: trip.id,
        data : { statusStep: stepIndex },
      })
    );
  };

  return (
    <View style={styles.card}>
      {/* Header */}
      <View style={styles.rowBetween}>
        <Text style={styles.party}>{trip.partyName}</Text>
        <Text style={styles.amount}>₹{trip.freightAmount}</Text>
      </View>

      <Text style={styles.route}>
        {trip.from} → {trip.to}
      </Text>

      {/* Step Indicator */}
      <StepIndicatorComponent
        labels={steps}
        currentStep={trip.statusStep || 0}
        onStepPress={handleStepPress}
      />

      <Text style={styles.subText}>{trip.date}</Text>
      <Text style={styles.subText}>#{trip.lrNo}</Text>

      {/* Buttons */}
      <View style={styles.buttonRow}>

          {trip.statusStep < steps.length - 1 && (
          <TouchableOpacity
            style={[styles.outlineBtn, { width: '48%'}]}
            onPress={() => {
              // Determine which modal type to open
              const nextStep = trip.statusStep + 1;
              let type = "";
              switch (nextStep) {
                case 1: type = "complete"; break;
                case 2: type = "podReceived"; break;
                case 3: type = "podSubmitted"; break;
                case 4: type = "settled"; break;
                default: type = ""; break;
              }

              setStatusModalType(type);
              setStatusData({ amount: pending }); // pass pending balance if needed
              setStatusModalVisible(true);
            }}
          >
            <Text style={styles.outlineText}>Mark as {steps[trip.statusStep + 1]}</Text>
          </TouchableOpacity>
        )}

        <TouchableOpacity style={[styles.primaryBtn , { width: trip.statusStep < steps.length - 1 ? '48%' :'100%'}]}>
          <Text style={styles.primaryText}>View Bill</Text>
        </TouchableOpacity>
      </View>

      


      <View style={styles.divider} />

      {/* Billing */}
      <ActionRow label="Freight Amount" value={`₹${trip.freightAmount}`} />

      <ActionRow
        label="(-) Advance"
        value={`₹${totalAdvance}`}
        button="Add Advance"
        history={trip.advances}
        onPress={() => {
          setModalType("advance");
          setShowModal(true);
        }}
      />

      <ActionRow
        label="(+) Charges"
        value={`₹${totalCharges}`}
        button="Add Charges"
        history={trip.charges}
        onPress={() => {
          setModalType("charges");
          setShowModal(true);
        }}
      />

      <ActionRow
        label="(-) Payments"
        value={`₹${totalPayments}`}
        button="Add Payment"
        history={trip.payments}
        onPress={() => {
          setModalType("payment");
          setShowModal(true);
        }}
      />

      <View style={styles.divider} />

      {/* Pending */}
      <View style={styles.rowBetween}>
        <Text style={styles.pendingLabel}>Pending Balance</Text>
        <Text style={styles.pendingAmount}>₹{pending}</Text>
      </View>

      <Text style={styles.material}>Material: {trip.material}</Text>

      {/* Modal */}
      {modalType && (
        <AddAdvanceModal
          visible={showModal}
          type={modalType}
          onClose={() => {
            setShowModal(false);
            setModalType(null);
          }}
          initialAmount={ modalType === "advance" ? trip.advances?.reduce((sum, item) => sum + (item.amount || 0), 0) || 0 : modalType === "charges" ? trip.charges?.reduce((sum, item) => sum + (item.amount || 0), 0) || 0 : trip.payments?.reduce((sum, item) => sum + (item.amount || 0), 0) || 0 }
          onSave={(data) => {
            const entry = {
              id: Date.now(),
              amount: data.amount,
              note: data.note,
              date: new Date().toLocaleDateString(),
            };

            if (data.type === "advance") {
              dispatch(addAdvance({ tripId: trip.id, entry }));
            }

            if (data.type === "charges") {
              dispatch(
                addCharge({
                  tripId: trip.id,
                  entry: {
                    ...entry,
                    reason: data.chargeType,
                    mode: data.chargeMode,
                  },
                })
              );
            }

            if (data.type === "payment") {
              dispatch(addPayment({ tripId: trip.id, entry }));
            }

            setShowModal(false);
            setModalType(null);
          }}
        />
      )}
      <TripStatusModal
        visible={statusModalVisible}
        type={statusModalType}       // can be null initially
        data={statusData}            // e.g., pending amount
        onClose={() => setStatusModalVisible(false)}
        onConfirm={(data) => {
          // Dispatch actions depending on type
          if (statusModalType === "complete") {
            dispatch(updateTripStatus({ tripId: trip.id, data: { statusStep: 1 } }));
          }
          if (statusModalType === "podReceived") {
            dispatch(updateTripStatus({ tripId: trip.id, data: { statusStep: 2 } }));
          }
          if (statusModalType === "podSubmitted") {
            dispatch(updateTripStatus({ tripId: trip.id, data: { statusStep: 3 } }));          }
          if (statusModalType === "settled") {
            dispatch(addPayment({ tripId: trip.id, data: { entry: { ...data, id: Date.now(), amount: data.amount } }}));
            dispatch(updateTripStatus({ tripId: trip.id, data: { statusStep: 4 } }));
          }
          setStatusModalVisible(false);
          setStatusModalType(null);
        }}
      />

    </View>
  );
}

/* -------------------- STYLES -------------------- */
const styles = StyleSheet.create({
  card: {
    backgroundColor: "#fff",
    margin: 16,
    borderRadius: 12,
    padding: 16,
  },
  rowBetween: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  party: { fontSize: 16, fontWeight: "600" },
  amount: { fontWeight: "700" },
  route: { marginTop: 8 },
  subText: { color: "#64748b", marginTop: 2 },
  divider: { height: 1, backgroundColor: "#e5e7eb", marginVertical: 10 },
  buttonRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginVertical: 10,
  },
  outlineBtn: {
    borderWidth: 1,
    borderColor: "#16a34a",
    padding: 10,
    borderRadius: 8,
    textAlign:'center'
  },
  outlineText: { textAlign: "center", color: "#16a34a" },
  primaryBtn: {
    backgroundColor: "#2563eb",
    padding: 10,
    borderRadius: 8,
    justifyContent:'center'

  },
  primaryText: { color: "#fff", textAlign: "center" },
  pendingLabel: { fontWeight: "600" },
  pendingAmount: { fontWeight: "700", color: "#2563eb" },
  material: { marginTop: 6 },
});
