import React from "react";
import { View, Text, Pressable, ScrollView, Share, Alert } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import * as Clipboard from "expo-clipboard";
import * as Linking from "expo-linking";
import { RootStackParamList } from "../../navigation/RootNavigator";
import { useAppStore } from "../../state/appStore";

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

export default function TeacherCoursesScreen() {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation<NavigationProp>();
  const user = useAppStore((s) => s.user);
  const courses = useAppStore((s) => s.courses);
  const logout = useAppStore((s) => s.logout);

  const myCourses = courses.filter((c) => c.teacherId === user?.id);

  const handleCopyCode = async () => {
    if (user?.teacherCode) {
      await Clipboard.setStringAsync(user.teacherCode);
      Alert.alert("Copied!", `Your teacher code ${user.teacherCode} has been copied to clipboard`);
    }
  };

  const handleShareLink = async () => {
    if (user?.teacherCode) {
      const registrationLink = Linking.createURL("join", {
        queryParams: { teacherCode: user.teacherCode },
      });

      try {
        await Share.share({
          message: `Join my class on EduConnect!\n\nClick this link to register: ${registrationLink}\n\nOr use teacher code: ${user.teacherCode}`,
        });
      } catch (error) {
        console.error("Error sharing link:", error);
      }
    }
  };

  return (
    <View className="flex-1 bg-gray-50" style={{ paddingTop: insets.top }}>
      {/* Header */}
      <View className="bg-white px-6 py-4 border-b border-gray-200">
        <View className="flex-row items-center justify-between">
          <View>
            <Text className="text-2xl font-bold text-gray-900">My Courses</Text>
            <Text className="text-sm text-gray-500 mt-1">Welcome back, {user?.name}</Text>
          </View>
          <Pressable onPress={logout}>
            <Ionicons name="log-out-outline" size={24} color="#EF4444" />
          </Pressable>
        </View>
      </View>

      <ScrollView className="flex-1">
        {/* Teacher Code Card */}
        <View className="px-6 pt-4 pb-2">
          <View className="bg-gradient-to-r from-purple-600 to-pink-500 p-6 rounded-2xl">
            <View className="flex-row items-center justify-between mb-3">
              <View className="flex-1">
                <Text className="text-white/80 text-sm mb-1">Your Teacher Code</Text>
                <Text className="text-white text-3xl font-bold tracking-widest">
                  {user?.teacherCode || "N/A"}
                </Text>
                <Text className="text-white/80 text-xs mt-2">
                  Students need this code to join your class
                </Text>
              </View>
            </View>

            <View className="flex-row gap-2">
              <Pressable onPress={handleCopyCode} className="flex-1">
                <View className="bg-white/20 p-3 rounded-xl flex-row items-center justify-center">
                  <Ionicons name="copy" size={18} color="white" />
                  <Text className="text-white font-semibold ml-2">Copy Code</Text>
                </View>
              </Pressable>

              <Pressable onPress={handleShareLink} className="flex-1">
                <View className="bg-white/20 p-3 rounded-xl flex-row items-center justify-center">
                  <Ionicons name="share-social" size={18} color="white" />
                  <Text className="text-white font-semibold ml-2">Share Link</Text>
                </View>
              </Pressable>
            </View>
          </View>
        </View>

        {/* Create Course Button */}
        <View className="px-6 py-4">
          <Pressable onPress={() => navigation.navigate("CreateCourse")}>
            <View className="bg-purple-600 p-5 rounded-2xl flex-row items-center justify-center">
              <Ionicons name="add-circle" size={24} color="white" />
              <Text className="text-white text-lg font-bold ml-2">Create New Course</Text>
            </View>
          </Pressable>
        </View>

        {/* Courses List */}
        <View className="px-6 pb-6">
          {myCourses.length === 0 ? (
            <View className="bg-white p-8 rounded-2xl items-center">
              <Ionicons name="school-outline" size={64} color="#D1D5DB" />
              <Text className="text-gray-900 text-lg font-semibold mt-4">No courses yet</Text>
              <Text className="text-gray-500 text-center mt-2">
                Create your first course to start teaching
              </Text>
            </View>
          ) : (
            myCourses.map((course) => (
              <Pressable
                key={course.id}
                onPress={() => navigation.navigate("CourseDetail", { courseId: course.id })}
              >
                <View className="bg-white p-5 rounded-2xl mb-4 border border-gray-200">
                  <Text className="text-xl font-bold text-gray-900">{course.title}</Text>
                  <Text className="text-gray-600 mt-2" numberOfLines={2}>
                    {course.description}
                  </Text>

                  <View className="flex-row items-center justify-between mt-4">
                    <View className="flex-row items-center">
                      <Ionicons name="people" size={18} color="#7C3AED" />
                      <Text className="text-purple-600 font-semibold ml-1">
                        {course.enrolledStudents.length} students
                      </Text>
                    </View>
                    <View className="flex-row items-center">
                      <Text className="text-gray-900 font-bold text-lg">${course.price}</Text>
                      <Text className="text-gray-500 ml-1">· {course.duration}</Text>
                    </View>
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
