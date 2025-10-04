// import React from "react";
// import {
//   View,
//   Text,
//   StyleSheet,
//   Image,
//   TouchableOpacity,
//   ScrollView,
// } from "react-native";

// export default function HomeLayout({ navigation }) {
//   const notificationCount = 3;

//   return (
//     <View style={styles.container}>
//       {/* 🔹 هدر صورتی */}
//       <View style={styles.header}>
//         {/* آیکون‌های سمت چپ */}
//         <View style={styles.leftIcons}>
//           {/* نوتیفیکیشن */}
//           <TouchableOpacity style={styles.iconButton}>
//             <Image
//               source={require("../assets/notification.png")}
//               style={styles.icon}
//             />
//             {notificationCount > 0 && (
//               <View style={styles.badge}>
//                 <Text style={styles.badgeText}>{notificationCount}</Text>
//               </View>
//             )}
//           </TouchableOpacity>

//           {/* ستاره */}
//           <TouchableOpacity style={styles.iconButton}>
//             <Image source={require("../assets/star.png")} style={styles.icon} />
//           </TouchableOpacity>
//         </View>

//         {/* لوگوی مونیوا سمت راست */}
//         <Image source={require("../assets/Logo.png")} style={styles.logo} />
//       </View>

//       {/* 🔹 محتوای اصلی */}
//       <ScrollView contentContainerStyle={styles.content}>
//         {/* باکس سفید زیر هدر */}
//         <View style={styles.bannerBox}></View>

//         {/* کارت‌ها */}
//         <View style={styles.grid}>
//           {/* ردیاب قاعدگی */}
//           <TouchableOpacity
//             style={[styles.cardSmall, { backgroundColor: "#FFE5E9" }]}
//           >
//             <Image
//               source={require("../assets/calendar.png")}
//               style={styles.cardImageSmall}
//               resizeMode="contain"
//             />
//             <Text style={styles.cardText}>ردیاب قاعدگی</Text>
//           </TouchableOpacity>

//           {/* چت با هوش مصنوعی */}
//           <TouchableOpacity
//             style={[styles.cardLarge, { backgroundColor: "#E1D8FF" }]}
//           >
//             <Image
//               source={require("../assets/chat.png")}
//               style={styles.cardImageLarge}
//               resizeMode="contain"
//             />
//             <Text style={styles.cardText}>چت با هوش مصنوعی</Text>
//           </TouchableOpacity>

//           {/* تخمک‌گذاری */}
//           <TouchableOpacity
//             style={[styles.cardSmall, { backgroundColor: "#FFD1DC" }]}
//           >
//             <Image
//               source={require("../assets/test.png")}
//               style={styles.cardImageSmall}
//               resizeMode="contain"
//             />
//             <Text style={styles.cardText}>تخمک‌گذاری</Text>
//           </TouchableOpacity>

//           {/* مشاهده شرح حال */}
//           <TouchableOpacity
//             style={[styles.cardLarge, { backgroundColor: "#D1E6FF" }]}
//           >
//             <Image
//               source={require("../assets/report.png")}
//               style={styles.cardImageLarge}
//               resizeMode="contain"
//             />
//             <Text style={styles.cardText}>مشاهده شرح حال</Text>
//           </TouchableOpacity>

//           {/* ردیاب بارداری */}
//           <TouchableOpacity
//             style={[styles.cardSmall, { backgroundColor: "#FFEAE0" }]}
//           >
//             <Image
//               source={require("../assets/pregnant.png")}
//               style={styles.cardImageSmall}
//               resizeMode="contain"
//             />
//             <Text style={styles.cardText}>ردیاب بارداری</Text>
//           </TouchableOpacity>
//         </View>
//       </ScrollView>
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: "#FFFFFF",
//   },

//   /*  هدر */
//   header: {
//     backgroundColor: "#FFD2EB",
//     width: 393,
//     height: 152,
//     flexDirection: "row",
//     alignItems: "flex-end",
//     justifyContent: "space-between",
//     paddingVertical: 20,
//     paddingBottom: 12,
//     borderBottomLeftRadius: 20,
//     borderBottomRightRadius: 20,
//   },
//   leftIcons: {
//     flexDirection: "row",
//     alignItems: "center",
//     gap: 16,
//   },
//   iconButton: {
//     padding: 4,
//     position: "relative",
//   },
//   icon: {
//     width: 24,
//     height: 24,
//     resizeMode: "contain",
//   },
//   logo: {
//     width: 120,
//     height: 36,
//     resizeMode: "contain",
//   },
//   badge: {
//     backgroundColor: "#FC8FD4",
//     minWidth: 15,
//     height: 15,
//     borderRadius: 8,
//     position: "absolute",
//     top: -1,
//     right: 1,
//     justifyContent: "center",
//     alignItems: "center",
//     paddingHorizontal: 3,
//   },
//   badgeText: {
//     color: "#fff",
//     fontSize: 10,
//     fontWeight: "bold",
//   },

