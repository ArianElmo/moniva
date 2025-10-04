import React, { useState, useRef } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context"; // ✅ جایگزین جدید

export default function RegisterWarningLayout() {
  const [otp, setOtp] = useState(["", "", "", ""]);
  const [error, setError] = useState(true);
  const [showOtpBox, setShowOtpBox] = useState(true); // ✅ اضافه شد
  const inputsRef = useRef([]);

  const handleChange = (text, index) => {
    const newOtp = [...otp];
    newOtp[index] = text;
    setOtp(newOtp);

    if (text && index < 3) {
      inputsRef.current[index + 1].focus();
    }
  };

  const handleResend = () => {
    setOtp(["", "", "", ""]);
    setError(false);
    setShowOtpBox(false); // ✅ جعبه کد مخفی می‌شود
    setTimeout(() => {
      setShowOtpBox(true); // ✅ دوباره بعد از یک لحظه ظاهر می‌شود
      inputsRef.current[0].focus(); // فوکوس روی اولین باکس
    }, 200); // کمی تأخیر برای ایجاد انیمیشن ساده
    alert("📩 کد جدید ارسال شد.");
  };

  return (
    <SafeAreaView style={styles.container} edges={["top", "left", "right"]}>
      <View style={styles.pinkBackground}>
        {error && (
          <Text style={styles.errorText}>کد وارد شده اشتباه می‌باشد.</Text>
        )}

        {showOtpBox && ( // ✅ نمایش دوباره جعبه کد
          <View style={styles.otpContainer}>
            {otp.map((digit, index) => (
              <TextInput
                key={index}
                ref={(ref) => (inputsRef.current[index] = ref)}
                style={styles.otpInput}
                keyboardType="numeric"
                maxLength={1}
                value={digit}
                onChangeText={(text) => handleChange(text, index)}
              />
            ))}
          </View>
        )}
      </View>

      <TouchableOpacity onPress={handleResend} style={styles.resendWrapper}>
        <Text style={styles.resendText}>ارسال مجدد</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },
  pinkBackground: {
    backgroundColor: "#FFDEF3",
    width: 393,
    height: 528,
    alignItems: "center",
    justifyContent: "flex-end",
    paddingBottom: 40,
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
  },
  errorText: {
    color: "#EE2F32",
    fontSize: 16,
    fontWeight: 700,
    fontStyle: "bold",
    marginBottom: 15,
  },
  otpContainer: {
    flexDirection: "row-reverse",
    justifyContent: "center",
    marginBottom: 10,
  },
  otpInput: {
    width: 75,
    height: 67,
    backgroundColor: "#FFFFFF",
    marginHorizontal: 8,
    borderRadius: 20,
    textAlign: "center",
    fontSize: 20,
    color: "#000",
    elevation: 2,
    gap: 9,
    paddingTop: 12,
    paddingRight: 21,
    paddingBottom: 16,
    paddingLeft: 21,
  },
  resendWrapper: {
    alignItems: "center",
    marginVertical: 20,
    width: 339,
    height: 26,
    margintop: 558,
    marginLeft: 27,
  },
  resendText: {
    color: "#33B7CE",
    fontSize: 14,
    fontStyle: "Regular",
    fontWeight: 400,
  },
});
