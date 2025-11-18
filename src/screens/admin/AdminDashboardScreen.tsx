import React, { useState } from "react";
import { View, Text, ScrollView, Pressable, RefreshControl, Platform, Clipboard, Alert } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";
import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { RootStackParamList } from "../../navigation/RootNavigator";
import { useAppStore } from "../../state/appStore";
import WebContainer from "../../components/WebContainer";
import { LinearGradient } from "expo-linear-gradient";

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
    <View className="flex-1 bg-gray-50">
      {/* Header with SafeArea */}
      <LinearGradient
        colors={["#7C3AED", "#EC4899"]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      >
        <SafeAreaView edges={["top"]}>
          <View className="px-6 md:px-12 py-6 md:py-8">
            <WebContainer maxWidth="2xl">
              <View className="flex-row items-center justify-between mb-6">
                <View className="flex-1">
                  <Text className="text-white text-3xl md:text-4xl font-bold">Admin Dashboard</Text>
                  <Text className="text-white/90 text-base md:text-lg mt-2">
                    Welcome back, {user?.name || "Admin"}
                  </Text>
                </View>
                <View className="flex-row gap-3">
                  <Pressable onPress={() => navigation.navigate("AdminPaymentDashboard" as any)}>
                    <View className="bg-white/30 p-4 rounded-2xl border border-white/40">
                      <Ionicons name="card-outline" size={26} color="white" />
                    </View>
                  </Pressable>
                  <Pressable onPress={logout}>
                    <View className="bg-white/30 p-4 rounded-2xl border border-white/40">
                      <Ionicons name="log-out-outline" size={26} color="white" />
                    </View>
                  </Pressable>
                </View>
              </View>

              {/* Stats Cards */}
              <View className="flex-row flex-wrap gap-4">
                <View className="bg-white/30 backdrop-blur p-5 md:p-6 rounded-2xl flex-1 min-w-[45%] md:min-w-[22%] border border-white/40">
                  <View className="flex-row items-center justify-between">
                    <View>
                      <Text className="text-white/90 text-sm md:text-base font-medium">Total Users</Text>
                      <Text className="text-white text-3xl md:text-4xl font-bold mt-2">
                        {stats.totalUsers}
                      </Text>
                    </View>
                    <View className="bg-white/20 p-3 rounded-full">
                      <Ionicons name="people" size={Platform.OS === "web" ? 32 : 28} color="white" />
                    </View>
                  </View>
                </View>

                <View className="bg-white/30 backdrop-blur p-5 md:p-6 rounded-2xl flex-1 min-w-[45%] md:min-w-[22%] border border-white/40">
                  <View className="flex-row items-center justify-between">
                    <View>
                      <Text className="text-white/90 text-sm md:text-base font-medium">Teachers</Text>
                      <Text className="text-white text-3xl md:text-4xl font-bold mt-2">
                        {stats.totalTeachers}
                      </Text>
                    </View>
                    <View className="bg-white/20 p-3 rounded-full">
                      <Ionicons name="briefcase" size={Platform.OS === "web" ? 32 : 28} color="white" />
                    </View>
                  </View>
                </View>

                <View className="bg-white/30 backdrop-blur p-5 md:p-6 rounded-2xl flex-1 min-w-[45%] md:min-w-[22%] border border-white/40">
                  <View className="flex-row items-center justify-between">
                    <View>
                      <Text className="text-white/90 text-sm md:text-base font-medium">Students</Text>
                      <Text className="text-white text-3xl md:text-4xl font-bold mt-2">
                        {stats.totalStudents}
                      </Text>
                    </View>
                    <View className="bg-white/20 p-3 rounded-full">
                      <Ionicons name="school" size={Platform.OS === "web" ? 32 : 28} color="white" />
                    </View>
                  </View>
                </View>

                <View className="bg-white/30 backdrop-blur p-5 md:p-6 rounded-2xl flex-1 min-w-[45%] md:min-w-[22%] border border-white/40">
                  <View className="flex-row items-center justify-between">
                    <View>
                      <Text className="text-white/90 text-sm md:text-base font-medium">Courses</Text>
                      <Text className="text-white text-3xl md:text-4xl font-bold mt-2">
                        {stats.totalCourses}
                      </Text>
                    </View>
                    <View className="bg-white/20 p-3 rounded-full">
                      <Ionicons name="book" size={Platform.OS === "web" ? 32 : 28} color="white" />
                    </View>
                  </View>
                </View>
              </View>
            </WebContainer>
          </View>
        </SafeAreaView>
      </LinearGradient>

      <ScrollView
        className="flex-1"
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
      >
        <WebContainer maxWidth="2xl">
          {/* Recent Users */}
          <View className="px-6 md:px-12 py-6">
            <View className="flex-row items-center justify-between mb-4">
              <Text className="text-gray-900 text-2xl md:text-3xl font-bold">Recent Users</Text>
              <Pressable>
                <View className="bg-purple-100 px-4 py-2 rounded-full">
                  <Text className="text-purple-700 font-semibold text-sm">View All</Text>
                </View>
              </Pressable>
            </View>

          {stats.recentUsers.length > 0 ? (
            stats.recentUsers.map((user: any) => (
              <View
                key={user.id}
                className="bg-white p-5 rounded-2xl mb-4 shadow-sm border border-gray-100"
              >
                <View className="flex-row items-center justify-between">
                  <View className="flex-1">
                    <Text className="text-gray-900 font-bold text-lg">
                      {user.name}
                    </Text>
                    <Text className="text-gray-600 text-base mt-1">{user.email}</Text>
                    <View className="flex-row items-center mt-3 flex-wrap gap-2">
                      <View
                        className={`px-3 py-1.5 rounded-full ${
                          user.role === "teacher" ? "bg-purple-100" : "bg-blue-100"
                        }`}
                      >
                        <Text
                          className={`text-sm font-semibold ${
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
                          <View className="px-3 py-1.5 rounded-full bg-gray-100 flex-row items-center">
                            <Ionicons name="key-outline" size={14} color="#374151" />
                            <Text className="text-sm font-semibold text-gray-700 ml-1.5 mr-1">
                              {user.teacherCode}
                            </Text>
                            <Ionicons name="copy-outline" size={14} color="#374151" />
                          </View>
                        </Pressable>
                      )}
                    </View>
                  </View>
                </View>
              </View>
            ))
          ) : (
            <View className="bg-white p-8 rounded-2xl border border-gray-200 items-center">
              <Ionicons name="people-outline" size={48} color="#D1D5DB" />
              <Text className="text-gray-500 text-base mt-3">No users yet</Text>
            </View>
          )}
        </View>

        {/* Recent Courses */}
        <View className="px-6 md:px-12 py-6 pb-12">
          <View className="flex-row items-center justify-between mb-4">
            <Text className="text-gray-900 text-2xl md:text-3xl font-bold">Recent Courses</Text>
            <Pressable>
              <View className="bg-purple-100 px-4 py-2 rounded-full">
                <Text className="text-purple-700 font-semibold text-sm">View All</Text>
              </View>
            </Pressable>
          </View>

          {stats.recentCourses.length > 0 ? (
            stats.recentCourses.map((course: any) => (
              <View
                key={course.id}
                className="bg-white p-5 rounded-2xl mb-4 shadow-sm border border-gray-100"
              >
                <Text className="text-gray-900 font-bold text-lg">
                  {course.title}
                </Text>
                <Text className="text-gray-600 text-base mt-2" numberOfLines={2}>
                  {course.description}
                </Text>
                <View className="flex-row items-center justify-between mt-4">
                  <View className="flex-row items-center">
                    <Ionicons name="person-outline" size={16} color="#7C3AED" />
                    <Text className="text-purple-600 text-sm font-semibold ml-2">
                      {course.teacherName}
                    </Text>
                  </View>
                  <View className="flex-row items-center gap-3">
                    <Text className="text-gray-900 font-bold text-lg">${course.price}</Text>
                    <Text className="text-gray-500 text-sm">
                      {course.duration}
                    </Text>
                  </View>
                </View>
                {course.courseCode && (
                  <Pressable onPress={() => copyToClipboard(course.courseCode!, "Course code")}>
                    <View className="mt-3 px-3 py-1.5 rounded-full bg-green-100 self-start flex-row items-center">
                      <Ionicons name="qr-code-outline" size={14} color="#15803d" />
                      <Text className="text-sm font-semibold text-green-700 ml-1.5 mr-1">
                        {course.courseCode}
                      </Text>
                      <Ionicons name="copy-outline" size={14} color="#15803d" />
                    </View>
                  </Pressable>
                )}
              </View>
            ))
          ) : (
            <View className="bg-white p-8 rounded-2xl border border-gray-200 items-center">
              <Ionicons name="book-outline" size={48} color="#D1D5DB" />
              <Text className="text-gray-500 text-base mt-3">No courses yet</Text>
            </View>
          )}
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
