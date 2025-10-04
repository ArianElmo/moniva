import * as React from "react";
import { View, Image, TouchableOpacity, StyleSheet, Text } from "react-native";
// import * as styles from "../constants/styles";

export default function CustomHeader() {
  // مثلا اینو میشه از state یا props گرفت
  const notificationCount = 3;

  return (
    <View style={styles.header}>
      {/* سمت چپ: ایکون‌ها */}
      <View style={styles.leftIcons}>
        {/* نوتیف با badge */}
        <TouchableOpacity activeOpacity={0.7} style={styles.iconButton}>
          <View>
            <Image
              source={require("../assets/notification.png")}
              style={styles.icon}
            />
            {notificationCount > 0 && (
              <View style={styles.badge}>
                <Text style={styles.badgeText}>{notificationCount}</Text>
              </View>
            )}
          </View>
        </TouchableOpacity>

        {/* ستاره */}
        <TouchableOpacity style={styles.iconButton}>
          <Image source={require("../assets/star.png")} style={styles.icon} />
        </TouchableOpacity>
      </View>

      {/* سمت راست: لوگو یا عکس پروفایل */}
      <Image source={require("../assets/Logo.png")} style={styles.profile} />
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: "#fff",
    width: 393,
    height: 64,
    top: 116,
  },
  leftIcons: {
    flexDirection: "row",
    alignItems: "center",
  },
  iconButton: {
    padding: 6,
    marginRight: 12,
  },
  icon: {
    width: 24,
    height: 24,
    resizeMode: "contain",
  },
  profile: {
    width: 124,
    height: 37,
    resizeMode: "contain",
  },
  badge: {
    backgroundColor: "#FC8FD4",
    minWidth: 16,
    height: 16,
    borderRadius: 8,
    position: "absolute",
    top: -4,
    right: -6,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 3,
  },
  badgeText: {
    color: "#fff",
    fontSize: 10,
    fontWeight: "bold",
  },
});
