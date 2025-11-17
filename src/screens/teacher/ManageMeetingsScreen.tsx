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
import { MeetingSession } from "../../types";

type RouteProps = RouteProp<RootStackParamList, "ManageMeetings">;

export default function ManageMeetingsScreen() {
  const route = useRoute<RouteProps>();
  const { courseId } = route.params;

  const meetings = useAppStore((s) => s.meetings);
  const addMeeting = useAppStore((s) => s.addMeeting);
  const updateMeeting = useAppStore((s) => s.updateMeeting);
  const deleteMeeting = useAppStore((s) => s.deleteMeeting);

  const [showAddForm, setShowAddForm] = useState(false);
  const [title, setTitle] = useState("");
  const [meetingUrl, setMeetingUrl] = useState("");
  const [recordingUrl, setRecordingUrl] = useState("");

  const courseMeetings = meetings.filter((m) => m.courseId === courseId);

  const handleAddMeeting = () => {
    if (!title || !meetingUrl) {
      Alert.alert("Error", "Please provide title and meeting URL");
      return;
    }

    const newMeeting: MeetingSession = {
      id: `meeting_${Date.now()}`,
      courseId,
      title,
      meetingUrl,
      recordingUrl: recordingUrl || undefined,
      scheduledDate: Date.now(),
    };

    addMeeting(newMeeting);
    setTitle("");
    setMeetingUrl("");
    setRecordingUrl("");
    setShowAddForm(false);
  };

  const handleDelete = (meetingId: string) => {
    Alert.alert("Delete Meeting", "Are you sure you want to delete this meeting?", [
      { text: "Cancel", style: "cancel" },
      { text: "Delete", style: "destructive", onPress: () => deleteMeeting(meetingId) },
    ]);
  };

  const handleAddRecording = (meetingId: string) => {
    Alert.prompt(
      "Add Recording",
      "Enter the recording URL",
      (url) => {
        if (url) {
          updateMeeting(meetingId, { recordingUrl: url });
        }
      }
    );
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      className="flex-1 bg-gray-50"
    >
      <ScrollView className="flex-1">
        <View className="px-6 py-6">
          {/* Add Meeting Button */}
          <Pressable onPress={() => setShowAddForm(!showAddForm)}>
            <View className="bg-purple-600 p-4 rounded-2xl flex-row items-center justify-center mb-6">
              <Ionicons name={showAddForm ? "close-circle" : "add-circle"} size={24} color="white" />
              <Text className="text-white text-base font-bold ml-2">
                {showAddForm ? "Cancel" : "Add Meeting"}
              </Text>
            </View>
          </Pressable>

          {/* Add Meeting Form */}
          {showAddForm && (
            <View className="bg-white p-5 rounded-2xl mb-6">
              <Text className="text-gray-900 text-lg font-bold mb-4">New Meeting Session</Text>

              <View className="bg-gray-100 rounded-xl p-3 mb-3">
                <TextInput
                  placeholder="Session Title"
                  value={title}
                  onChangeText={setTitle}
                  className="text-gray-900"
                />
              </View>

              <View className="bg-gray-100 rounded-xl p-3 mb-3">
                <TextInput
                  placeholder="Meeting URL (Zoom, Google Meet, etc.)"
                  value={meetingUrl}
                  onChangeText={setMeetingUrl}
                  autoCapitalize="none"
                  className="text-gray-900"
                />
              </View>

              <View className="bg-gray-100 rounded-xl p-3 mb-4">
                <TextInput
                  placeholder="Recording URL (optional)"
                  value={recordingUrl}
                  onChangeText={setRecordingUrl}
                  autoCapitalize="none"
                  className="text-gray-900"
                />
              </View>

              <Pressable onPress={handleAddMeeting}>
                <View className="bg-purple-600 p-4 rounded-xl">
                  <Text className="text-white text-base font-bold text-center">Add Meeting</Text>
                </View>
              </Pressable>
            </View>
          )}

          {/* Meetings List */}
          {courseMeetings.length === 0 ? (
            <View className="bg-white p-8 rounded-2xl items-center">
              <Ionicons name="videocam-outline" size={64} color="#D1D5DB" />
              <Text className="text-gray-900 text-lg font-semibold mt-4">No meetings yet</Text>
              <Text className="text-gray-500 text-center mt-2">
                Add meeting links for your live sessions
              </Text>
            </View>
          ) : (
            courseMeetings.map((meeting) => (
              <View key={meeting.id} className="bg-white p-5 rounded-2xl mb-3">
                <View className="flex-row items-start justify-between mb-3">
                  <View className="flex-1 mr-3">
                    <Text className="text-gray-900 font-bold text-lg">{meeting.title}</Text>
                    <Text className="text-gray-400 text-xs mt-1">
                      {new Date(meeting.scheduledDate || 0).toLocaleDateString()}
                    </Text>
                  </View>
                  <Pressable onPress={() => handleDelete(meeting.id)}>
                    <Ionicons name="trash" size={24} color="#EF4444" />
                  </Pressable>
                </View>

                <View className="bg-purple-50 p-3 rounded-xl mb-2">
                  <Text className="text-purple-600 text-sm font-semibold mb-1">Meeting Link</Text>
                  <Text className="text-gray-600 text-xs" numberOfLines={1}>
                    {meeting.meetingUrl}
                  </Text>
                </View>

                {meeting.recordingUrl ? (
                  <View className="bg-green-50 p-3 rounded-xl">
                    <Text className="text-green-600 text-sm font-semibold mb-1">Recording Available</Text>
                    <Text className="text-gray-600 text-xs" numberOfLines={1}>
                      {meeting.recordingUrl}
                    </Text>
                  </View>
                ) : (
                  <Pressable onPress={() => handleAddRecording(meeting.id)}>
                    <View className="bg-gray-100 p-3 rounded-xl">
                      <Text className="text-gray-500 text-sm text-center">+ Add Recording</Text>
                    </View>
                  </Pressable>
                )}
              </View>
            ))
          )}
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
