import React from "react";
import { View, Text, StyleSheet, TouchableOpacity, Image } from "react-native";

export default function ResultLayout({ navigation }) {
  return (
    <View style={styles.container}>
      {/* 🔹 نوار پایین سفید */}
      <View style={styles.bottomBar}>
        {/* 🔜 دکمه بعدی */}
        <TouchableOpacity
          style={styles.nextButton}
          onPress={() => navigation.navigate("NextScreen")}
        >
          <Text style={styles.nextText}>بعدی</Text>
          <Image
            source={require("../assets/arrow-right.png")} // عکس فلش سفید
            style={styles.arrowIconWhite}
          />
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    justifyContent: "flex-end",
  },

  /* 🔹 نوار پایین سفید */
  bottomBar: {
    width: "100%",
    height: 88,
    backgroundColor: "#FFFFFF",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 24,
    position: "absolute",
    bottom: 0,
  },
  /* 🔹 دکمه بعدی */
  nextButton: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#FC8FD4",
    width: 361,
    height: 48,
    borderRadius: 20,
    paddingTop: 8,
    paddingRight: 16,
    paddingBottom: 8,
    paddingLeft: 16,
    gap: 8,
  },
  nextText: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "400",
  },

  arrowIconWhite: {
    width: 24,
    height: 24,
    resizeMode: "contain",
  },
});
