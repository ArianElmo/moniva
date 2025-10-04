import React, { useState } from "react";
import {
  View,
  Text,
  Image,
  StyleSheet,
  TouchableOpacity,
  Platform,
} from "react-native";

export default function OnboardingScreen({ steps, onFinish }) {
  const [currentStep, setCurrentStep] = useState(0);

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      onFinish && onFinish();
    }
  };

  const handlePrev = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  return (
    <View style={styles.container}>
      {/* تصویر و متن بالا */}
      <View style={styles.topContent}>
        <Image
          source={steps[currentStep].image}
          style={styles.image}
          resizeMode="contain"
        />
        <Text style={styles.description}>{steps[currentStep].text}</Text>
      </View>

      {/* باکس سفید پایین */}
      <View style={styles.bottomBox}>
        {/* دایره‌های مراحل */}
        <View style={styles.dotsContainer}>
          {steps.map((_, index) => (
            <View
              key={index}
              style={[styles.dot, currentStep === index && styles.activeDot]}
            />
          ))}
        </View>

        {/* دکمه‌ها */}
        <View style={styles.buttonsRow}>
          {currentStep > 0 && (
            <TouchableOpacity style={styles.prevButton} onPress={handlePrev}>
              <Text style={styles.prevText}>قبلی</Text>
            </TouchableOpacity>
          )}

          <TouchableOpacity style={styles.nextButton} onPress={handleNext}>
            <Text style={styles.nextText}>
              {currentStep === steps.length - 1 ? "مرحله بعدی" : "مرحله بعدی"}
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

/*  استایل */
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFDEF3",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 24,
    width: 393,
    height: 680,
  },
  topContent: {
    flex: 1,
    alignItems: "center",
    justifyContent: "flex-start",
    marginTop: 60,
  },
  image: {
    width: 300,
    height: 409,
    marginBottom: 20,
  },
  description: {
    textAlign: "center",
    fontSize: 14,
    color: "#333",
    width: 280,
    lineHeight: 22,
  },

  /* باکس سفید پایین */
  bottomBox: {
    width: 393,
    height: 88,
    backgroundColor: "#FFF",
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    paddingTop: 16,
    paddingBottom: Platform.OS === "ios" ? 28 : 22,
    paddingHorizontal: 24,
    alignItems: "center",
  },
  dotsContainer: {
    flexDirection: "row",
    justifyContent: "center",
    marginBottom: 16,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginHorizontal: 6,
    backgroundColor: "#E0E0E0",
  },
  activeDot: {
    backgroundColor: "#FC8FD4",
    width: 18,
    borderRadius: 9,
  },
  buttonsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    width: "100%",
  },
  prevButton: {
    backgroundColor: "#FFF",
    borderWidth: 1,
    borderColor: "#CCC",
    borderRadius: 24,
    paddingHorizontal: 20,
    paddingVertical: 10,
  },
  prevText: {
    fontSize: 14,
    color: "#333",
  },
  nextButton: {
    backgroundColor: "#FC8FD4",
    borderRadius: 24,
    paddingHorizontal: 24,
    paddingVertical: 10,
  },
  nextText: {
    fontSize: 14,
    color: "#FFF",
  },
});
