import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function DashboardCard({
  title,
  amount,
  actions,
  onAddPress,
  onActionPress,
}) {
  return (
    <View style={styles.card}>

      <Text style={styles.title}>{title}</Text>
      <Text style={styles.amount}>{amount}</Text>

      <View style={styles.row}>
        {actions.map((item, index) => (
          <TouchableOpacity
            key={index}
            style={styles.actionBox}
            onPress={() => onActionPress(item)}
          >
            <View
              style={[
                styles.iconCircle,
                { backgroundColor: item.bgColor },
              ]}
            >
              <Text style={styles.icon}>{item.icon}</Text>
            </View>
            <Text style={styles.label}>{item.label}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <TouchableOpacity style={styles.addButton} onPress={onAddPress}>
        <Text style={styles.addText}>+ Add Trip</Text>
      </TouchableOpacity>

    </View>
  );
}


const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    margin: 16,
    borderRadius: 14,
    padding: 16,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.08,
    shadowRadius: 6,
    elevation: 4,
  },
  title: {
    fontSize: 14,
    color: '#6B7280',
    marginBottom: 4,
  },
  amount: {
    fontSize: 24,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 16,
  },
  row: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 16,
  },
  actionBox: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 14,
    borderRadius: 12,
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 4,
    elevation: 2,
  },
  iconCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  icon: {
    fontSize: 18,
    color: '#fff',
  },
  label: {
    fontSize: 12,
    textAlign: 'center',
    color: '#374151',
  },
  addButton: {
    backgroundColor: '#243B6B',
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: 'center',
  },
  addText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
  },
});