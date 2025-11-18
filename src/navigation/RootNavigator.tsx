import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { Ionicons } from "@expo/vector-icons";
import { View, Text, Platform } from "react-native";

// Screens
import OnboardingScreen from "../screens/OnboardingScreen";
import TeacherCoursesScreen from "../screens/teacher/TeacherCoursesScreen";
import CreateCourseScreen from "../screens/teacher/CreateCourseScreen";
import CourseDetailScreen from "../screens/teacher/CourseDetailScreen";
import ManageMaterialsScreen from "../screens/teacher/ManageMaterialsScreen";
import ManageMeetingsScreen from "../screens/teacher/ManageMeetingsScreen";
import FileLibraryScreen from "../screens/teacher/FileLibraryScreen";
import StudentCoursesScreen from "../screens/student/StudentCoursesScreen";
import BrowseCoursesScreen from "../screens/student/BrowseCoursesScreen";
import StudentCourseDetailScreen from "../screens/student/StudentCourseDetailScreen";
import EnrollmentScreen from "../screens/student/EnrollmentScreen";
import AdminDashboardScreen from "../screens/admin/AdminDashboardScreen";
import AdminLoginScreen from "../screens/admin/AdminLoginScreen";
import AdminPaymentDashboardScreen from "../screens/admin/AdminPaymentDashboardScreen";
import AdminPaymentSettingsScreen from "../screens/admin/AdminPaymentSettingsScreen";
import { useAppStore } from "../state/appStore";

// Conditionally import VideoCallScreen only on iOS/Android
let VideoCallScreen: any;
if (Platform.OS !== "web") {
  try {
    VideoCallScreen = require("../screens/teacher/VideoCallScreen").default;
  } catch (error) {
    console.warn("VideoCallScreen not available:", error);
    // Fallback placeholder
    const WebPlaceholder = () => (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center", backgroundColor: "#1F2937" }}>
        <Ionicons name="videocam-off" size={64} color="#9CA3AF" />
        <Text style={{ color: "#E5E7EB", fontSize: 18, fontWeight: "600", marginTop: 16 }}>
          Video Calling Not Available
        </Text>
        <Text style={{ color: "#9CA3AF", fontSize: 14, marginTop: 8, textAlign: "center", paddingHorizontal: 40 }}>
          WebRTC video calling could not be loaded.
        </Text>
      </View>
    );
    WebPlaceholder.displayName = "VideoCallPlaceholder";
    VideoCallScreen = WebPlaceholder;
  }
} else {
  // Web placeholder
  const WebPlaceholder = () => (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center", backgroundColor: "#1F2937" }}>
      <Ionicons name="videocam-off" size={64} color="#9CA3AF" />
      <Text style={{ color: "#E5E7EB", fontSize: 18, fontWeight: "600", marginTop: 16 }}>
        Video Calling Not Supported on Web
      </Text>
      <Text style={{ color: "#9CA3AF", fontSize: 14, marginTop: 8, textAlign: "center", paddingHorizontal: 40 }}>
        Please use the mobile app for video calling.
      </Text>
    </View>
  );
  WebPlaceholder.displayName = "VideoCallWebPlaceholder";
  VideoCallScreen = WebPlaceholder;
}

export type RootStackParamList = {
  Onboarding: { teacherCode?: string; courseId?: string } | undefined;
  TeacherTabs: undefined;
  StudentTabs: undefined;
  AdminDashboard: undefined;
  AdminLogin: undefined;
  AdminPaymentDashboard: undefined;
  AdminPaymentSettings: undefined;
  CreateCourse: undefined;
  CourseDetail: { courseId: string };
  ManageMaterials: { courseId: string };
  ManageMeetings: { courseId: string };
  FileLibrary: undefined;
  StudentCourseDetail: { courseId: string };
  Enrollment: { courseId: string };
  VideoCall: { meetingId: string; isHost: boolean };
};

export type TeacherTabParamList = {
  MyCourses: undefined;
  Library: undefined;
};