//   /*  محتوا */
//   content: {
//     alignItems: "center",
//     paddingVertical: 16,
//   },
//   bannerBox: {
//     width: 361,
//     height: 172,
//     backgroundColor: "#F7F5F5",
//     borderRadius: 20,
//     marginBottom: 20,
//     marginTop: 10,
//   },

//   /*  کارت‌ها */
//   grid: {
//     width: "90%",
//     flexDirection: "row",
//     flexWrap: "wrap",
//     justifyContent: "space-between",
//   },

//   /* کارت بزرگ */
//   cardLarge: {
//     width: 154,
//     height: 183,
//     borderRadius: 20,
//     alignItems: "center",
//     justifyContent: "flex-start",
//     paddingVertical: 12,
//     marginBottom: 16,
//   },

//   /* کارت کوچک */
//   cardSmall: {
//     width: 154,
//     height: 115,
//     borderRadius: 20,
//     alignItems: "center",
//     justifyContent: "flex-start",
//     // paddingVertical: 12,
//     // marginBottom: 16,
//   },
//   cardImageLarge: {
//     position: "absolute",
//     bottom: -55,
//     left: -25,
//     width: 163,
//     height: 163,
//     marginBottom: 8,
//   },
//   cardImageSmall: {
//     position: "absolute",
//     bottom: -25,
//     left: 5,
//     width: 97,
//     height: 97,
//     marginBottom: 8,
//   },
//   cardText: {
//     fontSize: 14,
//     fontWeight: "400",
//     textAlign: "center",
//     color: "#333333",
//   },
// });

import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  ScrollView,
  Modal,
} from "react-native";

export default function HomeLayout({ navigation }) {
  const notificationCount = 3;

  // 🔹 حالت مودال
  const [showWelcomeModal, setShowWelcomeModal] = useState(false);

  useEffect(() => {
    // وقتی برای اولین بار وارد شد
    setShowWelcomeModal(true);
  }, []);

  return (
    <View style={styles.container}>
      {/* 🔹 هدر صورتی */}
      <View style={styles.header}>
        <View style={styles.leftIcons}>
          <TouchableOpacity style={styles.iconButton}>
            <Image
              source={require("../assets/notification.png")}
              style={styles.icon}
            />
            {notificationCount > 0 && (
              <View style={styles.badge}>
                <Text style={styles.badgeText}>{notificationCount}</Text>
              </View>
            )}
          </TouchableOpacity>

          <TouchableOpacity style={styles.iconButton}>
            <Image source={require("../assets/star.png")} style={styles.icon} />
          </TouchableOpacity>
        </View>

        <Image source={require("../assets/Logo.png")} style={styles.logo} />
      </View>

      {/* 🔹 محتوای اصلی */}
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.bannerBox}></View>

        <View style={styles.grid}>
          <TouchableOpacity
            style={[styles.cardSmall, { backgroundColor: "#FFE5E9" }]}
          >
            <Image
              source={require("../assets/calendar.png")}
              style={styles.cardImageSmall}
              resizeMode="contain"
            />
            <Text style={styles.cardText}>ردیاب قاعدگی</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.cardLarge, { backgroundColor: "#E1D8FF" }]}
          >
            <Image
              source={require("../assets/chat.png")}
              style={styles.cardImageLarge}
              resizeMode="contain"
            />
            <Text style={styles.cardText}>چت با هوش مصنوعی</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.cardSmall, { backgroundColor: "#FFD1DC" }]}
          >
            <Image
              source={require("../assets/test.png")}
              style={styles.cardImageSmall}
              resizeMode="contain"
            />
            <Text style={styles.cardText}>تخمک‌گذاری</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.cardLarge, { backgroundColor: "#D1E6FF" }]}
          >
            <Image
              source={require("../assets/report.png")}
              style={styles.cardImageLarge}
              resizeMode="contain"
            />
            <Text style={styles.cardText}>مشاهده شرح حال</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.cardSmall, { backgroundColor: "#FFEAE0" }]}
          >
            <Image
              source={require("../assets/pregnant.png")}
              style={styles.cardImageSmall}
              resizeMode="contain"
            />
            <Text style={styles.cardText}>ردیاب بارداری</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>

      {/* 🔹 مودال خوشامدگویی */}
      <Modal visible={showWelcomeModal} transparent animationType="fade">
        <View style={styles.modalOverlay}>
          <View style={styles.modalBox}>
            {/* دکمه بستن */}
            <TouchableOpacity
              style={styles.closeButton}
              onPress={() => setShowWelcomeModal(false)}
            >
              <Text style={{ fontSize: 18, color: "#666" }}>✕</Text>
            </TouchableOpacity>

            <Text style={styles.modalTitle}>پیام مونیوا به شما!</Text>
            <Text style={styles.modalText}>
              مونیوا فقط یک اپلیکیشن برای ردیابی دوران قاعدگی یا بارداری نیست.
              اینجا قراره با شناختی که از شما به‌دست میاریم کمکتون کنیم چرخه‌های
              قاعدگی و بارداری رو راحت‌تر سپری کنید و توصیه‌های مفیدی برای این
              مدت به شما ارائه بدیم. امیدواریم درک کنیم و دوست شما باشیم.
            </Text>
            <Text style={styles.modalFooter}>دوست روزهای سخت شما </Text>
            <Text style={styles.moniwaText}>مونیوا</Text>
          </View>
        </View>
      </Modal>
    </View>
  );
}

