import React from "react";
import { View, Text, Pressable, ScrollView } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { RootStackParamList } from "../../navigation/RootNavigator";
import { useAppStore } from "../../state/appStore";

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

export default function StudentCoursesScreen() {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation<NavigationProp>();
  const user = useAppStore((s) => s.user);
  const courses = useAppStore((s) => s.courses);
  const enrollments = useAppStore((s) => s.enrollments);
  const logout = useAppStore((s) => s.logout);

  const myEnrollments = enrollments.filter((e) => e.studentId === user?.id);
  // Only show courses from the assigned teacher that the student is enrolled in
  const enrolledCourses = courses.filter(
    (c) =>
      c.teacherId === user?.assignedTeacherId &&
      myEnrollments.some((e) => e.courseId === c.id && e.paymentStatus === "paid")
  );

  return (
    <View className="flex-1 bg-gray-50" style={{ paddingTop: insets.top }}>
      {/* Header */}
      <View className="bg-white px-6 py-4 border-b border-gray-200">
        <View className="flex-row items-center justify-between">
          <View>
            <Text className="text-2xl font-bold text-gray-900">My Courses</Text>
            <Text className="text-sm text-gray-500 mt-1">Welcome, {user?.name}</Text>
          </View>
          <Pressable onPress={logout}>
            <Ionicons name="log-out-outline" size={24} color="#EF4444" />
          </Pressable>
        </View>
      </View>

      <ScrollView className="flex-1">
        <View className="px-6 py-6">
          {enrolledCourses.length === 0 ? (
            <View className="bg-white p-8 rounded-2xl items-center">
              <Ionicons name="library-outline" size={64} color="#D1D5DB" />
              <Text className="text-gray-900 text-lg font-semibold mt-4">No enrolled courses</Text>
              <Text className="text-gray-500 text-center mt-2">
                Browse courses to get started
              </Text>
            </View>
          ) : (
            enrolledCourses.map((course) => (
              <Pressable
                key={course.id}
                onPress={() => navigation.navigate("StudentCourseDetail", { courseId: course.id })}
              >
                <View className="bg-white p-5 rounded-2xl mb-4 border border-gray-200">
                  <Text className="text-xl font-bold text-gray-900">{course.title}</Text>
                  <Text className="text-gray-600 mt-2" numberOfLines={2}>
                    {course.description}
                  </Text>

                  <View className="flex-row items-center justify-between mt-4">
                    <View className="flex-row items-center">
                      <Ionicons name="person" size={18} color="#7C3AED" />
                      <Text className="text-purple-600 font-semibold ml-1">
                        {course.teacherName}
                      </Text>
                    </View>
                    <View className="flex-row items-center">
                      <Ionicons name="time" size={18} color="#9CA3AF" />
                      <Text className="text-gray-500 ml-1">{course.duration}</Text>
                    </View>
                  </View>

                  <View className="bg-green-50 px-3 py-2 rounded-lg mt-3 self-start">
                    <Text className="text-green-600 text-sm font-semibold">Enrolled</Text>
                  </View>
                </View>
              </Pressable>
            ))
          )}
        </View>
      </ScrollView>
    </View>
  );
}
