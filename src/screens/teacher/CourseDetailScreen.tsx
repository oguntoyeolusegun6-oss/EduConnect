import React from "react";
import { View, Text, Pressable, ScrollView, Alert, Share } from "react-native";
import { useRoute, useNavigation, RouteProp } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { Ionicons } from "@expo/vector-icons";
import * as Clipboard from "expo-clipboard";
import * as Linking from "expo-linking";
import { RootStackParamList } from "../../navigation/RootNavigator";
import { useAppStore } from "../../state/appStore";

type RouteProps = RouteProp<RootStackParamList, "CourseDetail">;
type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

export default function CourseDetailScreen() {
  const route = useRoute<RouteProps>();
  const navigation = useNavigation<NavigationProp>();
  const { courseId } = route.params;

  const user = useAppStore((s) => s.user);
  const courses = useAppStore((s) => s.courses);
  const materials = useAppStore((s) => s.materials);
  const meetings = useAppStore((s) => s.meetings);
  const allUsers = useAppStore((s) => s.allUsers);
  const enrollments = useAppStore((s) => s.enrollments);
  const deleteCourse = useAppStore((s) => s.deleteCourse);

  const course = courses.find((c) => c.id === courseId);
  const courseMaterials = materials.filter((m) => m.courseId === courseId);
  const courseMeetings = meetings.filter((m) => m.courseId === courseId);

  // Get enrolled students
  const courseEnrollments = enrollments.filter(
    (e) => e.courseId === courseId && e.paymentStatus === "paid"
  );
  const enrolledStudents = allUsers.filter((u) =>
    courseEnrollments.some((e) => e.studentId === u.id)
  );

  if (!course) {
    return (
      <View className="flex-1 items-center justify-center bg-gray-50">
        <Text className="text-gray-500">Course not found</Text>
      </View>
    );
  }

  const handleShareCourseLink = async () => {
    if (user?.teacherCode) {
      const registrationLink = Linking.createURL("join", {
        queryParams: { teacherCode: user.teacherCode },
      });

      try {
        await Share.share({
          message: `Join my course: ${course.title}\n\nPrice: $${course.price} • Duration: ${course.duration}\n\nRegister here: ${registrationLink}\n\nOr use teacher code: ${user.teacherCode}`,
        });
      } catch (error) {
        console.error("Error sharing link:", error);
      }
    }
  };

  const handleCopyLink = async () => {
    if (user?.teacherCode) {
      const registrationLink = Linking.createURL("join", {
        queryParams: { teacherCode: user.teacherCode },
      });
      await Clipboard.setStringAsync(registrationLink);
      Alert.alert("Copied!", "Registration link copied to clipboard");
    }
  };

  const handleDelete = () => {
    Alert.alert(
      "Delete Course",
      "Are you sure you want to delete this course? This action cannot be undone.",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Delete",
          style: "destructive",
          onPress: () => {
            deleteCourse(courseId);
            navigation.goBack();
          },
        },
      ]
    );
  };

  return (
    <ScrollView className="flex-1 bg-gray-50">
      <View className="px-6 py-6">
        {/* Course Info */}
        <View className="bg-white p-6 rounded-2xl mb-4">
          <Text className="text-2xl font-bold text-gray-900">{course.title}</Text>
          <Text className="text-gray-600 mt-2">{course.description}</Text>

          <View className="flex-row items-center mt-4">
            <View className="flex-row items-center mr-6">
              <Ionicons name="cash" size={20} color="#7C3AED" />
              <Text className="text-gray-900 font-bold ml-1">${course.price}</Text>
            </View>
            <View className="flex-row items-center mr-6">
              <Ionicons name="time" size={20} color="#7C3AED" />
              <Text className="text-gray-600 ml-1">{course.duration}</Text>
            </View>
            <View className="flex-row items-center">
              <Ionicons name="people" size={20} color="#7C3AED" />
              <Text className="text-gray-600 ml-1">{enrolledStudents.length} enrolled</Text>
            </View>
          </View>
        </View>

        {/* Course Registration Link */}
        <View className="bg-gradient-to-r from-green-600 to-emerald-500 p-5 rounded-2xl mb-4">
          <View className="flex-row items-center mb-2">
            <Ionicons name="link" size={20} color="white" />
            <Text className="text-white font-bold text-lg ml-2">Course Registration Link</Text>
          </View>
          <Text className="text-white/80 text-sm mb-4">
            Share this link for students to register for this course
          </Text>

          <View className="flex-row gap-2">
            <Pressable onPress={handleCopyLink} className="flex-1">
              <View className="bg-white/20 p-3 rounded-xl flex-row items-center justify-center">
                <Ionicons name="copy" size={18} color="white" />
                <Text className="text-white font-semibold ml-2">Copy Link</Text>
              </View>
            </Pressable>

            <Pressable onPress={handleShareCourseLink} className="flex-1">
              <View className="bg-white/20 p-3 rounded-xl flex-row items-center justify-center">
                <Ionicons name="share-social" size={18} color="white" />
                <Text className="text-white font-semibold ml-2">Share Link</Text>
              </View>
            </Pressable>
          </View>
        </View>

        {/* Enrolled Students List */}
        <View className="bg-white p-5 rounded-2xl mb-4">
          <View className="flex-row items-center justify-between mb-4">
            <Text className="text-gray-900 font-bold text-lg">Enrolled Students</Text>
            <View className="bg-purple-100 px-3 py-1 rounded-full">
              <Text className="text-purple-600 font-bold">{enrolledStudents.length}</Text>
            </View>
          </View>

          {enrolledStudents.length === 0 ? (
            <View className="py-6 items-center">
              <Ionicons name="people-outline" size={48} color="#D1D5DB" />
              <Text className="text-gray-500 mt-2 text-center">
                No students enrolled yet. Share your course link!
              </Text>
            </View>
          ) : (
            <View>
              {enrolledStudents.map((student, index) => (
                <View
                  key={student.id}
                  className={`flex-row items-center py-3 ${
                    index !== enrolledStudents.length - 1 ? "border-b border-gray-100" : ""
                  }`}
                >
                  <View className="bg-purple-100 p-3 rounded-full mr-3">
                    <Ionicons name="person" size={20} color="#7C3AED" />
                  </View>
                  <View className="flex-1">
                    <Text className="text-gray-900 font-semibold">{student.name}</Text>
                    <Text className="text-gray-500 text-sm">{student.email}</Text>
                  </View>
                  <View className="bg-green-50 px-2 py-1 rounded">
                    <Text className="text-green-700 text-xs font-semibold">Enrolled</Text>
                  </View>
                </View>
              ))}
            </View>
          )}
        </View>

        {/* Action Cards */}
        <View className="mb-4">
          <Pressable onPress={() => navigation.navigate("ManageMaterials", { courseId })}>
            <View className="bg-white p-5 rounded-2xl flex-row items-center justify-between mb-3">
              <View className="flex-row items-center flex-1">
                <View className="bg-purple-100 p-3 rounded-xl">
                  <Ionicons name="document-text" size={24} color="#7C3AED" />
                </View>
                <View className="ml-4 flex-1">
                  <Text className="text-gray-900 font-bold text-lg">Materials</Text>
                  <Text className="text-gray-500">{courseMaterials.length} items</Text>
                </View>
              </View>
              <Ionicons name="chevron-forward" size={24} color="#9CA3AF" />
            </View>
          </Pressable>

          <Pressable onPress={() => navigation.navigate("ManageMeetings", { courseId })}>
            <View className="bg-white p-5 rounded-2xl flex-row items-center justify-between">
              <View className="flex-row items-center flex-1">
                <View className="bg-purple-100 p-3 rounded-xl">
                  <Ionicons name="videocam" size={24} color="#7C3AED" />
                </View>
                <View className="ml-4 flex-1">
                  <Text className="text-gray-900 font-bold text-lg">Meetings</Text>
                  <Text className="text-gray-500">{courseMeetings.length} sessions</Text>
                </View>
              </View>
              <Ionicons name="chevron-forward" size={24} color="#9CA3AF" />
            </View>
          </Pressable>
        </View>

        {/* Delete Button */}
        <Pressable onPress={handleDelete}>
          <View className="bg-red-50 p-5 rounded-2xl border border-red-200">
            <Text className="text-red-600 text-base font-bold text-center">Delete Course</Text>
          </View>
        </Pressable>
      </View>
    </ScrollView>
  );
}
