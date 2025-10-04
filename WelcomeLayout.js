import React from "react";
import { View, Text, Image, TouchableOpacity, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { LinearGradient } from "expo-linear-gradient";

export default function WelcomeScreen({ navigation }) {
  return (
    <SafeAreaView style={styles.container} edges={["top", "left", "right"]}>
      {/* بک‌گراند گرادیان صورتی به سفید */}
      <LinearGradient
        colors={["#FFD2EB", "#FFFFFF"]}
        start={{ x: 0.5, y: 0 }}
        end={{ x: 0.5, y: 1 }}
        style={styles.gradientBackground}
      >
        {/* متن‌ها */}
        <View style={styles.textWrapper}>
          <Text style={styles.title}>به مونیوا خوش آمدید!</Text>
          <Text style={styles.subtitle}>
            لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ است.
          </Text>
        </View>

        {/* تصویر شخصیت */}
        <Image
          source={require("../assets/girl.png")}
          style={styles.characterImage}
          resizeMode="contain"
        />

        {/* دکمه پایین */}
        <TouchableOpacity
          style={styles.buttonWrapper}
          onPress={() => navigation.navigate("RegisterWarningLayout")}
        >
          <Text style={styles.buttonText}>مشاهده برنامه</Text>
        </TouchableOpacity>
      </LinearGradient>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
  gradientBackground: {
    flex: 1,
    alignItems: "center",
    justifyContent: "flex-end",
    paddingBottom: 40,
  },
  textWrapper: {
    position: "absolute",
    top: 152, // 👈 متن‌ها بالا قرار می‌گیرند
    width: 328,
    height: 114,
    Left: 32,
    alignItems: "center",
    gap: 22,
  },
  title: {
    width: 282,
    height: 36,
    fontSize: 28,
    fontWeight: "700",
    fontStyle: "Bold",
    color: "#333333",
    textAlign: "center",
    marginBottom: 4, // فاصله بین تیتر و متن
  },
  subtitle: {
    width: 282,
    height: 56,
    fontSize: 16,
    fontWeight: "700",
    color: "#333333",
    textAlign: "center",
    lineHeight: 28,
  },
  characterImage: {
    width: 473,
    height: 709,
    top: 256,
    left: -40,
    marginBottom: 100, // 👈 عکس بالاتر از دکمه قرار می‌گیرد
  },
  buttonWrapper: {
    backgroundColor: "#FC8FD4",
    width: "85%",
    paddingVertical: 12,
    borderRadius: 25,
    alignItems: "center",
  },
  buttonText: {
    color: "#ffffff",
    fontSize: 16,
    fontWeight: "600",
  },
});
