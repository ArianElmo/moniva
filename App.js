import * as React from "react";
import { View, Image } from "react-native";
import { NavigationContainer } from "@react-navigation/native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";

import * as styles from "./constants/styles";

import HomeLayout from "./screens/HomeLayout";
import ProfileLayout from "./screens/ProfileLayout";
import MessagesLayout from "./screens/MessagesLayout";
import ChatBotLayout from "./screens/ChatBotLayout";
import Header from "./components/Header";
import LoginLayout from "./screens/LoginLayout";
import RegisterLayout from "./screens/RegisterLayout";
import RegisterWarningLayout from "./screens/RegisterWarningLayout";
import WelcomeLayout from "./screens/WelcomeLayout";
import FaceOnbordLayout from "./screens/FaceOnbordLayout";
import FormLayout from "./screens/FormLayout";
import ResultLayout from "./screens/ResultLayout";
import OnboardingScreen from "./screens/OnboardingLayout";

const Tab = createBottomTabNavigator();

function ProfileScreen() {
  return <ProfileLayout />;
}

function MessagesScreen() {
  return <MessagesLayout />;
}

function ChatBotScreen() {
  return <ChatBotLayout />;
}

function HomeScreen() {
  return <HomeLayout />;
}

// 🔹 تب‌های اصلی اپ
function MyTabs() {
  const newMessage = true;
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarIcon: ({ focused, size }) => {
          let iconSource;

          if (route.name === "Profile") {
            iconSource = require("./assets/frame.png");
          } else if (route.name === "Messages") {
            iconSource = require("./assets/sms.png");
          } else if (route.name === "ChatBot") {
            iconSource = require("./assets/message-text.png");
          } else if (route.name === "Home") {
            iconSource = require("./assets/graph.png");
          }

          return (
            <View>
              {newMessage && route.name === "ChatBot" ? (
                <View
                  style={{
                    backgroundColor: styles.primary,
                    width: 10,
                    height: 10,
                    borderRadius: 5,
                    position: "absolute",
                    top: -3,
                    right: -3,
                    zIndex: 2,
                  }}
                />
              ) : null}
              <Image
                source={iconSource}
                style={{
                  width: size,
                  height: size,
                  tintColor: focused ? "#FC8FD4" : "#86939F",
                }}
                resizeMode="contain"
              />
            </View>
          );
        },
        tabBarActiveTintColor: "#FC8FD4",
        tabBarInactiveTintColor: "#86939F",
        tabBarLabelStyle: { fontSize: 12 },
      })}
    >
      <Tab.Screen
        name="Profile"
        component={ProfileScreen}
        options={{ title: "حساب من" }}
      />
      <Tab.Screen
        name="Messages"
        component={MessagesScreen}
        options={{ title: "پیام‌ها" }}
      />
      <Tab.Screen
        name="ChatBot"
        component={ChatBotScreen}
        options={{ title: "چت‌بات" }}
      />
      <Tab.Screen
        name="Home"
        component={HomeScreen}
        options={{ title: "صفحه اصلی" }}
      />
    </Tab.Navigator>
  );
}

// 🔹 داده اسلایدهای Onboarding
const steps = [
  {
    image: require("./assets/onboard1.png"),
    text: "لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است.",
  },
  {
    image: require("./assets/onboard2.png"),
    text: "لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است.",
  },
  {
    image: require("./assets/onboard3.png"),
    text: "لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است.",
  },
];

export default function App() {
  return <FormLayout />;
  const [showOnboarding, setShowOnboarding] = React.useState(true);
  return (
    <NavigationContainer>
      {showOnboarding ? (
        <OnboardingScreen
          steps={steps}
          onFinish={() => setShowOnboarding(false)}
        />
      ) : (
        <MyTabs />
      )}
    </NavigationContainer>
  );
  // export default function App() {
  //   return <OnboardingScreen />;
  //   return ( <NavigationContainer>
  //     <MyTabs />
  //      </NavigationContainer> ); }
}
