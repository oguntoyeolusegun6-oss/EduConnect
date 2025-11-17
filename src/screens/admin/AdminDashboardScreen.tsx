import React, { useEffect, useState } from "react";
import { View, Text, ScrollView, Pressable, RefreshControl } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useAppStore } from "../../state/appStore";
import { userService, courseService, enrollmentService } from "../../services/database-service";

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
  const logout = useAppStore((s) => s.logout);
  const user = useAppStore((s) => s.user);

  const [stats, setStats] = useState<DashboardStats>({
    totalUsers: 0,
    totalTeachers: 0,
    totalStudents: 0,
    totalCourses: 0,
    totalEnrollments: 0,
    recentUsers: [],
    recentCourses: [],
  });

  const [refreshing, setRefreshing] = useState(false);
  const [loading, setLoading] = useState(true);

  const fetchDashboardData = async () => {
    try {
      // Fetch all users
      const usersResponse = await userService.getAll();
      const users = usersResponse.data || usersResponse || [];

      // Fetch all courses
      const coursesResponse = await courseService.getAll();
      const courses = coursesResponse.data || coursesResponse || [];

      // Fetch all enrollments
      let enrollments = [];
      try {
        const enrollmentsResponse = await enrollmentService.getAll();
        enrollments = enrollmentsResponse.data || enrollmentsResponse || [];
      } catch (error) {
        console.log("Enrollments not available:", error);
      }

      // Calculate stats
      const teachers = users.filter((u: any) => u.role === "teacher");
      const students = users.filter((u: any) => u.role === "student");

      // Sort by created_at and get recent
      const sortedUsers = users.sort((a: any, b: any) => (b.created_at || 0) - (a.created_at || 0));
      const sortedCourses = courses.sort((a: any, b: any) => (b.created_at || 0) - (a.created_at || 0));

      setStats({
        totalUsers: users.length,
        totalTeachers: teachers.length,
        totalStudents: students.length,
        totalCourses: courses.length,
        totalEnrollments: enrollments.length,
        recentUsers: sortedUsers.slice(0, 5),
        recentCourses: sortedCourses.slice(0, 5),
      });

      setLoading(false);
    } catch (error) {
      console.error("Error fetching dashboard data:", error);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const onRefresh = async () => {
    setRefreshing(true);
    await fetchDashboardData();
    setRefreshing(false);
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
        <Text className="text-gray-600 mt-4">Loading dashboard...</Text>
      </View>
    );
  }

  return (
    <View className="flex-1 bg-gray-50" style={{ paddingTop: insets.top }}>
      {/* Header */}
      <View className="bg-gradient-to-r from-purple-600 to-pink-500 px-6 py-6">
        <View className="flex-row items-center justify-between mb-4">
          <View>
            <Text className="text-white text-3xl font-bold">Admin Dashboard</Text>
            <Text className="text-white/80 text-sm mt-1">
              Welcome back, {user?.name || "Admin"}
            </Text>
          </View>
          <Pressable onPress={logout}>
            <View className="bg-white/20 p-3 rounded-full">
              <Ionicons name="log-out-outline" size={24} color="white" />
            </View>
          </Pressable>
        </View>

        {/* Stats Cards */}
        <View className="flex-row flex-wrap gap-3">
          <View className="bg-white/20 p-4 rounded-xl flex-1 min-w-[45%]">
            <View className="flex-row items-center justify-between">
              <View>
                <Text className="text-white/80 text-xs">Total Users</Text>
                <Text className="text-white text-2xl font-bold mt-1">
                  {stats.totalUsers}
                </Text>
              </View>
              <Ionicons name="people" size={32} color="white" />
            </View>
          </View>

          <View className="bg-white/20 p-4 rounded-xl flex-1 min-w-[45%]">
            <View className="flex-row items-center justify-between">
              <View>
                <Text className="text-white/80 text-xs">Teachers</Text>
                <Text className="text-white text-2xl font-bold mt-1">
                  {stats.totalTeachers}
                </Text>
              </View>
              <Ionicons name="briefcase" size={32} color="white" />
            </View>
          </View>

          <View className="bg-white/20 p-4 rounded-xl flex-1 min-w-[45%]">
            <View className="flex-row items-center justify-between">
              <View>
                <Text className="text-white/80 text-xs">Students</Text>
                <Text className="text-white text-2xl font-bold mt-1">
                  {stats.totalStudents}
                </Text>
              </View>
              <Ionicons name="school" size={32} color="white" />
            </View>
          </View>

          <View className="bg-white/20 p-4 rounded-xl flex-1 min-w-[45%]">
            <View className="flex-row items-center justify-between">
              <View>
                <Text className="text-white/80 text-xs">Courses</Text>
                <Text className="text-white text-2xl font-bold mt-1">
                  {stats.totalCourses}
                </Text>
              </View>
              <Ionicons name="book" size={32} color="white" />
            </View>
          </View>
        </View>
      </View>

      <ScrollView
        className="flex-1"
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
      >
        {/* Recent Users */}
        <View className="px-6 py-4">
          <View className="flex-row items-center justify-between mb-3">
            <Text className="text-gray-900 text-xl font-bold">Recent Users</Text>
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
                    {user.teacher_code && (
                      <View className="ml-2 px-2 py-1 rounded bg-gray-100">
                        <Text className="text-xs font-semibold text-gray-700">
                          Code: {user.teacher_code}
                        </Text>
                      </View>
                    )}
                  </View>
                </View>
                <View className="items-end">
                  <Text className="text-gray-400 text-xs">
                    {formatDate(user.created_at)}
                  </Text>
                </View>
              </View>
            </View>
          ))}
        </View>

        {/* Recent Courses */}
        <View className="px-6 py-4">
          <View className="flex-row items-center justify-between mb-3">
            <Text className="text-gray-900 text-xl font-bold">Recent Courses</Text>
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
                    {course.teacher_name}
                  </Text>
                </View>
                <View className="flex-row items-center">
                  <Text className="text-gray-900 font-bold">${course.price}</Text>
                  <Text className="text-gray-500 text-sm ml-2">
                    {course.duration}
                  </Text>
                </View>
              </View>
              {course.course_code && (
                <View className="mt-2 px-2 py-1 rounded bg-green-100 self-start">
                  <Text className="text-xs font-semibold text-green-700">
                    Code: {course.course_code}
                  </Text>
                </View>
              )}
            </View>
          ))}
        </View>

        {/* Empty State */}
        {stats.totalUsers === 0 && (
          <View className="px-6 py-12 items-center">
            <Ionicons name="cube-outline" size={64} color="#D1D5DB" />
            <Text className="text-gray-900 text-lg font-semibold mt-4">
              No Data Yet
            </Text>
            <Text className="text-gray-500 text-center mt-2">
              Users and courses will appear here once they are created
            </Text>
          </View>
        )}
      </ScrollView>
    </View>
  );
}
