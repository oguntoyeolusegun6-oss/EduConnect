import React, { useState } from "react";
import { View, Text, Pressable, ScrollView, Alert } from "react-native";
import { useRoute, useNavigation, RouteProp } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { Ionicons } from "@expo/vector-icons";
import { RootStackParamList } from "../../navigation/RootNavigator";
import { useAppStore } from "../../state/appStore";
import { Enrollment } from "../../types";

type RouteProps = RouteProp<RootStackParamList, "Enrollment">;
type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

export default function EnrollmentScreen() {
  const route = useRoute<RouteProps>();
  const navigation = useNavigation<NavigationProp>();
  const { courseId } = route.params;

  const user = useAppStore((s) => s.user);
  const courses = useAppStore((s) => s.courses);
  const addEnrollment = useAppStore((s) => s.addEnrollment);
  const enrollInCourse = useAppStore((s) => s.enrollInCourse);

  const [isProcessing, setIsProcessing] = useState(false);

  const course = courses.find((c) => c.id === courseId);

  if (!course) {
    return (
      <View className="flex-1 items-center justify-center bg-gray-50">
        <Text className="text-gray-500">Course not found</Text>
      </View>
    );
  }

  const handleEnroll = () => {
    if (!user) return;

    setIsProcessing(true);

    // Simulate payment processing
    setTimeout(() => {
      const newEnrollment: Enrollment = {
        id: `enrollment_${Date.now()}`,
        studentId: user.id,
        courseId: course.id,
        enrolledAt: Date.now(),
        paymentStatus: "paid",
      };

      addEnrollment(newEnrollment);
      enrollInCourse(course.id, user.id);

      setIsProcessing(false);

      Alert.alert(
        "Success!",
        `You are now enrolled in ${course.title}`,
        [
          {
            text: "View Course",
            onPress: () => {
              navigation.goBack();
              navigation.navigate("StudentCourseDetail", { courseId: course.id });
            },
          },
        ]
      );
    }, 1500);
  };

  return (
    <ScrollView className="flex-1 bg-gray-50">
      <View className="px-6 py-6">
        {/* Course Summary */}
        <View className="bg-white p-6 rounded-2xl mb-6">
          <Text className="text-2xl font-bold text-gray-900 mb-2">{course.title}</Text>
          <Text className="text-gray-600 mb-4">{course.description}</Text>

          <View className="border-t border-gray-200 pt-4">
            <View className="flex-row items-center justify-between mb-3">
              <Text className="text-gray-600">Instructor</Text>
              <Text className="text-gray-900 font-semibold">{course.teacherName}</Text>
            </View>
            <View className="flex-row items-center justify-between mb-3">
              <Text className="text-gray-600">Duration</Text>
              <Text className="text-gray-900 font-semibold">{course.duration}</Text>
            </View>
            <View className="flex-row items-center justify-between mb-3">
              <Text className="text-gray-600">Students Enrolled</Text>
              <Text className="text-gray-900 font-semibold">{course.enrolledStudents.length}</Text>
            </View>
            <View className="flex-row items-center justify-between">
              <Text className="text-gray-900 text-lg font-bold">Total Price</Text>
              <Text className="text-purple-600 text-2xl font-bold">${course.price}</Text>
            </View>
          </View>
        </View>

        {/* What's Included */}
        <View className="bg-white p-6 rounded-2xl mb-6">
          <Text className="text-xl font-bold text-gray-900 mb-4">What is included</Text>

          <View className="flex-row items-center mb-3">
            <View className="bg-purple-100 p-2 rounded-lg mr-3">
              <Ionicons name="videocam" size={20} color="#7C3AED" />
            </View>
            <Text className="text-gray-700 flex-1">Live meeting sessions</Text>
          </View>

          <View className="flex-row items-center mb-3">
            <View className="bg-purple-100 p-2 rounded-lg mr-3">
              <Ionicons name="play-circle" size={20} color="#7C3AED" />
            </View>
            <Text className="text-gray-700 flex-1">Access to all recordings</Text>
          </View>

          <View className="flex-row items-center mb-3">
            <View className="bg-purple-100 p-2 rounded-lg mr-3">
              <Ionicons name="document-text" size={20} color="#7C3AED" />
            </View>
            <Text className="text-gray-700 flex-1">Course materials and resources</Text>
          </View>

          <View className="flex-row items-center">
            <View className="bg-purple-100 p-2 rounded-lg mr-3">
              <Ionicons name="infinite" size={20} color="#7C3AED" />
            </View>
            <Text className="text-gray-700 flex-1">Lifetime access</Text>
          </View>
        </View>

        {/* Payment Notice */}
        <View className="bg-blue-50 p-5 rounded-2xl mb-6 border border-blue-200">
          <View className="flex-row items-start">
            <Ionicons name="information-circle" size={24} color="#3B82F6" />
            <View className="flex-1 ml-3">
              <Text className="text-blue-900 font-semibold mb-1">Payment Processing</Text>
              <Text className="text-blue-700 text-sm">
                This is a demo app. In production, this would integrate with Stripe or another payment processor.
              </Text>
            </View>
          </View>
        </View>

        {/* Enroll Button */}
        <Pressable onPress={handleEnroll} disabled={isProcessing}>
          <View className={`p-5 rounded-2xl ${isProcessing ? "bg-purple-400" : "bg-purple-600"}`}>
            <Text className="text-white text-lg font-bold text-center">
              {isProcessing ? "Processing..." : `Enroll Now - $${course.price}`}
            </Text>
          </View>
        </Pressable>
      </View>
    </ScrollView>
  );
}
