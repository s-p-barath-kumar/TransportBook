import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import colors from '../styles/colors';
import { useSelector } from 'react-redux';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';


export default function Header() {
  const user = useSelector((state) => state.auth.currentUser);

  return (
    <View style={styles.container}>
      <View style={styles.userRow}>
        <View style={styles.avatar}>
          <MaterialCommunityIcons
            name="account"
            size={20}
            color="#374151"
          />
        </View>

        <Text style={styles.user}>{user?.name || 'User'}</Text>
      </View>

      <View style={styles.right}>

        <TouchableOpacity style={styles.helpBtn}>
          <Text style={styles.helpText}>Help</Text>
        </TouchableOpacity>
        <MaterialCommunityIcons
          name="bell-outline"
          size={22}
          color="#374151"
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    backgroundColor: '#fff',
  },
  userRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  avatar: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#E5E7EB',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
  },
  user: {
    fontSize: 16,
    fontWeight: '600',
  },
  right: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  helpBtn: {
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
    marginRight: 12,
  },
  helpText: {
    fontSize: 14,
  },
  bell: {
    fontSize: 18,
  },
});