/* 🎨 استایل‌ها */
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },
  header: {
    backgroundColor: "#FFD2EB",
    width: 393,
    height: 152,
    flexDirection: "row",
    alignItems: "flex-end",
    justifyContent: "space-between",
    paddingVertical: 20,
    paddingBottom: 12,
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
  },
  leftIcons: {
    flexDirection: "row",
    alignItems: "center",
    gap: 16,
  },
  iconButton: {
    padding: 4,
    position: "relative",
  },
  icon: {
    width: 24,
    height: 24,
  },
  logo: {
    width: 120,
    height: 36,
    resizeMode: "contain",
  },
  badge: {
    backgroundColor: "#FC8FD4",
    minWidth: 15,
    height: 15,
    borderRadius: 8,
    position: "absolute",
    top: -1,
    right: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 3,
  },
  badgeText: {
    color: "#fff",
    fontSize: 10,
    fontWeight: "bold",
  },
  content: {
    alignItems: "center",
    paddingVertical: 16,
  },
  bannerBox: {
    width: 361,
    height: 172,
    backgroundColor: "#F7F5F5",
    borderRadius: 20,
    marginBottom: 20,
    marginTop: 10,
  },
  grid: {
    width: "90%",
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },
  cardLarge: {
    width: 154,
    height: 183,
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "flex-start",
    paddingVertical: 12,
    marginBottom: 16,
  },
  cardSmall: {
    width: 154,
    height: 115,
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "flex-start",
  },
  cardImageLarge: {
    position: "absolute",
    bottom: -55,
    left: -25,
    width: 163,
    height: 163,
  },
  cardImageSmall: {
    position: "absolute",
    bottom: -25,
    left: 5,
    width: 97,
    height: 97,
  },
  cardText: {
    fontSize: 14,
    fontWeight: "400",
    textAlign: "center",
    color: "#333333",
  },

  /*  مودال */
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.3)",
    justifyContent: "center",
    alignItems: "center",
  },
  modalBox: {
    width: 295,
    height: 345,
    backgroundColor: "#FFF",
    borderRadius: 20,
    padding: 20,
    alignItems: "center",
    position: "relative",
  },
  closeButton: {
    position: "absolute",
    top: 10,
    right: 10,
  },
  modalTitle: {
    width: 203.71,
    height: 36,
    fontSize: 20,
    fontWeight: "700",
    fontStyle: "bold",
    Lineheight: 36,
    color: "#FC8FD4",
    marginBottom: 10,
    textAlign: "center",
  },
  modalText: {
    width: 215,
    height: 154,
    fontSize: 12,
    fontStyle: "Regular",
    Lineheight: 22,
    color: "#333333",
    textAlign: "center",
    fontWeight: "400",
  },
  modalFooter: {
    fontSize: 10,
    width: 181,
    height: 20,
    Lineheight: 20,
    fontStyle: "Regular",
    color: "#86939F",
    textAlign: "center",
    fontWeight: "400",
  },
  moniwaText: {
    width: 181,
    height: 24,
    fontSize: 12,
    color: "#FC8FD4",
    marginTop: 8,
    textAlign: "center",
    fontWeight: "700",
    fontStyle: "bold",
    Lineheight: 24,
  },
});
