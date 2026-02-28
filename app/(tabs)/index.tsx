import { Text } from "@react-navigation/elements";
import React from "react";
import { Image, ScrollView, View, Button } from "react-native";
const logoImag = require("../../assets/images/icon.png");

export default function index() {
  return (
    <View style={{ flex: 1, padding: 60 }}>
      <Button
        title="submit"
        onPress={() => alert("clicked button")}
        color="red"
      />
    </View>
  );
}
