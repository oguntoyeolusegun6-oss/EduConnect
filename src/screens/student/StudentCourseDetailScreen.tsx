import React from "react";
import { View, Text, Pressable, ScrollView, Linking } from "react-native";
import { useRoute, RouteProp } from "@react-navigation/native";
import { Ionicons } from "@expo/vector-icons";
import { RootStackParamList } from "../../navigation/RootNavigator";
import { useAppStore } from "../../state/appStore";

type RouteProps = RouteProp<RootStackParamList, "StudentCourseDetail">;

export default function StudentCourseDetailScreen() {
  const route = useRoute<RouteProps>();
  const { courseId } = route.params;

  const courses = useAppStore((s) => s.courses);
  const materials = useAppStore((s) => s.materials);
  const meetings = useAppStore((s) => s.meetings);

  const course = courses.find((c) => c.id === courseId);
  const visibleMaterials = materials.filter((m) => m.courseId === courseId && m.isVisible);
  const courseMeetings = meetings.filter((m) => m.courseId === courseId);

  if (!course) {
    return (
      <View className="flex-1 items-center justify-center bg-gray-50">
        <Text className="text-gray-500">Course not found</Text>
      </View>
    );
  }

  const openMaterial = (material: any) => {
    // Handle uploaded files or URLs
    const urlToOpen = material.fileUri || material.url;
    Linking.openURL(urlToOpen).catch((err) => console.error("Failed to open material:", err));
  };

  const getIcon = (type: string) => {
    switch (type) {
      case "document":
        return "document-text";
      case "video":
        return "play-circle";
      case "link":
        return "link";
      case "recording":
        return "videocam";
      default:
        return "document";
    }
  };

  return (
    <ScrollView className="flex-1 bg-gray-50">
      <View className="px-6 py-6">
        {/* Course Info */}
        <View className="bg-white p-6 rounded-2xl mb-4">
          <Text className="text-2xl font-bold text-gray-900">{course.title}</Text>
          <Text className="text-gray-600 mt-2">{course.description}</Text>

          <View className="flex-row items-center mt-4">
            <Ionicons name="person-circle" size={24} color="#7C3AED" />
            <Text className="text-purple-600 font-bold ml-2">{course.teacherName}</Text>
          </View>

          <View className="flex-row items-center mt-3">
            <View className="flex-row items-center mr-6">
              <Ionicons name="time" size={20} color="#9CA3AF" />
              <Text className="text-gray-600 ml-1">{course.duration}</Text>
            </View>
            <View className="flex-row items-center">
              <Ionicons name="people" size={20} color="#9CA3AF" />
              <Text className="text-gray-600 ml-1">{course.enrolledStudents.length} students</Text>
            </View>
          </View>
        </View>

        {/* Meetings Section */}
        <View className="mb-4">
          <Text className="text-gray-900 text-xl font-bold mb-3">Live Sessions</Text>
          {courseMeetings.length === 0 ? (
            <View className="bg-white p-6 rounded-2xl items-center">
              <Ionicons name="videocam-outline" size={48} color="#D1D5DB" />
              <Text className="text-gray-500 mt-2">No meetings scheduled</Text>
            </View>
          ) : (
            courseMeetings.map((meeting) => (
              <View key={meeting.id} className="bg-white p-5 rounded-2xl mb-3">
                <Text className="text-gray-900 font-bold text-lg">{meeting.title}</Text>
                <Text className="text-gray-400 text-xs mt-1">
                  {new Date(meeting.scheduledDate || 0).toLocaleDateString()}
                </Text>

                <Pressable onPress={() => Linking.openURL(meeting.meetingUrl)} className="mt-3">
                  <View className="bg-purple-600 p-3 rounded-xl flex-row items-center justify-center">
                    <Ionicons name="videocam" size={20} color="white" />
                    <Text className="text-white font-bold ml-2">Join Meeting</Text>
                  </View>
                </Pressable>

                {meeting.recordingUrl && (
                  <Pressable onPress={() => Linking.openURL(meeting.recordingUrl!)} className="mt-2">
                    <View className="bg-green-50 p-3 rounded-xl flex-row items-center justify-center border border-green-200">
                      <Ionicons name="play-circle" size={20} color="#059669" />
                      <Text className="text-green-700 font-bold ml-2">Watch Recording</Text>
                    </View>
                  </Pressable>
                )}
              </View>
            ))
          )}
        </View>

        {/* Materials Section */}
        <View className="mb-4">
          <Text className="text-gray-900 text-xl font-bold mb-3">Course Materials</Text>
          {visibleMaterials.length === 0 ? (
            <View className="bg-white p-6 rounded-2xl items-center">
              <Ionicons name="folder-open-outline" size={48} color="#D1D5DB" />
              <Text className="text-gray-500 mt-2">No materials available yet</Text>
            </View>
          ) : (
            visibleMaterials.map((material) => (
              <Pressable key={material.id} onPress={() => openMaterial(material)}>
                <View className="bg-white p-5 rounded-2xl mb-3 flex-row items-start">
                  <View className="bg-purple-100 p-3 rounded-xl mr-4">
                    <Ionicons name={getIcon(material.type)} size={24} color="#7C3AED" />
                  </View>
                  <View className="flex-1">
                    <Text className="text-gray-900 font-bold text-base">{material.title}</Text>
                    {material.description && (
                      <Text className="text-gray-600 text-sm mt-1">{material.description}</Text>
                    )}
                    <Text className="text-purple-600 text-sm mt-2 font-semibold">Open →</Text>
                  </View>
                </View>
              </Pressable>
            ))
          )}
        </View>
      </View>
    </ScrollView>
  );
}
