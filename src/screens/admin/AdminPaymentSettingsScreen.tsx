import React, { useState } from "react";
import {
  View,
  Text,
  ScrollView,
  Pressable,
  TextInput,
  Platform,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { RootStackParamList } from "../../navigation/RootNavigator";
import WebContainer from "../../components/WebContainer";

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

export default function AdminPaymentSettingsScreen() {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation<NavigationProp>();

  const [defaultFee, setDefaultFee] = useState("50.00");
  const [showSaved, setShowSaved] = useState(false);

  const handleSave = () => {
    // In production, this would save to backend/database
    setShowSaved(true);
    setTimeout(() => setShowSaved(false), 2000);
  };

  return (
    <View className="flex-1 bg-gray-50" style={{ paddingTop: Platform.OS === "web" ? 0 : insets.top }}>
      {/* Header */}
      <View className="bg-purple-600 px-6 md:px-12 py-6">
        <WebContainer maxWidth="2xl">
          <View className="flex-row items-center">
            <Pressable onPress={() => navigation.goBack()} className="mr-4">
              <Ionicons name="arrow-back" size={24} color="white" />
            </Pressable>
            <View className="flex-1">
              <Text className="text-white text-2xl md:text-3xl font-bold">
                Payment Settings
              </Text>
              <Text className="text-white/80 text-sm mt-1">
                Configure platform fees for teachers
              </Text>
            </View>
          </View>
        </WebContainer>
      </View>

      <ScrollView className="flex-1">
        <WebContainer maxWidth="2xl">
          <View className="px-6 md:px-12 py-6">
            {/* Default Fee Setting */}
            <View className="bg-white p-6 rounded-2xl border border-gray-200 mb-6">
              <View className="flex-row items-center mb-4">
                <View className="bg-purple-100 p-3 rounded-full mr-3">
                  <Ionicons name="cash-outline" size={24} color="#7C3AED" />
                </View>
                <View className="flex-1">
                  <Text className="text-gray-900 text-lg font-bold">
                    Default Platform Fee
                  </Text>
                  <Text className="text-gray-600 text-sm mt-1">
                    Fee charged to teachers per course
                  </Text>
                </View>
              </View>

              <View className="bg-gray-50 rounded-xl p-4 mb-4">
                <Text className="text-gray-700 text-sm font-semibold mb-2">
                  Fee Amount (USD)
                </Text>
                <View className="bg-white rounded-xl p-4 border border-gray-300 flex-row items-center">
                  <Text className="text-gray-600 text-xl mr-2">$</Text>
                  <TextInput
                    value={defaultFee}
                    onChangeText={setDefaultFee}
                    keyboardType="decimal-pad"
                    placeholder="0.00"
                    className="text-gray-900 text-xl font-bold flex-1"
                  />
                </View>
              </View>

              <View className="bg-blue-50 p-4 rounded-xl mb-4">
                <View className="flex-row items-start">
                  <Ionicons name="information-circle" size={20} color="#2563EB" />
                  <View className="flex-1 ml-2">
                    <Text className="text-blue-900 text-sm font-semibold">
                      How it works
                    </Text>
                    <Text className="text-blue-800 text-sm mt-1 leading-5">
                      Teachers must pay this fee per course they create. You can track and manage payments in the Payment Dashboard.
                    </Text>
                  </View>
                </View>
              </View>

              <Pressable onPress={handleSave}>
                <View className="bg-purple-600 py-4 px-6 rounded-xl">
                  <Text className="text-white text-center font-bold text-base">
                    Save Settings
                  </Text>
                </View>
              </Pressable>

              {showSaved && (
                <View className="mt-3 bg-green-50 p-3 rounded-xl flex-row items-center justify-center">
                  <Ionicons name="checkmark-circle" size={20} color="#059669" />
                  <Text className="text-green-700 font-semibold ml-2">
                    Settings saved successfully
                  </Text>
                </View>
              )}
            </View>

            {/* Payment Info */}
            <View className="bg-white p-6 rounded-2xl border border-gray-200">
              <Text className="text-gray-900 text-lg font-bold mb-3">
                Payment Information
              </Text>

              <View className="space-y-3">
                <View className="bg-gray-50 p-4 rounded-xl">
                  <Text className="text-gray-700 font-semibold mb-1">
                    Payment Collection
                  </Text>
                  <Text className="text-gray-600 text-sm">
                    Teachers can pay via the teacher dashboard. All payments are tracked in the admin dashboard.
                  </Text>
                </View>

                <View className="bg-gray-50 p-4 rounded-xl">
                  <Text className="text-gray-700 font-semibold mb-1">
                    Payment Status
                  </Text>
                  <Text className="text-gray-600 text-sm">
                    Each course shows payment status. Teachers with unpaid fees will see a payment prompt.
                  </Text>
                </View>

                <View className="bg-gray-50 p-4 rounded-xl">
                  <Text className="text-gray-700 font-semibold mb-1">
                    Revenue Tracking
                  </Text>
                  <Text className="text-gray-600 text-sm">
                    View total platform revenue and individual teacher payments in the Payment Dashboard.
                  </Text>
                </View>
              </View>
            </View>
          </View>
        </WebContainer>
      </ScrollView>
    </View>
  );
}
