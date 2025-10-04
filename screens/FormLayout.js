import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  Image,
  TouchableOpacity,
  ScrollView,
  Modal,
} from "react-native";
import DatePicker from "react-native-modern-datepicker";

export default function FormLayout({ navigation }) {
  //  state برای ورودی‌ها
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    wrist: "",
    height: "",
    birthday: "",
    password: "",
  });

  //  state برای خطا
  const [errors, setErrors] = useState({});
  const [showWarning, setShowWarning] = useState(false);

  // 📌 نمایش مودال تقویم
  const [showDatePicker, setShowDatePicker] = useState(false);

  const handleChange = (field, value) => {
    setForm({ ...form, [field]: value });
    setErrors({ ...errors, [field]: false }); // پاک کردن خطا هنگام تایپ
  };

  const handleSubmit = () => {
    let newErrors = {};
    let hasError = false;

    // بررسی فیلدهای خالی
    Object.keys(form).forEach((key) => {
      if (!form[key]) {
        newErrors[key] = true;
        hasError = true;
      }
    });

    //  بررسی فرمت ایمیل
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (form.email && !emailRegex.test(form.email)) {
      newErrors.email = true; // ایمیل وارد شده ولی فرمتش غلطه
      hasError = true;
    }

    setErrors(newErrors);
    setShowWarning(hasError);

    if (!hasError) {
      navigation.navigate("ResultLayout");
    }
  };

  return (
    <View style={styles.container}>
      {/*  هدر صورتی */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>تکمیل فرم اطلاعات</Text>
        <Text style={styles.headerSubtitle}>
          اطلاعات زیر را دقیق تکمیل نمایید.
        </Text>
      </View>

      {/*  متن هشدار */}
      {showWarning && (
        <Text style={styles.warningText}>موارد خالی را پر کنید.</Text>
      )}

      {/*  فرم ورودی‌ها */}
      <ScrollView contentContainerStyle={styles.form}>
        {/* نام */}
        <View style={styles.inputWrapper}>
          <Image
            source={require("../assets/frame.png")}
            style={styles.inputIcon}
          />
          <TextInput
            placeholder="نام"
            value={form.firstName}
            onChangeText={(text) => handleChange("firstName", text)}
            style={styles.input}
            textAlign="right"
          />
          {errors.firstName && <Text style={styles.star}>*</Text>}
        </View>

        {/* نام خانوادگی */}
        <View style={styles.inputWrapper}>
          <Image
            source={require("../assets/profile-2user.png")}
            style={styles.inputIcon}
          />
          <TextInput
            placeholder="نام خانوادگی"
            value={form.lastName}
            onChangeText={(text) => handleChange("lastName", text)}
            style={styles.input}
            textAlign="right"
          />
          {errors.lastName && <Text style={styles.star}>*</Text>}
        </View>

        {/* ایمیل */}
        <View style={styles.inputWrapper}>
          <Image
            source={require("../assets/email.png")}
            style={styles.inputIcon}
          />
          <TextInput
            placeholder="test@gmail.com"
            value={form.email}
            onChangeText={(text) => handleChange("email", text)}
            style={styles.input}
            textAlign="right"
            keyboardType="email-address"
          />
          {errors.email && <Text style={styles.star}>*</Text>}
        </View>

        {/*  دور مچ دست و قد */}
        <View style={styles.row}>
          {/* دور مچ دست */}
          <View style={[styles.inputWrapper, { flex: 1, marginLeft: 8 }]}>
            <Image
              source={require("../assets/rulers.png")}
              style={styles.inputIcon}
            />
            <TextInput
              placeholder="دور مچ دست (cm)"
              value={form.wrist}
              onChangeText={(text) => handleChange("wrist", text)}
              style={styles.input}
              textAlign="right"
              keyboardType="numeric"
            />
            {errors.wrist && <Text style={styles.star}>*</Text>}
          </View>

          {/* قد */}
          <View style={[styles.inputWrapper, { flex: 1 }]}>
            <Image
              source={require("../assets/ruler.png")}
              style={styles.inputIcon}
            />
            <TextInput
              placeholder="قد"
              value={form.height}
              onChangeText={(text) => handleChange("height", text)}
              style={styles.input}
              textAlign="right"
              keyboardType="numeric"
            />
            {errors.height && <Text style={styles.star}>*</Text>}
          </View>
        </View>

        {/*  تاریخ تولد */}
        <View
          style={[styles.inputWrapper, { justifyContent: "space-between" }]}
        >
          <Image
            source={require("../assets/cake.png")}
            style={styles.inputIcon}
          />
          <TextInput
            placeholder="1375/01/01"
            value={form.birthday}
            editable={false}
            style={[styles.input, { textAlign: "right" }]}
          />
          <TouchableOpacity onPress={() => setShowDatePicker(true)}>
            <Image
              source={require("../assets/calendar-2.png")}
              style={styles.inputIcon}
            />
          </TouchableOpacity>
          {errors.birthday && <Text style={styles.star}>*</Text>}
        </View>

        {/* رمز عبور */}
        <View style={styles.inputWrapper}>
          <Image
            source={require("../assets/key.png")}
            style={styles.inputIcon}
          />
          <TextInput
            placeholder="رمز عبور"
            value={form.password}
            onChangeText={(text) => handleChange("password", text)}
            style={styles.input}
            secureTextEntry
            textAlign="right"
          />
          {errors.password && <Text style={styles.star}>*</Text>}
        </View>
      </ScrollView>

      {/*  دکمه‌ها پایین */}
      <View style={styles.footer}>
        <TouchableOpacity style={styles.prevButton}>
          <Image
            source={require("../assets/arrow-left.png")}
            style={styles.arrowIcon}
          />
          <Text style={styles.prevButtonText}>قبلی</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.nextButton} onPress={handleSubmit}>
          <Text style={styles.nextButtonText}>مشاهده نتیجه تست</Text>
        </TouchableOpacity>
      </View>

      {/* 📌 مودال انتخاب تاریخ */}
      <Modal visible={showDatePicker} transparent={true} animationType="slide">
        <View style={styles.modalContainer}>
          <View style={styles.calendarBox}>
            <TouchableOpacity
              style={styles.closeButton}
              onPress={() => setShowDatePicker(false)}
            >
              <Text style={styles.closeText}>✕</Text>
            </TouchableOpacity>
            <DatePicker
              mode="calendar"
              onSelectedChange={(date) => {
                setForm({ ...form, birthday: date });
                setShowDatePicker(false);
              }}
              options={{
                backgroundColor: "#fff",
                textHeaderColor: "#FC8FD4",
                textDefaultColor: "#333",
                selectedTextColor: "#fff",
                mainColor: "#FC8FD4",
              }}
            />
          </View>
        </View>
      </Modal>
    </View>
  );
}

