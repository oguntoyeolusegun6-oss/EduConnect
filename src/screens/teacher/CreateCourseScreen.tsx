import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  Pressable,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  Alert,
} from "react-native";
import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { RootStackParamList } from "../../navigation/RootNavigator";
import { useAppStore } from "../../state/appStore";
import { Course } from "../../types";

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

// Generate a unique 6-character course code
const generateCourseCode = () => {
  return Math.random().toString(36).substring(2, 8).toUpperCase();
};

export default function CreateCourseScreen() {
  const navigation = useNavigation<NavigationProp>();
  const user = useAppStore((s) => s.user);
  const addCourse = useAppStore((s) => s.addCourse);

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [duration, setDuration] = useState("");

  const handleCreate = () => {
    if (!title || !description || !price || !duration) {
      Alert.alert("Error", "Please fill in all fields");
      return;
    }

    if (!user) return;

    const newCourse: Course = {
      id: `course_${Date.now()}`,
      teacherId: user.id,
      teacherName: user.name,
      title,
      description,
      price: parseFloat(price),
      duration,
      createdAt: Date.now(),
      enrolledStudents: [],
      courseCode: generateCourseCode(),
      platformFee: 50.00, // Default platform fee
      platformFeeStatus: "unpaid",
    };

    addCourse(newCourse);
    navigation.goBack();
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      className="flex-1 bg-gray-50"
    >
      <ScrollView className="flex-1 px-6 py-6">
        {/* Title */}
        <View className="mb-4">
          <Text className="text-gray-900 text-base font-semibold mb-2">Course Title</Text>
          <View className="bg-white rounded-xl p-4 border border-gray-200">
            <TextInput
              placeholder="e.g., Introduction to React Native"
              value={title}
              onChangeText={setTitle}
              className="text-gray-900 text-base"
            />
          </View>
        </View>

        {/* Description */}
        <View className="mb-4">
          <Text className="text-gray-900 text-base font-semibold mb-2">Description</Text>
          <View className="bg-white rounded-xl p-4 border border-gray-200">
            <TextInput
              placeholder="Describe what students will learn..."
              value={description}
              onChangeText={setDescription}
              multiline
              numberOfLines={4}
              textAlignVertical="top"
              className="text-gray-900 text-base"
            />
          </View>
        </View>

        {/* Price */}
        <View className="mb-4">
          <Text className="text-gray-900 text-base font-semibold mb-2">Price (USD)</Text>
          <View className="bg-white rounded-xl p-4 border border-gray-200">
            <TextInput
              placeholder="99.00"
              value={price}
              onChangeText={setPrice}
              keyboardType="decimal-pad"
              className="text-gray-900 text-base"
            />
          </View>
        </View>

        {/* Duration */}
        <View className="mb-6">
          <Text className="text-gray-900 text-base font-semibold mb-2">Duration</Text>
          <View className="bg-white rounded-xl p-4 border border-gray-200">
            <TextInput
              placeholder="e.g., 8 weeks, 3 months"
              value={duration}
              onChangeText={setDuration}
              className="text-gray-900 text-base"
            />
          </View>
        </View>

        {/* Create Button */}
        <Pressable onPress={handleCreate}>
          <View className="bg-purple-600 p-5 rounded-2xl">
            <Text className="text-white text-lg font-bold text-center">Create Course</Text>
          </View>
        </Pressable>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
