import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  Pressable,
  ScrollView,
  Alert,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import { useRoute, RouteProp } from "@react-navigation/native";
import { Ionicons } from "@expo/vector-icons";
import { RootStackParamList } from "../../navigation/RootNavigator";
import { useAppStore } from "../../state/appStore";
import { CourseMaterial } from "../../types";

type RouteProps = RouteProp<RootStackParamList, "ManageMaterials">;

export default function ManageMaterialsScreen() {
  const route = useRoute<RouteProps>();
  const { courseId } = route.params;

  const user = useAppStore((s) => s.user);
  const materials = useAppStore((s) => s.materials);
  const addMaterial = useAppStore((s) => s.addMaterial);
  const deleteMaterial = useAppStore((s) => s.deleteMaterial);
  const toggleMaterialVisibility = useAppStore((s) => s.toggleMaterialVisibility);
  const libraryFiles = useAppStore((s) => s.libraryFiles);
  const addLibraryFileToCourse = useAppStore((s) => s.addLibraryFileToCourse);

  const [showAddForm, setShowAddForm] = useState(false);
  const [showLibraryPicker, setShowLibraryPicker] = useState(false);
  const [title, setTitle] = useState("");
  const [url, setUrl] = useState("");
  const [description, setDescription] = useState("");
  const [type, setType] = useState<CourseMaterial["type"]>("document");

  const courseMaterials = materials.filter((m) => m.courseId === courseId);
  const myLibraryFiles = libraryFiles.filter((f) => f.teacherId === user?.id);

  const handleAddFromLibrary = (fileId: string) => {
    addLibraryFileToCourse(fileId, courseId);
    setShowLibraryPicker(false);
    Alert.alert("Success", "File added from library!");
  };

  const handleAddMaterial = () => {
    if (!title || !url) {
      Alert.alert("Error", "Please provide title and URL");
      return;
    }

    const newMaterial: CourseMaterial = {
      id: `material_${Date.now()}`,
      courseId,
      title,
      type,
      url,
      description,
      isVisible: true,
      uploadedAt: Date.now(),
    };

    addMaterial(newMaterial);
    setTitle("");
    setUrl("");
    setDescription("");
    setShowAddForm(false);
  };

  const handleDelete = (materialId: string) => {
    Alert.alert("Delete Material", "Are you sure you want to delete this material?", [
      { text: "Cancel", style: "cancel" },
      { text: "Delete", style: "destructive", onPress: () => deleteMaterial(materialId) },
    ]);
  };

  const getIcon = (materialType: CourseMaterial["type"]) => {
    switch (materialType) {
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
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      className="flex-1 bg-gray-50"
    >
      <ScrollView className="flex-1">
        <View className="px-6 py-6">
          {/* Add Material Buttons */}
          <View className="flex-row gap-3 mb-6">
            <Pressable onPress={() => setShowAddForm(!showAddForm)} className="flex-1">
              <View className="bg-purple-600 p-4 rounded-2xl flex-row items-center justify-center">
                <Ionicons name={showAddForm ? "close-circle" : "add-circle"} size={24} color="white" />
                <Text className="text-white text-base font-bold ml-2">
                  {showAddForm ? "Cancel" : "Add New"}
                </Text>
              </View>
            </Pressable>

            <Pressable onPress={() => setShowLibraryPicker(!showLibraryPicker)} className="flex-1">
              <View className="bg-green-600 p-4 rounded-2xl flex-row items-center justify-center">
                <Ionicons name="folder" size={24} color="white" />
                <Text className="text-white text-base font-bold ml-2">From Library</Text>
              </View>
            </Pressable>
          </View>

          {/* Library File Picker */}
          {showLibraryPicker && (
            <View className="bg-white p-5 rounded-2xl mb-6">
              <Text className="text-gray-900 text-lg font-bold mb-4">Select from Library</Text>

              {myLibraryFiles.length === 0 ? (
                <View className="py-6 items-center">
                  <Ionicons name="folder-open-outline" size={48} color="#D1D5DB" />
                  <Text className="text-gray-500 mt-2 text-center">
                    No files in your library yet. Add files in the Library tab.
                  </Text>
                </View>
              ) : (
                <ScrollView className="max-h-96">
                  {myLibraryFiles.map((file) => (
                    <Pressable key={file.id} onPress={() => handleAddFromLibrary(file.id)}>
                      <View className="bg-gray-50 p-4 rounded-xl mb-2 flex-row items-center">
                        <Ionicons name="document" size={24} color="#7C3AED" />
                        <View className="flex-1 ml-3">
                          <Text className="text-gray-900 font-semibold">{file.title}</Text>
                          <Text className="text-gray-500 text-xs">{file.fileName}</Text>
                        </View>
                        <Ionicons name="add-circle" size={24} color="#10B981" />
                      </View>
                    </Pressable>
                  ))}
                </ScrollView>
              )}
            </View>
          )}

          {/* Add Material Form */}
          {showAddForm && (
            <View className="bg-white p-5 rounded-2xl mb-6">
              <Text className="text-gray-900 text-lg font-bold mb-4">New Material</Text>

              {/* Type Selection */}
              <View className="flex-row mb-3">
                {(["document", "video", "link", "recording"] as const).map((t) => (
                  <Pressable key={t} onPress={() => setType(t)} className="mr-2">
                    <View className={`px-4 py-2 rounded-lg ${type === t ? "bg-purple-600" : "bg-gray-200"}`}>
                      <Text className={`text-sm font-semibold ${type === t ? "text-white" : "text-gray-700"}`}>
                        {t.charAt(0).toUpperCase() + t.slice(1)}
                      </Text>
                    </View>
                  </Pressable>
                ))}
              </View>

              <View className="bg-gray-100 rounded-xl p-3 mb-3">
                <TextInput
                  placeholder="Title"
                  value={title}
                  onChangeText={setTitle}
                  className="text-gray-900"
                />
              </View>

              <View className="bg-gray-100 rounded-xl p-3 mb-3">
                <TextInput
                  placeholder="URL"
                  value={url}
                  onChangeText={setUrl}
                  autoCapitalize="none"
                  className="text-gray-900"
                />
              </View>

              <View className="bg-gray-100 rounded-xl p-3 mb-4">
                <TextInput
                  placeholder="Description (optional)"
                  value={description}
                  onChangeText={setDescription}
                  multiline
                  className="text-gray-900"
                />
              </View>

              <Pressable onPress={handleAddMaterial}>
                <View className="bg-purple-600 p-4 rounded-xl">
                  <Text className="text-white text-base font-bold text-center">Add Material</Text>
                </View>
              </Pressable>
            </View>
          )}

          {/* Materials List */}
          {courseMaterials.length === 0 ? (
            <View className="bg-white p-8 rounded-2xl items-center">
              <Ionicons name="folder-open-outline" size={64} color="#D1D5DB" />
              <Text className="text-gray-900 text-lg font-semibold mt-4">No materials yet</Text>
              <Text className="text-gray-500 text-center mt-2">Add course materials for your students</Text>
            </View>
          ) : (
            courseMaterials.map((material) => (
              <View key={material.id} className="bg-white p-5 rounded-2xl mb-3">
                <View className="flex-row items-start justify-between">
                  <View className="flex-1 mr-3">
                    <View className="flex-row items-center mb-2">
                      <Ionicons name={getIcon(material.type)} size={20} color="#7C3AED" />
                      <Text className="text-gray-900 font-bold text-base ml-2">{material.title}</Text>
                    </View>
                    {material.description && (
                      <Text className="text-gray-600 text-sm mb-2">{material.description}</Text>
                    )}
                    <Text className="text-gray-400 text-xs" numberOfLines={1}>
                      {material.url}
                    </Text>
                  </View>

                  <View className="flex-row items-center">
                    <Pressable onPress={() => toggleMaterialVisibility(material.id)} className="mr-2">
                      <Ionicons
                        name={material.isVisible ? "eye" : "eye-off"}
                        size={24}
                        color={material.isVisible ? "#7C3AED" : "#9CA3AF"}
                      />
                    </Pressable>
                    <Pressable onPress={() => handleDelete(material.id)}>
                      <Ionicons name="trash" size={24} color="#EF4444" />
                    </Pressable>
                  </View>
                </View>
              </View>
            ))
          )}
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