/*  استایل‌ها */
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#FFFFFF" },
  header: {
    backgroundColor: "#FC8FD4",
    width: "100%",
    height: 213,
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
    alignItems: "flex-end",
    justifyContent: "center",
    paddingHorizontal: 20,
    paddingTop: 20,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: "700",
    color: "#333",
    marginBottom: 12,
  },
  headerSubtitle: { fontSize: 14, fontWeight: "400", color: "#333" },
  warningText: {
    fontSize: 14,
    color: "#EE2F32",
    textAlign: "right",
    marginRight: 20,
    marginTop: 10,
  },
  form: { padding: 20 },
  inputWrapper: {
    flexDirection: "row-reverse",
    alignItems: "center",
    backgroundColor: "#F8F8F8",
    borderRadius: 16,
    paddingHorizontal: 12,
    marginBottom: 16,
    width: "100%",
    height: 50,
    position: "relative",
  },
  inputIcon: { width: 22, height: 22, marginLeft: 8 },
  input: { flex: 1, fontSize: 14, color: "#000" },
  star: {
    position: "absolute",
    left: 10,
    color: "#EE2F32",
    fontSize: 18,
    fontWeight: "700",
  },
  row: { flexDirection: "row", justifyContent: "space-between" },
  footer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  prevButton: {
    flexDirection: "row-reverse",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#FFF",
    borderRadius: 24,
    width: 90,
    height: 44,
    borderWidth: 1,
    borderColor: "#EEE",
  },
  prevButtonText: { fontSize: 14, color: "#333" },
  arrowIcon: { width: 18, height: 18, marginRight: 6, tintColor: "#333" },
  nextButton: {
    backgroundColor: "#FC8FD4",
    borderRadius: 24,
    width: 220,
    height: 44,
    justifyContent: "center",
    alignItems: "center",
  },
  nextButtonText: { fontSize: 14, color: "#FFF", fontWeight: "500" },

  modalContainer: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.4)",
    justifyContent: "center",
    alignItems: "center",
  },
  calendarBox: {
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: 10,
    width: "90%",
  },
  closeButton: { alignSelf: "flex-end", padding: 8 },
  closeText: { fontSize: 18, color: "#FC8FD4", fontWeight: "bold" },
});
