import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  LayoutAnimation,
  Platform,
  UIManager,
} from 'react-native';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';

if (Platform.OS === 'android') {
  UIManager.setLayoutAnimationEnabledExperimental(true);
}

export default function AccordionSection({ title, items }) {
  const [open, setOpen] = useState(false);

  const toggle = () => {
    LayoutAnimation.easeInEaseOut();
    setOpen(!open);
  };

  return (
    <View style={styles.wrapper}>
      {/* Header Button */}
      <TouchableOpacity style={styles.header} onPress={toggle}>
        <Text style={styles.title}>{title}</Text>
           <MaterialCommunityIcons
          name={open ? 'chevron-up' : 'chevron-right'}
          size={24}
          color="#9CA3AF"
        />
      </TouchableOpacity>

      {/* Body */}
      {open && (
        <View>
          <View style={styles.row}>
            {items.map((item, index) => (
              <View key={index} style={styles.item}>
                <Text style={styles.icon}>{item.icon}</Text>
                <Text style={styles.label}>{item.label}</Text>
              </View>
            ))}
          </View>

          <TouchableOpacity onPress={toggle} style={{backgroundColor: '#E5E7EB' }}>
            <Text style={styles.viewLess}>View Less</Text>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    marginHorizontal: 16,
    marginBottom: 10,
    backgroundColor: '#fff',
    borderRadius: 12,
    overflow: 'hidden',
     /* Border */
    borderWidth: 1,
    borderColor: '#E5E7EB',

  },
  header: {
    padding: 12,
    paddingHorizontal: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  title: {
    fontSize: 15,
    fontWeight: '500',
  },
  arrow: {
    fontSize: 22,
    color: '#9CA3AF',
  },

  row: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    paddingBottom: 16,
    justifyContent: 'space-between',
  },
  item: {
    width: '25%',
    alignItems: 'center',
  },
  icon: {
    fontSize: 22,
    marginBottom: 6,
  },
  label: {
    fontSize: 12,
    textAlign: 'center',
  },
  viewLess: {
    textAlign: 'center',
    margin: 6,
    fontSize: 12,
    color: '#6B7280',
  },
});
