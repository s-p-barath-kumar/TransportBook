import React from 'react';
import { ScrollView, StyleSheet } from 'react-native';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import Header from '../components/Header';
import DashboardCard from '../components/DashboardCard';
import AccordionSection from '../components/AccordionSection';
import { useNavigation } from '@react-navigation/native';
import { SCREENS } from '../constants/screens';
import colors from '../styles/colors';
import { useSelector } from 'react-redux';

export default function DashboardScreen() {
  const navigation = useNavigation();
  const trips = useSelector((state) => state.trip.trips);

  const handleActionPress = (item) => {
    if (item.label === 'My Trips') {
      navigation.navigate(SCREENS.MY_TRIPS);
    }
  };

  const totalBalance = trips.reduce((sum, trip) => {
    const charges = trip.charges?.reduce((s, c) => s + c.amount, 0) || 0;
    const payments = trip.payments?.reduce((s, p) => s + p.amount, 0) || 0;
    return sum + (charges - payments);
  }, 0);

  return (
    <ScrollView style={styles.container}>
      <Header />

      <DashboardCard
        title="Total Party Balance"
        amount={`₹${totalBalance}`}
        actions={[
          {
            icon: <MaterialCommunityIcons name="truck" size={20} color="#fff" />,
            label: 'My Trips',
            bgColor: '#3B5BA9',
          },
          {
            icon: <MaterialCommunityIcons name="book-open-page-variant" size={20} color="#fff" />,
            label: 'Party Khata',
            bgColor: '#22C55E',
          },
          {
            icon: <MaterialCommunityIcons name="chart-bar" size={20} color="#fff" />,
            label: 'Balance Report',
            bgColor: '#F59E0B',
          },
        ]}
        onAddPress={() => navigation.navigate(SCREENS.ADD_TRIP)}
        onActionPress={handleActionPress}
      />

      <AccordionSection
        title="Party"
        items={[
          { icon: <MaterialCommunityIcons name="map-marker" size={18} />, label: 'Unpaid Trips' },
          { icon: <MaterialCommunityIcons name="file-document" size={18} />, label: 'Digital Invoice' },
          { icon: <MaterialCommunityIcons name="bell" size={18} />, label: 'Collection Reminders' },
        ]}
      />

      <AccordionSection
        title="Truck Supplier"
        items={[
          { icon: <MaterialCommunityIcons name="book-open-page-variant" size={18} />, label: 'Supplier Khata' },
          { icon: <MaterialCommunityIcons name="chart-bar" size={18} />, label: 'Supplier Reports' },
          { icon: <MaterialCommunityIcons name="file-document-box" size={18} />, label: 'POD Due Trips' },
        ]}
      />

      <AccordionSection
        title="Driver, Expenses & More"
        items={[
          { icon: <MaterialCommunityIcons name="account-tie" size={18} />, label: 'Driver Khata' },
          { icon: <MaterialCommunityIcons name="store" size={18} />, label: 'Shop Khata' },
          { icon: <MaterialCommunityIcons name="cash" size={18} />, label: 'My Expenses' },
        ]}
      />

      <AccordionSection
        title="TPay"
        items={[{ icon: <MaterialCommunityIcons name="history" size={18} />, label: 'History' }]}
      />

      <AccordionSection
        title="Reports"
        items={[{ icon: <MaterialCommunityIcons name="chart-line" size={18} />, label: 'Business Report' }]}
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.background,
    flex: 1,
  },
});
