import React, { useState } from "react";
import { View, Button } from "react-native";
import DateTimePicker from "@react-native-community/datetimepicker";

export default function SelectDateScreen({ navigation, route }) {
  const { onSelect } = route.params;
  const [date, setDate] = useState(new Date());

  return (
    <View style={{ flex: 1, justifyContent: "center" }}>
      <DateTimePicker
        value={date}
        mode="date"
        onChange={(e, selectedDate) => setDate(selectedDate)}
      />

      <Button
        title="Done"
        onPress={() => {
          onSelect(date.toDateString());
          navigation.goBack();
        }}
      />
    </View>
  );
}
