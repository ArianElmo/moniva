import React, { useState, useRef, useEffect } from "react";
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  ImageBackground,
  Image,
} from "react-native";

export default function RegisterLayout({ navigation }) {
  const [code, setCode] = useState(["", "", "", ""]);
  const [timer, setTimer] = useState(27);

  const inputs = [useRef(null), useRef(null), useRef(null), useRef(null)];

  // تایمر
  useEffect(() => {
    let countdown = null;
    if (timer > 0) {
      countdown = setInterval(() => setTimer((prev) => prev - 1), 1000);
    }
    return () => clearInterval(countdown);
  }, [timer]);

  // مدیریت ورود اعداد
  const handleChange = (text, index) => {
    const newCode = [...code];
    newCode[index] = text;
    setCode(newCode);

    if (text && index < 3) {
      inputs[index + 1].current.focus();
    }
  };

  return (
    <View style={styles.container}>
      {/* هدر */}
      <ImageBackground
        source={require("../assets/Phone Register.png")}
        style={styles.headerContainer}
        imageStyle={styles.imageBackground}
      >
        <Text style={styles.instruction}>کد ارسال شده را وارد نمایید.</Text>

        {/* فیلدهای OTP */}
        <View style={styles.otpContainer}>
          {code.map((digit, index) => (
            <TextInput
              key={index}
              ref={inputs[index]}
              style={styles.otpInput}
              keyboardType="numeric"
              maxLength={1}
              value={digit}
              onChangeText={(text) => handleChange(text, index)}
              textAlign="center"
            />
          ))}
        </View>
      </ImageBackground>

      {/* ارسال مجدد کد */}
      <TouchableOpacity
        style={styles.resendContainer}
        disabled={timer > 0}
        onPress={() => setTimer(27)}
      >
        <Text style={styles.resendText}>
          {timer > 0 ? `ارسال مجدد کد در ${timer} ثانیه` : "ارسال مجدد کد"}
        </Text>
      </TouchableOpacity>

      {/* سه نقطه پایین صفحه */}
      <View style={styles.dotsContainer}>
        <Image
          source={require("../assets/loading.png")}
          style={styles.dotsImage}
          resizeMode="contain"
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
  headerContainer: {
    width: 393,
    height: 528,
    justifyContent: "flex-end",
    alignItems: "center",
    paddingBottom: 60,
  },
  imageBackground: {
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
  },
  instruction: {
    fontSize: 16,
    color: "#333333",
    marginBottom: 24,
    fontWeight: "500",
  },
  otpContainer: {
    flexDirection: "row",
    justifyContent: "center",
    gap: 20,
    marginBottom: 16,
  },
  otpInput: {
    width: 56,
    height: 56,
    backgroundColor: "#fff",
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#eee",
    fontSize: 20,
    fontWeight: "600",
    color: "#333333",
    elevation: 2,
  },
  resendContainer: {
    marginTop: 16,
    alignItems: "center",
  },
  resendText: {
    fontSize: 14,
    color: "#333333",
    textAlign: "center",
  },
  dotsContainer: {
    position: "absolute",
    bottom: 24,
    left: 0,
    right: 0,
    alignItems: "center",
  },
  dotsImage: {
    width: 44,
    height: 12,
    gap: 8,
  },
});
