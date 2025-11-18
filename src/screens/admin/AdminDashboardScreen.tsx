import React, { useState } from "react";
import { View, Text, ScrollView, Pressable, RefreshControl, Platform, Clipboard, Alert } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { RootStackParamList } from "../../navigation/RootNavigator";
import { useAppStore } from "../../state/appStore";
import WebContainer from "../../components/WebContainer";

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

interface DashboardStats {
  totalUsers: number;
  totalTeachers: number;
  totalStudents: number;
  totalCourses: number;
  totalEnrollments: number;
  recentUsers: any[];
  recentCourses: any[];
}

export default function AdminDashboardScreen() {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation<NavigationProp>();
  const logout = useAppStore((s) => s.logout);
  const user = useAppStore((s) => s.user);

  // Get data from local state
  const allUsers = useAppStore((s) => s.allUsers);
  const courses = useAppStore((s) => s.courses);
  const enrollments = useAppStore((s) => s.enrollments);

  const [refreshing, setRefreshing] = useState(false);

  const calculateStats = (): DashboardStats => {
    const teachers = allUsers.filter((u) => u.role === "teacher");
    const students = allUsers.filter((u) => u.role === "student");

    // Sort by creation time (using ID timestamp)
    const sortedUsers = [...allUsers].sort((a, b) => {
      const aTime = parseInt(a.id.split("_")[1] || "0");
      const bTime = parseInt(b.id.split("_")[1] || "0");
      return bTime - aTime;
    });

    const sortedCourses = [...courses].sort(
      (a, b) => (b.createdAt || 0) - (a.createdAt || 0)
    );

    return {
      totalUsers: allUsers.length,
      totalTeachers: teachers.length,
      totalStudents: students.length,
      totalCourses: courses.length,
      totalEnrollments: enrollments.length,
      recentUsers: sortedUsers.slice(0, 5),
      recentCourses: sortedCourses.slice(0, 5),
    };
  };

  const stats = calculateStats();

  const onRefresh = async () => {
    setRefreshing(true);
    // Just refresh the component, data is already in state
    setTimeout(() => setRefreshing(false), 500);
  };

  const formatDate = (timestamp: number) => {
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
      <View className="bg-gradient-to-r from-purple-600 to-pink-500 px-6 md:px-12 py-6 md:py-8">
        <WebContainer maxWidth="2xl">
          <View className="flex-row items-center justify-between mb-4">
            <View>
              <Text className="text-white text-3xl md:text-4xl font-bold">Admin Dashboard</Text>
              <Text className="text-white/80 text-sm md:text-base mt-1">
                Welcome back, {user?.name || "Admin"}
              </Text>
            </View>
            <View className="flex-row gap-2">
              <Pressable onPress={() => navigation.navigate("AdminPaymentDashboard" as any)}>
                <View className="bg-white/20 p-3 rounded-full">
                  <Ionicons name="card-outline" size={24} color="white" />
                </View>
              </Pressable>
              <Pressable onPress={logout}>
                <View className="bg-white/20 p-3 rounded-full">
                  <Ionicons name="log-out-outline" size={24} color="white" />
                </View>
              </Pressable>
            </View>
          </View>

          {/* Stats Cards */}
          <View className="flex-row flex-wrap gap-3 md:gap-4">
            <View className="bg-white/20 p-4 md:p-6 rounded-xl flex-1 min-w-[45%] md:min-w-[22%]">
              <View className="flex-row items-center justify-between">
                <View>
                  <Text className="text-white/80 text-xs md:text-sm">Total Users</Text>
                  <Text className="text-white text-2xl md:text-3xl font-bold mt-1">
                    {stats.totalUsers}
                  </Text>
                </View>
                <Ionicons name="people" size={Platform.OS === "web" ? 40 : 32} color="white" />
              </View>
            </View>

            <View className="bg-white/20 p-4 md:p-6 rounded-xl flex-1 min-w-[45%] md:min-w-[22%]">
              <View className="flex-row items-center justify-between">
                <View>
                  <Text className="text-white/80 text-xs md:text-sm">Teachers</Text>
                  <Text className="text-white text-2xl md:text-3xl font-bold mt-1">
                    {stats.totalTeachers}
                  </Text>
                </View>
                <Ionicons name="briefcase" size={Platform.OS === "web" ? 40 : 32} color="white" />
              </View>
            </View>

            <View className="bg-white/20 p-4 md:p-6 rounded-xl flex-1 min-w-[45%] md:min-w-[22%]">
              <View className="flex-row items-center justify-between">
                <View>
                  <Text className="text-white/80 text-xs md:text-sm">Students</Text>
                  <Text className="text-white text-2xl md:text-3xl font-bold mt-1">
                    {stats.totalStudents}
                  </Text>
                </View>
                <Ionicons name="school" size={Platform.OS === "web" ? 40 : 32} color="white" />
              </View>
            </View>

            <View className="bg-white/20 p-4 md:p-6 rounded-xl flex-1 min-w-[45%] md:min-w-[22%]">
              <View className="flex-row items-center justify-between">
                <View>
                  <Text className="text-white/80 text-xs md:text-sm">Courses</Text>
                  <Text className="text-white text-2xl md:text-3xl font-bold mt-1">
                    {stats.totalCourses}
                  </Text>
                </View>
                <Ionicons name="book" size={Platform.OS === "web" ? 40 : 32} color="white" />
              </View>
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
          {/* Recent Users */}
          <View className="px-6 md:px-12 py-4 md:py-6">
            <View className="flex-row items-center justify-between mb-3">
              <Text className="text-gray-900 text-xl md:text-2xl font-bold">Recent Users</Text>
              <Pressable>
                <Text className="text-purple-600 font-semibold">View All</Text>
              </Pressable>
            </View>

          {stats.recentUsers.map((user: any) => (
            <View
              key={user.id}
              className="bg-white p-4 rounded-xl mb-3 border border-gray-200"
            >
              <View className="flex-row items-center justify-between">
                <View className="flex-1">
                  <Text className="text-gray-900 font-bold text-base">
                    {user.name}
                  </Text>
                  <Text className="text-gray-600 text-sm mt-1">{user.email}</Text>
                  <View className="flex-row items-center mt-2">
                    <View
                      className={`px-2 py-1 rounded ${
                        user.role === "teacher" ? "bg-purple-100" : "bg-blue-100"
                      }`}
                    >
                      <Text
                        className={`text-xs font-semibold ${
                          user.role === "teacher"
                            ? "text-purple-700"
                            : "text-blue-700"
                        }`}
                      >
                        {user.role === "teacher" ? "Teacher" : "Student"}
                      </Text>
                    </View>
                    {user.teacherCode && (
                      <Pressable onPress={() => copyToClipboard(user.teacherCode!, "Teacher code")}>
                        <View className="ml-2 px-2 py-1 rounded bg-gray-100 flex-row items-center">
                          <Text className="text-xs font-semibold text-gray-700 mr-1">
                            Code: {user.teacherCode}
                          </Text>
                          <Ionicons name="copy-outline" size={12} color="#374151" />
                        </View>
                      </Pressable>
                    )}
                  </View>
                </View>
              </View>
            </View>
          ))}
        </View>

        {/* Recent Courses */}
        <View className="px-6 md:px-12 py-4 md:py-6">
          <View className="flex-row items-center justify-between mb-3">
            <Text className="text-gray-900 text-xl md:text-2xl font-bold">Recent Courses</Text>
            <Pressable>
              <Text className="text-purple-600 font-semibold">View All</Text>
            </Pressable>
          </View>

          {stats.recentCourses.map((course: any) => (
            <View
              key={course.id}
              className="bg-white p-4 rounded-xl mb-3 border border-gray-200"
            >
              <Text className="text-gray-900 font-bold text-base">
                {course.title}
              </Text>
              <Text className="text-gray-600 text-sm mt-1" numberOfLines={2}>
                {course.description}
              </Text>
              <View className="flex-row items-center justify-between mt-3">
                <View className="flex-row items-center">
                  <Ionicons name="person" size={14} color="#7C3AED" />
                  <Text className="text-purple-600 text-xs font-semibold ml-1">
                    {course.teacherName}
                  </Text>
                </View>
                <View className="flex-row items-center">
                  <Text className="text-gray-900 font-bold">${course.price}</Text>
                  <Text className="text-gray-500 text-sm ml-2">
                    {course.duration}
                  </Text>
                </View>
              </View>
              {course.courseCode && (
                <Pressable onPress={() => copyToClipboard(course.courseCode!, "Course code")}>
                  <View className="mt-2 px-2 py-1 rounded bg-green-100 self-start flex-row items-center">
                    <Text className="text-xs font-semibold text-green-700 mr-1">
                      Code: {course.courseCode}
                    </Text>
                    <Ionicons name="copy-outline" size={12} color="#15803d" />
                  </View>
                </Pressable>
              )}
            </View>
          ))}
        </View>

        {/* Empty State */}
        {stats.totalUsers === 0 && (
          <View className="px-6 md:px-12 py-12 items-center">
            <Ionicons name="cube-outline" size={64} color="#D1D5DB" />
            <Text className="text-gray-900 text-lg font-semibold mt-4">
              No Data Yet
            </Text>
            <Text className="text-gray-500 text-center mt-2">
              Users and courses will appear here once they are created
            </Text>
          </View>
        )}
        </WebContainer>
      </ScrollView>
    </View>
  );
}
