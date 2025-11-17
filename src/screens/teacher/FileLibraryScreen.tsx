import React, { useState } from "react";
import {
  View,
  Text,
  Pressable,
  ScrollView,
  Alert,
  TextInput,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import * as DocumentPicker from "expo-document-picker";
import { useAppStore } from "../../state/appStore";
import { LibraryFile } from "../../types";

export default function FileLibraryScreen() {
  const insets = useSafeAreaInsets();
  const user = useAppStore((s) => s.user);
  const libraryFiles = useAppStore((s) => s.libraryFiles);
  const addLibraryFile = useAppStore((s) => s.addLibraryFile);
  const deleteLibraryFile = useAppStore((s) => s.deleteLibraryFile);

  const [showAddForm, setShowAddForm] = useState(false);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [selectedFile, setSelectedFile] = useState<DocumentPicker.DocumentPickerAsset | null>(null);

  const myFiles = libraryFiles.filter((f) => f.teacherId === user?.id);

  const handlePickFile = async () => {
    try {
      const result = await DocumentPicker.getDocumentAsync({
        type: "*/*",
        copyToCacheDirectory: true,
      });

      if (!result.canceled && result.assets[0]) {
        setSelectedFile(result.assets[0]);
        if (!title) {
          setTitle(result.assets[0].name);
        }
      }
    } catch (error) {
      console.error("Error picking file:", error);
      Alert.alert("Error", "Failed to pick file");
    }
  };

  const handleSaveToLibrary = () => {
    if (!selectedFile || !title || !user) {
      Alert.alert("Error", "Please select a file and provide a title");
      return;
    }

    const newFile: LibraryFile = {
      id: `library_${Date.now()}`,
      teacherId: user.id,
      title,
      description,
      type: "file",
      fileUri: selectedFile.uri,
      fileName: selectedFile.name,
      fileSize: selectedFile.size || 0,
      mimeType: selectedFile.mimeType || "application/octet-stream",
      uploadedAt: Date.now(),
      usedInCourses: [],
    };

    addLibraryFile(newFile);
    setTitle("");
    setDescription("");
    setSelectedFile(null);
    setShowAddForm(false);
    Alert.alert("Success", "File saved to your library!");
  };

  const handleDeleteFile = (fileId: string) => {
    Alert.alert("Delete File", "Are you sure you want to delete this file from your library?", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Delete",
        style: "destructive",
        onPress: () => deleteLibraryFile(fileId),
      },
    ]);
  };

  const formatFileSize = (bytes: number) => {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  };

  const getFileIcon = (mimeType: string) => {
    if (mimeType.includes("pdf")) return "document-text";
    if (mimeType.includes("image")) return "image";
    if (mimeType.includes("video")) return "videocam";
    if (mimeType.includes("audio")) return "musical-notes";
    if (mimeType.includes("zip") || mimeType.includes("archive")) return "archive";
    return "document";
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      className="flex-1 bg-gray-50"
      style={{ paddingTop: insets.top }}
    >
      {/* Header */}
      <View className="bg-white px-6 py-4 border-b border-gray-200">
        <Text className="text-2xl font-bold text-gray-900">My File Library</Text>
        <Text className="text-sm text-gray-500 mt-1">
          Save files for reuse across courses
        </Text>
      </View>

      <ScrollView className="flex-1">
        <View className="px-6 py-6">
          {/* Add File Button */}
          <Pressable onPress={() => setShowAddForm(!showAddForm)}>
            <View className="bg-purple-600 p-4 rounded-2xl flex-row items-center justify-center mb-6">
              <Ionicons name={showAddForm ? "close-circle" : "add-circle"} size={24} color="white" />
              <Text className="text-white text-base font-bold ml-2">
                {showAddForm ? "Cancel" : "Upload File"}
              </Text>
            </View>
          </Pressable>

          {/* Add File Form */}
          {showAddForm && (
            <View className="bg-white p-5 rounded-2xl mb-6">
              <Text className="text-gray-900 text-lg font-bold mb-4">Upload New File</Text>

              {/* File Picker */}
              <Pressable onPress={handlePickFile}>
                <View className="bg-purple-50 border-2 border-dashed border-purple-300 p-6 rounded-xl mb-3 items-center">
                  <Ionicons name="cloud-upload" size={48} color="#7C3AED" />
                  <Text className="text-purple-600 font-semibold mt-2">
                    {selectedFile ? selectedFile.name : "Tap to select file"}
                  </Text>
                  {selectedFile && (
                    <Text className="text-gray-500 text-xs mt-1">
                      {formatFileSize(selectedFile.size || 0)}
                    </Text>
                  )}
                </View>
              </Pressable>

              <View className="bg-gray-100 rounded-xl p-3 mb-3">
                <TextInput
                  placeholder="File Title"
                  value={title}
                  onChangeText={setTitle}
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

              <Pressable onPress={handleSaveToLibrary}>
                <View className="bg-purple-600 p-4 rounded-xl">
                  <Text className="text-white text-base font-bold text-center">
                    Save to Library
                  </Text>
                </View>
              </Pressable>
            </View>
          )}

          {/* File List */}
          {myFiles.length === 0 ? (
            <View className="bg-white p-8 rounded-2xl items-center">
              <Ionicons name="folder-open-outline" size={64} color="#D1D5DB" />
              <Text className="text-gray-900 text-lg font-semibold mt-4">No files yet</Text>
              <Text className="text-gray-500 text-center mt-2">
                Upload files to reuse them across multiple courses
              </Text>
            </View>
          ) : (
            myFiles.map((file) => (
              <View key={file.id} className="bg-white p-5 rounded-2xl mb-3">
                <View className="flex-row items-start">
                  <View className="bg-purple-100 p-3 rounded-xl mr-4">
                    <Ionicons name={getFileIcon(file.mimeType)} size={28} color="#7C3AED" />
                  </View>

                  <View className="flex-1">
                    <Text className="text-gray-900 font-bold text-base">{file.title}</Text>
                    {file.description && (
                      <Text className="text-gray-600 text-sm mt-1">{file.description}</Text>
                    )}
                    <Text className="text-gray-400 text-xs mt-1">{file.fileName}</Text>
                    <Text className="text-gray-400 text-xs">
                      {formatFileSize(file.fileSize)}
                    </Text>

                    {file.usedInCourses.length > 0 && (
                      <View className="bg-green-50 px-2 py-1 rounded mt-2 self-start">
                        <Text className="text-green-700 text-xs font-semibold">
                          Used in {file.usedInCourses.length} course(s)
                        </Text>
                      </View>
                    )}
                  </View>

                  <Pressable onPress={() => handleDeleteFile(file.id)}>
                    <Ionicons name="trash" size={24} color="#EF4444" />
                  </Pressable>
                </View>
              </View>
            ))
          )}
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
