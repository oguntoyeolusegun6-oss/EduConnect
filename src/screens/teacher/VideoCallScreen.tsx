import React, { useState, useEffect, useRef } from "react";
import { View, Text, Pressable, Alert, Platform } from "react-native";
import { useRoute, RouteProp, useNavigation } from "@react-navigation/native";
import { Ionicons } from "@expo/vector-icons";
import { SafeAreaView } from "react-native-safe-area-context";
import { WebRTCService, WebRTCMediaStream } from "../../services/webrtc-service";
import { RootStackParamList } from "../../navigation/RootNavigator";

// Conditionally import RTCView only on native platforms
let RTCView: any;
if (Platform.OS !== "web") {
  try {
    const webrtc = require("react-native-webrtc");
    RTCView = webrtc.RTCView;
  } catch (error) {
    console.warn("RTCView not available");
  }
}

type RouteProps = RouteProp<RootStackParamList, "VideoCall">;

export default function VideoCallScreen() {
  const route = useRoute<RouteProps>();
  const navigation = useNavigation();
  const { meetingId, isHost } = route.params;

  const [localStream, setLocalStream] = useState<WebRTCMediaStream | null>(null);
  const [remoteStream, setRemoteStream] = useState<WebRTCMediaStream | null>(null);
  const [isMuted, setIsMuted] = useState(false);
  const [isVideoOff, setIsVideoOff] = useState(false);
  const [connectionState, setConnectionState] = useState("connecting");
  const [isRecording, setIsRecording] = useState(false);

  const webrtcService = useRef(new WebRTCService()).current;

  useEffect(() => {
    initializeCall();

    return () => {
      webrtcService.endCall();
    };
  }, []);

  const initializeCall = async () => {
    try {
      // Setup callbacks
      webrtcService.onLocalStream = (stream) => {
        setLocalStream(stream);
      };

      webrtcService.onRemoteStream = (stream) => {
        setRemoteStream(stream);
      };

      webrtcService.onConnectionStateChange = (state) => {
        setConnectionState(state);
      };

      webrtcService.onError = (error) => {
        Alert.alert("Error", error.message);
      };

      // Start or join call
      if (isHost) {
        await webrtcService.startCall(meetingId, true);
      } else {
        await webrtcService.joinCall(meetingId);
      }
    } catch (error: any) {
      Alert.alert("Error", `Failed to start call: ${error.message}`);
    }
  };

  const toggleMicrophone = () => {
    const enabled = webrtcService.toggleMicrophone();
    setIsMuted(!enabled);
  };

  const toggleCamera = () => {
    const enabled = webrtcService.toggleCamera();
    setIsVideoOff(!enabled);
  };

  const switchCamera = () => {
    webrtcService.switchCamera();
  };

  const endCall = () => {
    Alert.alert("End Call", "Are you sure you want to end the call?", [
      { text: "Cancel", style: "cancel" },
      {
        text: "End Call",
        style: "destructive",
        onPress: async () => {
          await webrtcService.endCall();
          navigation.goBack();
        },
      },
    ]);
  };

  const toggleRecording = () => {
    if (isRecording) {
      // Stop recording logic here
      setIsRecording(false);
      Alert.alert("Recording Stopped", "The recording has been saved.");
    } else {
      // Start recording logic here
      setIsRecording(true);
      Alert.alert("Recording Started", "The meeting is now being recorded.");
    }
  };

  return (
    <View className="flex-1 bg-black">
      {/* Remote Video (Full Screen) */}
      <View className="flex-1">
        {remoteStream ? (
          <RTCView
            streamURL={(remoteStream as any).toURL()}
            style={{ flex: 1 }}
            objectFit="cover"
          />
        ) : (
          <View className="flex-1 items-center justify-center bg-gray-900">
            <Ionicons name="person-circle-outline" size={120} color="#6B7280" />
            <Text className="text-white text-lg mt-4">Waiting for others to join...</Text>
            <Text className="text-gray-400 text-sm mt-2">{connectionState}</Text>
          </View>
        )}
      </View>

      {/* Local Video (Small Preview) */}
      <View className="absolute top-12 right-4 w-32 h-48 rounded-2xl overflow-hidden border-2 border-white">
        {localStream ? (
          <RTCView
            streamURL={(localStream as any).toURL()}
            style={{ flex: 1 }}
            objectFit="cover"
            mirror={true}
          />
        ) : (
          <View className="flex-1 bg-gray-800 items-center justify-center">
            <Ionicons name="videocam-off" size={32} color="#9CA3AF" />
          </View>
        )}
      </View>

      {/* Recording Indicator */}
      {isRecording && (
        <View className="absolute top-12 left-4 bg-red-600 px-4 py-2 rounded-full flex-row items-center">
          <View className="w-3 h-3 rounded-full bg-white mr-2" />
          <Text className="text-white font-bold text-sm">REC</Text>
        </View>
      )}

      {/* Controls */}
      <SafeAreaView edges={["bottom"]} className="absolute bottom-0 left-0 right-0">
        <View className="px-6 pb-6">
          <View className="bg-gray-800/90 backdrop-blur-lg rounded-3xl p-6 flex-row items-center justify-around">
            {/* Microphone Toggle */}
            <Pressable
              onPress={toggleMicrophone}
              className={`w-16 h-16 rounded-full items-center justify-center ${
                isMuted ? "bg-red-600" : "bg-gray-700"
              }`}
            >
              <Ionicons name={isMuted ? "mic-off" : "mic"} size={28} color="white" />
            </Pressable>

            {/* Camera Toggle */}
            <Pressable
              onPress={toggleCamera}
              className={`w-16 h-16 rounded-full items-center justify-center ${
                isVideoOff ? "bg-red-600" : "bg-gray-700"
              }`}
            >
              <Ionicons name={isVideoOff ? "videocam-off" : "videocam"} size={28} color="white" />
            </Pressable>

            {/* Switch Camera */}
            {Platform.OS !== "web" && (
              <Pressable
                onPress={switchCamera}
                className="w-16 h-16 rounded-full bg-gray-700 items-center justify-center"
              >
                <Ionicons name="camera-reverse" size={28} color="white" />
              </Pressable>
            )}

            {/* Recording Toggle (Host only) */}
            {isHost && (
              <Pressable
                onPress={toggleRecording}
                className={`w-16 h-16 rounded-full items-center justify-center ${
                  isRecording ? "bg-red-600" : "bg-gray-700"
                }`}
              >
                <Ionicons name={isRecording ? "stop-circle" : "radio-button-on"} size={28} color="white" />
              </Pressable>
            )}

            {/* End Call */}
            <Pressable
              onPress={endCall}
              className="w-16 h-16 rounded-full bg-red-600 items-center justify-center"
            >
              <Ionicons name="call" size={28} color="white" style={{ transform: [{ rotate: "135deg" }] }} />
            </Pressable>
          </View>
        </View>
      </SafeAreaView>
    </View>
  );
}
