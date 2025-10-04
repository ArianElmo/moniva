import React from "react";
import { View, Text, StyleSheet, Image, TouchableOpacity } from "react-native";

export default function FaceOnbordLayout({ navigation }) {
  return (
    <View style={styles.container}>
      {/* 🔹 تصویر اصلی */}
      <Image
        source={require("../assets/employee-scanning-face.png")}
        style={styles.heroImage}
        resizeMode="contain"
      />

      {/* 🔹 متن توضیحات */}
      <Text style={styles.description}>
        لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده
        از طراحان گرافیک است
      </Text>

      {/* 🔹 نوار پایین سفید */}
      <View style={styles.bottomBar}>
        <TouchableOpacity
          style={styles.button}
          onPress={() => navigation.navigate("NextScreen")}
        >
          <Text style={styles.buttonText}>اسکن چهره</Text>
          <Image
            source={require("../assets/arrow-right.png")}
            style={styles.arrowIcon}
          />
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FDE1F0", // بک‌گراند صورتی روشن
    alignItems: "center",
    justifyContent: "flex-start",
    paddingTop: 100, // فاصله از بالا
  },

  heroImage: {
    width: 301,
    height: 301,
    marginBottom: 24, // فاصله بین عکس و متن
  },

  description: {
    width: 255,
    fontSize: 14,
    textAlign: "center",
    fontWeight: "400",
    color: "#000000",
    lineHeight: 24,
    marginBottom: 60, // فاصله از نوار پایین
  },

  /* 🔹 نوار پایین سفید */
  bottomBar: {
    width: "100%",
    height: 88,
    backgroundColor: "#FFFFFF",
    position: "absolute",
    bottom: 0,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 24,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
  },

  button: {
    backgroundColor: "#FC8FD4",
    width: 329,
    height: 44,
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "row",
    gap: 8,
    paddingHorizontal: 16,
  },

  buttonText: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "400",
    textAlign: "center",
  },

  arrowIcon: {
    width: 24,
    height: 24,
    tintColor: "#FFFFFF", // فلش سفید
    resizeMode: "contain",
    marginLeft: 8,
  },
});
