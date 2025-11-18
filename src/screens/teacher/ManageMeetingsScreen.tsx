import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  Pressable,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  Modal,
  Alert,
} from "react-native";
import { useRoute, RouteProp, useNavigation } from "@react-navigation/native";
import { Ionicons } from "@expo/vector-icons";
import { RootStackParamList } from "../../navigation/RootNavigator";
import { useAppStore } from "../../state/appStore";
import { MeetingSession } from "../../types";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";

type RouteProps = RouteProp<RootStackParamList, "ManageMeetings">;
type NavigationProps = NativeStackNavigationProp<RootStackParamList>;

export default function ManageMeetingsScreen() {
  const route = useRoute<RouteProps>();
  const navigation = useNavigation<NavigationProps>();
  const { courseId } = route.params;

  const meetings = useAppStore((s) => s.meetings);
  const addMeeting = useAppStore((s) => s.addMeeting);
  const updateMeeting = useAppStore((s) => s.updateMeeting);
  const deleteMeeting = useAppStore((s) => s.deleteMeeting);

  const [showAddForm, setShowAddForm] = useState(false);
  const [title, setTitle] = useState("");
  const [externalMeetingUrl, setExternalMeetingUrl] = useState("");
  const [recordingUrl, setRecordingUrl] = useState("");
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [selectedMeetingId, setSelectedMeetingId] = useState<string | null>(null);
  const [showRecordingModal, setShowRecordingModal] = useState(false);
  const [recordingUrlInput, setRecordingUrlInput] = useState("");

  const courseMeetings = meetings.filter((m) => m.courseId === courseId);

  const handleAddMeeting = () => {
    if (!title) {
      Alert.alert("Error", "Please provide a title for the meeting");
      return;
    }

    const newMeeting: MeetingSession = {
      id: `meeting_${Date.now()}`,
      courseId,
      title,
      meetingUrl: externalMeetingUrl || `embedded_${Date.now()}`, // Use external URL if provided, otherwise use internal
      recordingUrl: recordingUrl || undefined,
      scheduledDate: Date.now(),
    };

    addMeeting(newMeeting);
    setTitle("");
    setExternalMeetingUrl("");
    setRecordingUrl("");
    setShowAddForm(false);
  };

  const handleStartMeeting = (meeting: MeetingSession) => {
    // If external URL is provided, open it; otherwise use built-in video call
    if (meeting.meetingUrl && !meeting.meetingUrl.startsWith("embedded_")) {
      // External meeting link - you could open in browser or webview
      Alert.alert(
        "External Meeting",
        "This meeting uses an external link. Would you like to open it?",
        [
          { text: "Cancel", style: "cancel" },
          { text: "Open Link", onPress: () => {
            // In production, use Linking.openURL(meeting.meetingUrl)
            Alert.alert("Open External Link", meeting.meetingUrl);
          }},
          { text: "Use Built-in Video", onPress: () => {
            navigation.navigate("VideoCall", { meetingId: meeting.id, isHost: true });
          }}
        ]
      );
    } else {
      // Use built-in video call
      navigation.navigate("VideoCall", { meetingId: meeting.id, isHost: true });
    }
  };

  const handleDelete = (meetingId: string) => {
    setSelectedMeetingId(meetingId);
    setShowDeleteModal(true);
  };

  const confirmDelete = () => {
    if (selectedMeetingId) {
      deleteMeeting(selectedMeetingId);
    }
    setShowDeleteModal(false);
    setSelectedMeetingId(null);
  };

  const handleAddRecording = (meetingId: string) => {
    setSelectedMeetingId(meetingId);
    setShowRecordingModal(true);
  };

  const saveRecording = () => {
    if (selectedMeetingId && recordingUrlInput) {
      updateMeeting(selectedMeetingId, { recordingUrl: recordingUrlInput });
      setShowRecordingModal(false);
      setRecordingUrlInput("");
      setSelectedMeetingId(null);
    }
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
                {showAddForm ? "Cancel" : "Schedule Meeting"}
              </Text>
            </View>
          </Pressable>

          {/* Add Meeting Form */}
          {showAddForm && (
            <View className="bg-white p-5 rounded-2xl mb-6 shadow-sm">
              <Text className="text-gray-900 text-lg font-bold mb-4">New Meeting Session</Text>

              {/* Title Input */}
              <Text className="text-gray-700 text-sm font-semibold mb-2">Meeting Title</Text>
              <View className="bg-gray-100 rounded-xl p-3 mb-4">
                <TextInput
                  placeholder="e.g., Week 1 - Introduction"
                  value={title}
                  onChangeText={setTitle}
                  className="text-gray-900"
                />
              </View>

              {/* External Meeting URL (Optional) */}
              <Text className="text-gray-700 text-sm font-semibold mb-2">
                External Meeting Link (Optional)
              </Text>
              <View className="bg-gray-100 rounded-xl p-3 mb-3">
                <TextInput
                  placeholder="https://zoom.us/j/... or https://meet.google.com/..."
                  value={externalMeetingUrl}
                  onChangeText={setExternalMeetingUrl}
                  autoCapitalize="none"
                  keyboardType="url"
                  className="text-gray-900"
                />
              </View>

              <View className="bg-blue-50 p-3 rounded-xl mb-4">
                <View className="flex-row items-start">
                  <Ionicons name="information-circle" size={20} color="#3B82F6" />
                  <View className="flex-1 ml-2">
                    <Text className="text-blue-900 text-xs font-semibold mb-1">
                      Meeting Options:
                    </Text>
                    <Text className="text-blue-600 text-xs">
                      • Leave blank to use built-in video calling{"\n"}
                      • Add external link (Zoom, Google Meet) as backup{"\n"}
                      • Students can join via app or external link
                    </Text>
                  </View>
                </View>
              </View>

              <Pressable onPress={handleAddMeeting}>
                <View className="bg-purple-600 p-4 rounded-xl">
                  <Text className="text-white text-base font-bold text-center">Create Meeting</Text>
                </View>
              </Pressable>
            </View>
          )}

          {/* Meetings List */}
          {courseMeetings.length === 0 ? (
            <View className="bg-white p-8 rounded-2xl items-center shadow-sm">
              <Ionicons name="videocam-outline" size={64} color="#D1D5DB" />
              <Text className="text-gray-900 text-lg font-semibold mt-4">No meetings yet</Text>
              <Text className="text-gray-500 text-center mt-2">
                Schedule meetings with built-in video calling
              </Text>
            </View>
          ) : (
            courseMeetings.map((meeting) => {
              const isExternalLink = meeting.meetingUrl && !meeting.meetingUrl.startsWith("embedded_");

              return (
              <View key={meeting.id} className="bg-white p-5 rounded-2xl mb-3 shadow-sm">
                <View className="flex-row items-start justify-between mb-3">
                  <View className="flex-1 mr-3">
                    <Text className="text-gray-900 font-bold text-lg">{meeting.title}</Text>
                    <Text className="text-gray-400 text-xs mt-1">
                      Created {new Date(meeting.scheduledDate || 0).toLocaleDateString()}
                    </Text>
                    {isExternalLink && (
                      <View className="mt-2 flex-row items-center">
                        <Ionicons name="link-outline" size={14} color="#6B7280" />
                        <Text className="text-gray-500 text-xs ml-1" numberOfLines={1}>
                          External link available
                        </Text>
                      </View>
                    )}
                  </View>
                  <Pressable onPress={() => handleDelete(meeting.id)}>
                    <Ionicons name="trash" size={24} color="#EF4444" />
                  </Pressable>
                </View>

                {/* Start Meeting Button */}
                <Pressable onPress={() => handleStartMeeting(meeting)}>
                  <View className="bg-green-600 p-4 rounded-xl mb-2 flex-row items-center justify-center">
                    <Ionicons name="videocam" size={24} color="white" />
                    <Text className="text-white text-base font-bold ml-2">
                      {isExternalLink ? "Join Meeting" : "Start Meeting"}
                    </Text>
                  </View>
                </Pressable>

                {/* Recording Section */}
                {meeting.recordingUrl ? (
                  <View className="bg-purple-50 p-3 rounded-xl">
                    <View className="flex-row items-center justify-between mb-1">
                      <Text className="text-purple-600 text-sm font-semibold">Recording Available</Text>
                      <Ionicons name="checkmark-circle" size={20} color="#9333EA" />
                    </View>
                    <Text className="text-gray-600 text-xs" numberOfLines={1}>
                      {meeting.recordingUrl}
                    </Text>
                  </View>
                ) : (
                  <Pressable onPress={() => handleAddRecording(meeting.id)}>
                    <View className="bg-gray-100 p-3 rounded-xl flex-row items-center justify-center">
                      <Ionicons name="add-circle-outline" size={18} color="#6B7280" />
                      <Text className="text-gray-500 text-sm ml-2">Add Recording</Text>
                    </View>
                  </Pressable>
                )}
              </View>
              );
            })
          )}
        </View>
      </ScrollView>

      {/* Delete Confirmation Modal */}
      <Modal
        visible={showDeleteModal}
        transparent
        animationType="fade"
        onRequestClose={() => setShowDeleteModal(false)}
      >
        <View className="flex-1 bg-black/50 items-center justify-center px-6">
          <View className="bg-white rounded-3xl p-6 w-full max-w-sm">
            <Text className="text-gray-900 text-xl font-bold mb-2">Delete Meeting</Text>
            <Text className="text-gray-600 text-base mb-6">
              Are you sure you want to delete this meeting? This action cannot be undone.
            </Text>
            <View className="flex-row gap-3">
              <Pressable onPress={() => setShowDeleteModal(false)} className="flex-1">
                <View className="bg-gray-200 p-4 rounded-xl">
                  <Text className="text-gray-900 text-base font-semibold text-center">Cancel</Text>
                </View>
              </Pressable>
              <Pressable onPress={confirmDelete} className="flex-1">
                <View className="bg-red-600 p-4 rounded-xl">
                  <Text className="text-white text-base font-semibold text-center">Delete</Text>
                </View>
              </Pressable>
            </View>
          </View>
        </View>
      </Modal>

      {/* Add Recording Modal */}
      <Modal
        visible={showRecordingModal}
        transparent
        animationType="fade"
        onRequestClose={() => setShowRecordingModal(false)}
      >
        <View className="flex-1 bg-black/50 items-center justify-center px-6">
          <View className="bg-white rounded-3xl p-6 w-full max-w-sm">
            <Text className="text-gray-900 text-xl font-bold mb-2">Add Recording</Text>
            <Text className="text-gray-600 text-sm mb-4">Enter the URL of the meeting recording</Text>

            <View className="bg-gray-100 rounded-xl p-3 mb-4">
              <TextInput
                placeholder="Recording URL"
                value={recordingUrlInput}
                onChangeText={setRecordingUrlInput}
                autoCapitalize="none"
                className="text-gray-900"
              />
            </View>

            <View className="flex-row gap-3">
              <Pressable
                onPress={() => {
                  setShowRecordingModal(false);
                  setRecordingUrlInput("");
                }}
                className="flex-1"
              >
                <View className="bg-gray-200 p-4 rounded-xl">
                  <Text className="text-gray-900 text-base font-semibold text-center">Cancel</Text>
                </View>
              </Pressable>
              <Pressable onPress={saveRecording} className="flex-1">
                <View className="bg-purple-600 p-4 rounded-xl">
                  <Text className="text-white text-base font-semibold text-center">Save</Text>
                </View>
              </Pressable>
            </View>
          </View>
        </View>
      </Modal>
    </KeyboardAvoidingView>
  );
}
