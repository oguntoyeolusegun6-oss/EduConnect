import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  ScrollView,
  Pressable,
  RefreshControl,
  Platform,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { RootStackParamList } from "../../navigation/RootNavigator";
import { courseService } from "../../services/database-service";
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

  const [stats, setStats] = useState<PaymentStats>({
    totalRevenue: 0,
    paidCourses: 0,
    unpaidCourses: 0,
    courses: [],
  });

  const [refreshing, setRefreshing] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchPaymentData = async () => {
    try {
      setError(null);

      const coursesResponse = await courseService.getAll();
      const courses = coursesResponse.data || coursesResponse || [];

      // Calculate payment stats
      let totalRevenue = 0;
      let paidCount = 0;
      let unpaidCount = 0;

      courses.forEach((course: any) => {
        if (course.platform_fee_status === "paid") {
          totalRevenue += parseFloat(course.platform_fee || 0);
          paidCount++;
        } else {
          unpaidCount++;
        }
      });

      // Sort by created date
      const sortedCourses = courses.sort(
        (a: any, b: any) => (b.created_at || 0) - (a.created_at || 0)
      );

      setStats({
        totalRevenue,
        paidCourses: paidCount,
        unpaidCourses: unpaidCount,
        courses: sortedCourses,
      });

      setLoading(false);
    } catch (error: any) {
      setError(error?.message || "Cannot load payment data");
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPaymentData();
  }, []);

  const onRefresh = async () => {
    setRefreshing(true);
    await fetchPaymentData();
    setRefreshing(false);
  };

  const markAsPaid = async (courseId: string) => {
    // In production, this would update the backend
    const updatedCourses = stats.courses.map((c) =>
      c.id === courseId
        ? {
            ...c,
            platform_fee_status: "paid",
            platform_fee_paid_at: Date.now(),
          }
        : c
    );

    // Recalculate stats
    let totalRevenue = 0;
    let paidCount = 0;
    let unpaidCount = 0;

    updatedCourses.forEach((course: any) => {
      if (course.platform_fee_status === "paid") {
        totalRevenue += parseFloat(course.platform_fee || 0);
        paidCount++;
      } else {
        unpaidCount++;
      }
    });

    setStats({
      totalRevenue,
      paidCourses: paidCount,
      unpaidCourses: unpaidCount,
      courses: updatedCourses,
    });
  };

  const formatDate = (timestamp: number) => {
    return new Date(timestamp).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };

  if (loading) {
    return (
      <View className="flex-1 items-center justify-center bg-gray-50">
        <Ionicons name="sync" size={48} color="#7C3AED" />
        <Text className="text-gray-600 mt-4">Loading payments...</Text>
      </View>
    );
  }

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
              const isPaid = course.platform_fee_status === "paid";
              const fee = parseFloat(course.platform_fee || 0);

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
                        By {course.teacher_name}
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
                      Created {formatDate(course.created_at)}
                    </Text>
                  </View>

                  {isPaid ? (
                    <View className="bg-green-50 p-3 rounded-xl flex-row items-center">
                      <Ionicons name="checkmark-circle" size={20} color="#059669" />
                      <Text className="text-green-700 text-sm ml-2">
                        Paid on {formatDate(course.platform_fee_paid_at || course.created_at)}
                      </Text>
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
