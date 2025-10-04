import * as React from "react";
import { View, Text, Image } from "react-native";
import Header from "../components/Header";

function ChatBotLayout() {
  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
      <Header />
      <Text>چت‌بات</Text>
    </View>
  );
}

export default ChatBotLayout;
