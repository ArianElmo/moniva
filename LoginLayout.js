import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ImageBackground,
  Image,
} from "react-native";

export default function LoginScreen({ navigation }) {
  const [phone, setPhone] = useState("");

  const handleSendCode = () => {
    console.log("شماره وارد شده:", phone);
  };

  return (
    <View style={styles.container}>
      {/* هدر با تصویر پس‌زمینه */}
      <ImageBackground
        source={require("../assets/Phone Register.png")}
        style={styles.headerContainer}
        imageStyle={styles.imageBackground}
      >
        {/* دیگه نیازی به لوگو و متن داخل تصویر نیست
            چون تصویر خودش شامل لوگو و پس‌زمینه است */}
        <Text style={styles.instruction}>شماره همراه خود را وارد نمایید.</Text>

        {/* فیلد شماره تلفن */}
        <TextInput
          style={styles.input}
          placeholder="09123456789"
          keyboardType="phone-pad"
          value={phone}
          onChangeText={setPhone}
          textAlign="center"
        />
      </ImageBackground>

      {/* دکمه‌ها پایین */}
      <View style={styles.bottomButtons}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.backText}>قبلی</Text>
          <Image
            source={require("../assets/arrow-left.png")}
            style={styles.arrowLeft}
          />
        </TouchableOpacity>

        <TouchableOpacity style={styles.sendButton} onPress={handleSendCode}>
          <Text style={styles.sendText}>ارسال کد</Text>
          <Image
            source={require("../assets/arrow-right.png")}
            style={styles.arrowLeft}
          />
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    justifyContent: "space-between",
  },
  headerContainer: {
    width: 393,
    height: 528, // ارتفاع قسمت بالایی
    justifyContent: "flex-end", // عناصر پایین عکس قرار بگیرن
    alignItems: "center",
    paddingBottom: 40, // فاصله از پایین عکس
  },
  imageBackground: {
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
  },
  instruction: {
    fontSize: 16,
    color: "#333333",
    marginBottom: 20,
    textAlign: "center",
    fontWeight: "500",
  },
  input: {
    width: 339,
    height: 67,
    gap: 13,
    backgroundColor: "#ffffff",
    borderRadius: 12,
    fontSize: 18,
    borderColor: "#ffffff",
    borderWidth: 1,
    textAlign: "center",
    // elevation: 3, // سایه برای اندروید
    // shadowColor: "#000", // سایه برای iOS
    // shadowOffset: { width: 0, height: 2 },
    // shadowOpacity: 0.1,
    // shadowRadius: 4,
  },
  bottomButtons: {
    width: 393,
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: 24,
    marginBottom: 20,
  },
  backButton: {
    backgroundColor: "#FBFBFB",
    flexDirection: "row-reverse",
    paddingVertical: 12,
    paddingHorizontal: 28,
    borderRadius: 24,
    gap: 8,
  },
  backText: {
    color: "#333333",
    fontSize: 16,
    marginLeft: 6,
  },
  arrowBack: {
    width: 24,
    height: 24,
    tintColor: "#333333", // رنگ فلش دکمه قبلی
  },
  sendButton: {
    backgroundColor: "#FC8FD4",
    flexDirection: "row", // فلش سمت راست
    justifyContent: "center",
    gap: 8,
    width: 232,
    height: 44,
    paddingVertical: 12,
    paddingHorizontal: 28,
    borderRadius: 20,
    paddingtop: 8,
    paddingBottom: 8,
    paddingRight: 16,
    paddingLeft: 16,
  },
  backText: {
    color: "#333333",
    fontSize: 16,
  },
  sendText: {
    color: "#ffffff",
    fontSize: 14,
    fontWeight: "Regular",
    textAlign: "center",
    gap: 8,
  },
  arrowSend: {
    width: 20,
    height: 20,
    tintColor: "#ffffff", // رنگ سفید برای فلش ارسال کد
  },
});