export type StudentTabParamList = {
  Browse: undefined;
  MyCourses: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();
const TeacherTab = createBottomTabNavigator<TeacherTabParamList>();
const StudentTab = createBottomTabNavigator<StudentTabParamList>();

function TeacherTabs() {
  return (
    <TeacherTab.Navigator
      screenOptions={{
        tabBarActiveTintColor: "#7C3AED",
        tabBarInactiveTintColor: "#9CA3AF",
        headerShown: false,
      }}
    >
      <TeacherTab.Screen
        name="MyCourses"
        component={TeacherCoursesScreen}
        options={{
          tabBarLabel: "My Courses",
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="book" size={size} color={color} />
          ),
        }}
      />
      <TeacherTab.Screen
        name="Library"
        component={FileLibraryScreen}
        options={{
          tabBarLabel: "File Library",
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="folder" size={size} color={color} />
          ),
        }}
      />
    </TeacherTab.Navigator>
  );
}

function StudentTabs() {
  return (
    <StudentTab.Navigator
      screenOptions={{
        tabBarActiveTintColor: "#7C3AED",
        tabBarInactiveTintColor: "#9CA3AF",
        headerShown: false,
      }}
    >
      <StudentTab.Screen
        name="Browse"
        component={BrowseCoursesScreen}
        options={{
          tabBarLabel: "Browse",
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="search" size={size} color={color} />
          ),
        }}
      />
      <StudentTab.Screen
        name="MyCourses"
        component={StudentCoursesScreen}
        options={{
          tabBarLabel: "My Courses",
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="library" size={size} color={color} />
          ),
        }}
      />
    </StudentTab.Navigator>
  );
}

export default function RootNavigator() {
  const user = useAppStore((s) => s.user);

  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
        animation: "fade",
      }}
    >
      {!user?.role ? (
        <>
          <Stack.Screen name="Onboarding" component={OnboardingScreen} />
          <Stack.Screen
            name="AdminLogin"
            component={AdminLoginScreen}
            options={{ presentation: "modal" }}
          />
        </>
      ) : user.role === "admin" ? (
        <>
          <Stack.Screen name="AdminDashboard" component={AdminDashboardScreen} />
          <Stack.Screen
            name="AdminPaymentDashboard"
            component={AdminPaymentDashboardScreen}
            options={{ headerShown: false }}
          />
          <Stack.Screen
            name="AdminPaymentSettings"
            component={AdminPaymentSettingsScreen}
            options={{ headerShown: false }}
          />
        </>
      ) : user.role === "teacher" ? (
        <>
          <Stack.Screen name="TeacherTabs" component={TeacherTabs} />
          <Stack.Screen
            name="CreateCourse"
            component={CreateCourseScreen}
            options={{ presentation: "modal", headerShown: true, title: "Create Course" }}
          />
          <Stack.Screen
            name="CourseDetail"
            component={CourseDetailScreen}
            options={{ headerShown: true, title: "Course Details" }}
          />
          <Stack.Screen
            name="ManageMaterials"
            component={ManageMaterialsScreen}
            options={{ headerShown: true, title: "Materials" }}
          />
          <Stack.Screen
            name="ManageMeetings"
            component={ManageMeetingsScreen}
            options={{ headerShown: true, title: "Meetings" }}
          />
          <Stack.Screen
            name="VideoCall"
            component={VideoCallScreen}
            options={{ headerShown: false, presentation: "fullScreenModal" }}
          />
        </>
      ) : (
        <>
          <Stack.Screen name="StudentTabs" component={StudentTabs} />
          <Stack.Screen
            name="StudentCourseDetail"
            component={StudentCourseDetailScreen}
            options={{ headerShown: true, title: "Course" }}
          />
          <Stack.Screen
            name="Enrollment"
            component={EnrollmentScreen}
            options={{ presentation: "modal", headerShown: true, title: "Enroll" }}
          />
          <Stack.Screen
            name="VideoCall"
            component={VideoCallScreen}
            options={{ headerShown: false, presentation: "fullScreenModal" }}
          />
        </>
      )}
    </Stack.Navigator>
  );
}
