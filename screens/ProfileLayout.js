import * as React from "react";
import { View, Text, Image } from "react-native";
import Header from "../components/Header";

function ProfileLayout() {
  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
      <Header />
      <Text>حساب من</Text>
    </View>
  );
}
export default ProfileLayout;
