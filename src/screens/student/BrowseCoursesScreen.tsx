import React from "react";
import { View, Text, Pressable, ScrollView } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { RootStackParamList } from "../../navigation/RootNavigator";
import { useAppStore } from "../../state/appStore";

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

export default function BrowseCoursesScreen() {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation<NavigationProp>();
  const user = useAppStore((s) => s.user);
  const courses = useAppStore((s) => s.courses);
  const enrollments = useAppStore((s) => s.enrollments);
  const allUsers = useAppStore((s) => s.allUsers);

  // Filter courses to only show from the assigned teacher
  const teacherCourses = courses.filter((c) => c.teacherId === user?.assignedTeacherId);
  const teacher = allUsers.find((u) => u.id === user?.assignedTeacherId);

  const myEnrollments = enrollments.filter((e) => e.studentId === user?.id);
  const isEnrolled = (courseId: string) =>
    myEnrollments.some((e) => e.courseId === courseId && e.paymentStatus === "paid");

  return (
    <View className="flex-1 bg-gray-50" style={{ paddingTop: insets.top }}>
      {/* Header */}
      <View className="bg-white px-6 py-4 border-b border-gray-200">
        <Text className="text-2xl font-bold text-gray-900">Browse Courses</Text>
        {teacher && (
          <Text className="text-sm text-gray-500 mt-1">
            From {teacher.name} ({teacher.teacherCode})
          </Text>
        )}
      </View>

      <ScrollView className="flex-1">
        <View className="px-6 py-6">
          {teacherCourses.length === 0 ? (
            <View className="bg-white p-8 rounded-2xl items-center">
              <Ionicons name="search-outline" size={64} color="#D1D5DB" />
              <Text className="text-gray-900 text-lg font-semibold mt-4">No courses available</Text>
              <Text className="text-gray-500 text-center mt-2">
                Your teacher has not created any courses yet
              </Text>
            </View>
          ) : (
            teacherCourses.map((course) => (
              <Pressable
                key={course.id}
                onPress={() =>
                  isEnrolled(course.id)
                    ? navigation.navigate("StudentCourseDetail", { courseId: course.id })
                    : navigation.navigate("Enrollment", { courseId: course.id })
                }
              >
                <View className="bg-white p-5 rounded-2xl mb-4 border border-gray-200">
                  <View className="flex-row items-start justify-between mb-2">
                    <Text className="text-xl font-bold text-gray-900 flex-1 mr-2">
                      {course.title}
                    </Text>
                    {isEnrolled(course.id) && (
                      <View className="bg-green-100 px-2 py-1 rounded">
                        <Text className="text-green-700 text-xs font-bold">Enrolled</Text>
                      </View>
                    )}
                  </View>

                  <Text className="text-gray-600 mt-1 mb-3" numberOfLines={2}>
                    {course.description}
                  </Text>

                  <View className="flex-row items-center mb-3">
                    <Ionicons name="person-circle" size={20} color="#7C3AED" />
                    <Text className="text-purple-600 font-semibold ml-2">{course.teacherName}</Text>
                  </View>

                  <View className="flex-row items-center justify-between">
                    <View className="flex-row items-center">
                      <Ionicons name="time" size={18} color="#9CA3AF" />
                      <Text className="text-gray-500 ml-1">{course.duration}</Text>
                    </View>
                    <View className="flex-row items-center">
                      <Ionicons name="people" size={18} color="#9CA3AF" />
                      <Text className="text-gray-500 ml-1">
                        {course.enrolledStudents.length} students
                      </Text>
                    </View>
                    <Text className="text-gray-900 font-bold text-xl">${course.price}</Text>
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
