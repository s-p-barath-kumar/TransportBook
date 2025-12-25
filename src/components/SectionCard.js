import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import colors from '../styles/colors';

export default function SectionCard({ title, items }) {
  return (
    <View style={styles.card}>
      <Text style={styles.title}>{title}</Text>

      <View style={styles.row}>
        {items.map((item, index) => (
          <View key={index} style={styles.item}>
            <Text style={styles.icon}>{item.icon}</Text>
            <Text style={styles.label}>{item.label}</Text>
          </View>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.card,
    marginHorizontal: 16,
    marginBottom: 16,
    borderRadius: 12,
    padding: 16,
  },

  title: {
    fontWeight: '600',
    marginBottom: 12,
  },

  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },

  item: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 14,
    marginHorizontal: 8,
    backgroundColor: '#fff',
    borderRadius: 10,

    /* Border */
    borderWidth: 1,
    borderColor: '#E5E7EB',

    /* iOS Shadow */
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,

    /* Android Shadow */
    elevation: 3,
  },

  icon: {
    fontSize: 22,
    marginBottom: 6,
  },

  label: {
    fontSize: 12,
    textAlign: 'center',
    color: colors.textDark,
  },

  viewLess: {
    textAlign: 'center',
    marginTop: 12,
    color: colors.textLight,
    fontSize: 12,
  },
});
