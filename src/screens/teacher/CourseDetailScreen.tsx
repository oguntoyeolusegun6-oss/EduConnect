import React from "react";
import { View, Text, Pressable, ScrollView, Alert } from "react-native";
import { useRoute, useNavigation, RouteProp } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { Ionicons } from "@expo/vector-icons";
import { RootStackParamList } from "../../navigation/RootNavigator";
import { useAppStore } from "../../state/appStore";

type RouteProps = RouteProp<RootStackParamList, "CourseDetail">;
type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

export default function CourseDetailScreen() {
  const route = useRoute<RouteProps>();
  const navigation = useNavigation<NavigationProp>();
  const { courseId } = route.params;

  const courses = useAppStore((s) => s.courses);
  const materials = useAppStore((s) => s.materials);
  const meetings = useAppStore((s) => s.meetings);
  const deleteCourse = useAppStore((s) => s.deleteCourse);

  const course = courses.find((c) => c.id === courseId);
  const courseMaterials = materials.filter((m) => m.courseId === courseId);
  const courseMeetings = meetings.filter((m) => m.courseId === courseId);

  if (!course) {
    return (
      <View className="flex-1 items-center justify-center bg-gray-50">
        <Text className="text-gray-500">Course not found</Text>
      </View>
    );
  }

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
              <Text className="text-gray-600 ml-1">{course.enrolledStudents.length} enrolled</Text>
            </View>
          </View>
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
