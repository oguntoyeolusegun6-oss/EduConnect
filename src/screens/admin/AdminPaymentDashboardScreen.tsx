import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  ScrollView,
  Pressable,
  RefreshControl,
  Platform,
  Clipboard,
  Alert,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { RootStackParamList } from "../../navigation/RootNavigator";
import { useAppStore } from "../../state/appStore";
import WebContainer from "../../components/WebContainer";

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

interface PaymentStats {
  totalRevenue: number;
  paidCourses: number;
  unpaidCourses: number;
  courses: any[];
}

export default function AdminPaymentDashboardScreen() {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation<NavigationProp>();

  // Get courses from local state
  const courses = useAppStore((s) => s.courses);
  const updateCourse = useAppStore((s) => s.updateCourse);

  const [refreshing, setRefreshing] = useState(false);

  const calculateStats = (): PaymentStats => {
    let totalRevenue = 0;
    let paidCount = 0;
    let unpaidCount = 0;

    courses.forEach((course) => {
      if (course.platformFeeStatus === "paid") {
        totalRevenue += course.platformFee || 0;
        paidCount++;
      } else {
        unpaidCount++;
      }
    });

    // Sort by created date
    const sortedCourses = [...courses].sort(
      (a, b) => (b.createdAt || 0) - (a.createdAt || 0)
    );

    return {
      totalRevenue,
      paidCourses: paidCount,
      unpaidCourses: unpaidCount,
      courses: sortedCourses,
    };
  };

  const [stats, setStats] = useState<PaymentStats>(calculateStats());

  useEffect(() => {
    setStats(calculateStats());
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [courses]);

  const onRefresh = async () => {
    setRefreshing(true);
    setStats(calculateStats());
    setRefreshing(false);
  };

  const markAsPaid = (courseId: string) => {
    updateCourse(courseId, {
      platformFeeStatus: "paid",
      platformFeePaidAt: Date.now(),
    });
  };

  const markAsUnpaid = (courseId: string) => {
    updateCourse(courseId, {
      platformFeeStatus: "unpaid",
      platformFeePaidAt: undefined,
    });
  };

  const formatDate = (timestamp?: number) => {
    if (!timestamp) return "N/A";
    return new Date(timestamp).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };

  const copyToClipboard = (text: string, label: string) => {
    Clipboard.setString(text);
    Alert.alert("Copied!", `${label} copied to clipboard`);
  };

  return (
    <View className="flex-1 bg-gray-50" style={{ paddingTop: Platform.OS === "web" ? 0 : insets.top }}>
      {/* Header */}
      <View className="bg-purple-600 px-6 md:px-12 py-6">
        <WebContainer maxWidth="2xl">
          <View className="flex-row items-center mb-4">
            <Pressable onPress={() => navigation.goBack()} className="mr-4">
              <Ionicons name="arrow-back" size={24} color="white" />
            </Pressable>
            <View className="flex-1">
              <Text className="text-white text-2xl md:text-3xl font-bold">
                Payment Dashboard
              </Text>
              <Text className="text-white/80 text-sm mt-1">
                Track platform revenue from teachers
              </Text>
            </View>
            <Pressable onPress={() => navigation.navigate("AdminPaymentSettings" as any)}>
              <View className="bg-white/20 p-3 rounded-full">
                <Ionicons name="settings-outline" size={24} color="white" />
              </View>
            </Pressable>
          </View>

          {/* Stats Cards */}
          <View className="flex-row flex-wrap gap-3">
            <View className="bg-green-500 p-4 md:p-6 rounded-xl flex-1 min-w-[45%] md:min-w-[30%]">
              <Text className="text-white/90 text-xs md:text-sm font-semibold">
                Total Revenue
              </Text>
              <Text className="text-white text-2xl md:text-3xl font-bold mt-1">
                ${stats.totalRevenue.toFixed(2)}
              </Text>
              <Text className="text-white/80 text-xs mt-1">
                From {stats.paidCourses} courses
              </Text>
            </View>

            <View className="bg-blue-500 p-4 md:p-6 rounded-xl flex-1 min-w-[45%] md:min-w-[30%]">
              <Text className="text-white/90 text-xs md:text-sm font-semibold">
                Paid Courses
              </Text>
              <Text className="text-white text-2xl md:text-3xl font-bold mt-1">
                {stats.paidCourses}
              </Text>
              <Text className="text-white/80 text-xs mt-1">Payments received</Text>
            </View>

            <View className="bg-orange-500 p-4 md:p-6 rounded-xl flex-1 min-w-[45%] md:min-w-[30%]">
              <Text className="text-white/90 text-xs md:text-sm font-semibold">
                Unpaid Courses
              </Text>
              <Text className="text-white text-2xl md:text-3xl font-bold mt-1">
                {stats.unpaidCourses}
              </Text>
              <Text className="text-white/80 text-xs mt-1">Pending payment</Text>
            </View>
          </View>
        </WebContainer>
      </View>

      <ScrollView
        className="flex-1"
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
      >
        <WebContainer maxWidth="2xl">
          <View className="px-6 md:px-12 py-6">
            {/* All Courses */}
            <Text className="text-gray-900 text-xl md:text-2xl font-bold mb-4">
              All Courses
            </Text>

            {stats.courses.map((course: any) => {
              const isPaid = course.platformFeeStatus === "paid";
              const fee = course.platformFee || 0;

              return (
                <View
                  key={course.id}
                  className="bg-white p-5 rounded-2xl mb-4 border border-gray-200"
                >
                  <View className="flex-row items-start justify-between mb-3">
                    <View className="flex-1 mr-3">
                      <Text className="text-gray-900 font-bold text-base">
                        {course.title}
                      </Text>
                      <Text className="text-gray-600 text-sm mt-1">
                        By {course.teacherName}
                      </Text>
                    </View>
                    <View
                      className={`px-3 py-1.5 rounded-full ${
                        isPaid ? "bg-green-100" : "bg-orange-100"
                      }`}
                    >
                      <Text
                        className={`text-xs font-bold ${
                          isPaid ? "text-green-700" : "text-orange-700"
                        }`}
                      >
                        {isPaid ? "PAID" : "UNPAID"}
                      </Text>
                    </View>
                  </View>

                  <View className="flex-row items-center justify-between mb-3">
                    <View className="flex-row items-center">
                      <Ionicons name="cash-outline" size={18} color="#7C3AED" />
                      <Text className="text-purple-600 font-bold ml-1.5">
                        Platform Fee: ${fee.toFixed(2)}
                      </Text>
                    </View>
                    <Text className="text-gray-500 text-xs">
                      Created {formatDate(course.createdAt)}
                    </Text>
                  </View>

                  {/* Course Code - Copyable */}
                  {course.courseCode && (
                    <Pressable onPress={() => copyToClipboard(course.courseCode!, "Course code")}>
                      <View className="mb-3 px-3 py-2 rounded-lg bg-blue-50 self-start flex-row items-center">
                        <Ionicons name="key-outline" size={14} color="#2563EB" />
                        <Text className="text-blue-700 text-xs font-semibold ml-1.5 mr-1">
                          Code: {course.courseCode}
                        </Text>
                        <Ionicons name="copy-outline" size={12} color="#2563EB" />
                      </View>
                    </Pressable>
                  )}

                  {isPaid ? (
                    <View className="space-y-2">
                      <View className="bg-green-50 p-3 rounded-xl flex-row items-center">
                        <Ionicons name="checkmark-circle" size={20} color="#059669" />
                        <Text className="text-green-700 text-sm ml-2">
                          Paid on {formatDate(course.platformFeePaidAt)}
                        </Text>
                      </View>
                      <Pressable onPress={() => markAsUnpaid(course.id)}>
                        <View className="bg-gray-100 py-3 px-4 rounded-xl flex-row items-center justify-center">
                          <Ionicons name="close-circle-outline" size={20} color="#6B7280" />
                          <Text className="text-gray-700 font-semibold ml-2">
                            Mark as Unpaid
                          </Text>
                        </View>
                      </Pressable>
                    </View>
                  ) : (
                    <Pressable onPress={() => markAsPaid(course.id)}>
                      <View className="bg-purple-600 py-3 px-4 rounded-xl flex-row items-center justify-center">
                        <Ionicons name="checkmark-circle-outline" size={20} color="white" />
                        <Text className="text-white font-bold ml-2">
                          Mark as Paid
                        </Text>
                      </View>
                    </Pressable>
                  )}
                </View>
              );
            })}

            {stats.courses.length === 0 && (
              <View className="items-center py-12">
                <Ionicons name="card-outline" size={64} color="#D1D5DB" />
                <Text className="text-gray-900 text-lg font-semibold mt-4">
                  No Courses Yet
                </Text>
                <Text className="text-gray-500 text-center mt-2">
                  Courses and payments will appear here
                </Text>
              </View>
            )}
          </View>
        </WebContainer>
      </ScrollView>
    </View>
  );
}
