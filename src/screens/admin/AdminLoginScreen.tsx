import React, { useState } from "react";
import { View, Text, TextInput, Pressable, KeyboardAvoidingView, Platform, Alert } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { useAppStore } from "../../state/appStore";
import { RootStackParamList } from "../../navigation/RootNavigator";

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

export default function AdminLoginScreen() {
  const navigation = useNavigation<NavigationProp>();
  const insets = useSafeAreaInsets();
  const setUser = useAppStore((s) => s.setUser);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = () => {
    // Admin credentials
    const ADMIN_EMAIL = "admin@educonnect.com";
    const ADMIN_PASSWORD = "Liberty2025!"; // Same as your MySQL password for easy memory

    if (!email || !password) {
      Alert.alert("Missing Information", "Please enter email and password");
      return;
    }

    if (email.toLowerCase() === ADMIN_EMAIL.toLowerCase() && password === ADMIN_PASSWORD) {
      // Successful admin login
      setUser({
        id: `admin_${Date.now()}`,
        name: "Application Owner",
        email: ADMIN_EMAIL,
        role: "admin",
      });
    } else {
      Alert.alert("Invalid Credentials", "Incorrect email or password. Please try again.");
    }
  };

  const handleBackToOnboarding = () => {
    navigation.goBack();
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      className="flex-1"
    >
      <LinearGradient
        colors={["#7C3AED", "#EC4899"]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={{ flex: 1 }}
      >
        <View style={{ flex: 1, paddingTop: insets.top + 20, paddingBottom: insets.bottom }}>
          <View className="flex-1 px-6">
            {/* Back Button */}
            <Pressable onPress={handleBackToOnboarding} className="mb-8">
              <View className="flex-row items-center">
                <Ionicons name="arrow-back" size={24} color="white" />
                <Text className="text-white text-base ml-2">Back</Text>
              </View>
            </Pressable>

            {/* Header */}
            <View className="items-center mb-12">
              <View className="bg-white/20 p-6 rounded-full mb-6">
                <Ionicons name="shield-checkmark" size={64} color="white" />
              </View>
              <Text className="text-white text-4xl font-bold">Admin Login</Text>
              <Text className="text-white/80 text-lg mt-2">Application Owner Access</Text>
            </View>

            {/* Login Form */}
            <View className="mb-6">
              <Text className="text-white text-lg font-semibold mb-4">Login Credentials</Text>

              {/* Email Input */}
              <View className="bg-white/20 rounded-xl p-4 mb-3">
                <View className="flex-row items-center">
                  <Ionicons name="mail" size={20} color="white" />
                  <TextInput
                    placeholder="Admin Email"
                    placeholderTextColor="rgba(255,255,255,0.6)"
                    value={email}
                    onChangeText={setEmail}
                    keyboardType="email-address"
                    autoCapitalize="none"
                    className="text-white text-base flex-1 ml-3"
                  />
                </View>
              </View>

              {/* Password Input */}
              <View className="bg-white/20 rounded-xl p-4 mb-3">
                <View className="flex-row items-center">
                  <Ionicons name="lock-closed" size={20} color="white" />
                  <TextInput
                    placeholder="Password"
                    placeholderTextColor="rgba(255,255,255,0.6)"
                    value={password}
                    onChangeText={setPassword}
                    secureTextEntry={!showPassword}
                    className="text-white text-base flex-1 ml-3"
                  />
                  <Pressable onPress={() => setShowPassword(!showPassword)}>
                    <Ionicons
                      name={showPassword ? "eye-off" : "eye"}
                      size={20}
                      color="white"
                    />
                  </Pressable>
                </View>
              </View>

              {/* Info Box */}
              <View className="bg-white/10 rounded-xl p-4 mb-6">
                <View className="flex-row items-start">
                  <Ionicons name="information-circle" size={20} color="white" />
                  <Text className="text-white/80 text-sm ml-2 flex-1">
                    Admin access is restricted to the application owner only. Enter your admin credentials to access the dashboard.
                  </Text>
                </View>
              </View>
            </View>

            {/* Login Button */}
            <Pressable
              onPress={handleLogin}
              disabled={!email || !password}
              className="mt-auto"
            >
              <View
                className={`p-5 rounded-2xl ${
                  email && password ? "bg-white" : "bg-white/30"
                }`}
              >
                <View className="flex-row items-center justify-center">
                  <Ionicons
                    name="shield-checkmark"
                    size={24}
                    color={email && password ? "#7C3AED" : "rgba(255,255,255,0.5)"}
                  />
                  <Text
                    className={`text-center text-lg font-bold ml-2 ${
                      email && password ? "text-purple-600" : "text-white/50"
                    }`}
                  >
                    Access Admin Dashboard
                  </Text>
                </View>
              </View>
            </Pressable>

            {/* Help Text */}
            <Text className="text-white/60 text-center text-sm mt-4">
              Forgot credentials? Contact system administrator
            </Text>
          </View>
        </View>
      </LinearGradient>
    </KeyboardAvoidingView>
  );
}
