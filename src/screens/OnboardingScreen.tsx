import React, { useState, useEffect } from "react";
import { View, Text, Pressable, TextInput, KeyboardAvoidingView, Platform, Alert, ScrollView } from "react-native";
import { useRoute, RouteProp, useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { useAppStore } from "../state/appStore";
import { UserRole, Enrollment } from "../types";
import { RootStackParamList } from "../navigation/RootNavigator";
import WebContainer from "../components/WebContainer";

// Generate a unique 6-character teacher code
const generateTeacherCode = () => {
  return Math.random().toString(36).substring(2, 8).toUpperCase();
};

type RouteProps = RouteProp<RootStackParamList, "Onboarding">;
type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

export default function OnboardingScreen() {
  const route = useRoute<RouteProps>();
  const navigation = useNavigation<NavigationProp>();
  const insets = useSafeAreaInsets();
  const [selectedRole, setSelectedRole] = useState<UserRole>(null);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [teacherCode, setTeacherCode] = useState("");
  const [courseCode, setCourseCode] = useState("");
  const [registrationMode, setRegistrationMode] = useState<"teacher" | "course">("teacher");
  const setUser = useAppStore((s) => s.setUser);
  const findTeacherByCode = useAppStore((s) => s.findTeacherByCode);
  const findCourseByCode = useAppStore((s) => s.findCourseByCode);
  const courses = useAppStore((s) => s.courses);
  const addEnrollment = useAppStore((s) => s.addEnrollment);
  const enrollInCourse = useAppStore((s) => s.enrollInCourse);

  // Handle deep link with teacher code and optional courseId
  useEffect(() => {
    if (route.params?.teacherCode) {
      setTeacherCode(route.params.teacherCode.toUpperCase());
      setSelectedRole("student");
    }
  }, [route.params]);

  const handleContinue = () => {
    if (!selectedRole || !name || !email) {
      Alert.alert("Missing Information", "Please fill in all fields");
      return;
    }

    if (selectedRole === "student") {
      // Check which registration mode is being used
      if (registrationMode === "teacher") {
        // Register with teacher code
        if (!teacherCode) {
          Alert.alert("Teacher Code Required", "Please enter your teacher's invite code");
          return;
        }

        const teacher = findTeacherByCode(teacherCode.toUpperCase());
        if (!teacher) {
          Alert.alert("Invalid Code", "Teacher code not found. Please check with your teacher.");
          return;
        }

        // Create student linked to teacher
        const newStudent = {
          id: `user_${Date.now()}`,
          name,
          email,
          role: "student" as const,
          assignedTeacherId: teacher.id,
        };

        setUser(newStudent);

        // If courseId was provided in the link, auto-enroll in that course
        if (route.params?.courseId) {
          const targetCourse = courses.find((c) => c.id === route.params?.courseId);
          if (targetCourse && targetCourse.teacherId === teacher.id) {
            // Create enrollment
            const newEnrollment: Enrollment = {
              id: `enrollment_${Date.now()}`,
              studentId: newStudent.id,
              courseId: targetCourse.id,
              enrolledAt: Date.now(),
              paymentStatus: "paid", // Auto-enrolling from link
            };

            addEnrollment(newEnrollment);
            enrollInCourse(targetCourse.id, newStudent.id);

            // Show success message
            setTimeout(() => {
              Alert.alert(
                "Success!",
                `You have been enrolled in ${targetCourse.title}`,
                [{ text: "OK" }]
              );
            }, 500);
          }
        }
      } else {
        // Register with course code
        if (!courseCode) {
          Alert.alert("Course Code Required", "Please enter the course code");
          return;
        }

        const targetCourse = findCourseByCode(courseCode.toUpperCase());
        if (!targetCourse) {
          Alert.alert("Invalid Code", "Course code not found. Please check with your teacher.");
          return;
        }

        // Find the teacher for this course
        const teacher = courses.find((c) => c.id === targetCourse.id);
        if (!teacher) {
          Alert.alert("Error", "Could not find teacher for this course.");
          return;
        }

        // Create student linked to the course's teacher
        const newStudent = {
          id: `user_${Date.now()}`,
          name,
          email,
          role: "student" as const,
          assignedTeacherId: targetCourse.teacherId,
        };

        setUser(newStudent);

        // Auto-enroll in the specific course
        const newEnrollment: Enrollment = {
          id: `enrollment_${Date.now()}`,
          studentId: newStudent.id,
          courseId: targetCourse.id,
          enrolledAt: Date.now(),
          paymentStatus: "paid", // Auto-enrolling from course code
        };

        addEnrollment(newEnrollment);
        enrollInCourse(targetCourse.id, newStudent.id);

        // Show success message
        setTimeout(() => {
          Alert.alert(
            "Success!",
            `You have been registered and enrolled in ${targetCourse.title}`,
            [{ text: "OK" }]
          );
        }, 500);
      }
    } else {
      // Check if admin access code (special code for app owner)
      if (email.toLowerCase() === "admin@educonnect.com" || teacherCode === "ADMIN") {
        // Create admin account
        setUser({
          id: `user_${Date.now()}`,
          name,
          email,
          role: "admin",
        });
        return;
      }

      // Create teacher with unique code
      const newTeacherCode = generateTeacherCode();
      setUser({
        id: `user_${Date.now()}`,
        name,
        email,
        role: "teacher",
        teacherCode: newTeacherCode,
      });
    }
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      className="flex-1"
    >
      <LinearGradient
        colors={["#7C3AED", "#EC4899"]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={{ flex: 1 }}
      >
        <ScrollView
          contentContainerStyle={{
            flexGrow: 1,
            paddingTop: Platform.OS === "web" ? 40 : insets.top + 20,
            paddingBottom: Platform.OS === "web" ? 40 : insets.bottom,
          }}
        >
          <WebContainer maxWidth="lg">
            <View className="flex-1 px-6 md:px-12 lg:px-20">
              {/* Header */}
              <View className="items-center mb-8 md:mb-12">
                <Ionicons name="school" size={Platform.OS === "web" ? 80 : 64} color="white" />
                <Text className="text-white text-4xl md:text-6xl font-bold mt-4">EduConnect</Text>
                <Text className="text-white/80 text-lg md:text-2xl mt-2">Learn, Teach, Connect</Text>

                {/* Admin Login Button */}
                <Pressable
                  onPress={() => navigation.navigate("AdminLogin" as any)}
                  className="mt-4 md:mt-6"
                >
                  <View className="bg-white/10 px-4 py-2 md:px-6 md:py-3 rounded-full border border-white/30">
                    <View className="flex-row items-center">
                      <Ionicons name="shield-checkmark" size={Platform.OS === "web" ? 20 : 16} color="white" />
                      <Text className="text-white text-sm md:text-base font-semibold ml-2">
                        Admin Access
                      </Text>
                    </View>
                  </View>
                </Pressable>
              </View>

            {/* Role Selection */}
            <View className="mb-8">
              <Text className="text-white text-xl font-semibold mb-4">I am a...</Text>

              <Pressable
                onPress={() => setSelectedRole("teacher")}
                className="mb-4"
              >
                <View className={`p-6 rounded-2xl ${selectedRole === "teacher" ? "bg-white" : "bg-white/20"}`}>
                  <View className="flex-row items-center">
                    <Ionicons
                      name="briefcase"
                      size={32}
                      color={selectedRole === "teacher" ? "#7C3AED" : "white"}
                    />
                    <View className="ml-4 flex-1">
                      <Text className={`text-xl font-bold ${selectedRole === "teacher" ? "text-gray-900" : "text-white"}`}>
                        Teacher
                      </Text>
                      <Text className={`text-sm ${selectedRole === "teacher" ? "text-gray-600" : "text-white/80"}`}>
                        Create and manage courses
                      </Text>
                    </View>
                    {selectedRole === "teacher" && (
                      <Ionicons name="checkmark-circle" size={28} color="#7C3AED" />
                    )}
                  </View>
                </View>
              </Pressable>

              <Pressable
                onPress={() => setSelectedRole("student")}
              >
                <View className={`p-6 rounded-2xl ${selectedRole === "student" ? "bg-white" : "bg-white/20"}`}>
                  <View className="flex-row items-center">
                    <Ionicons
                      name="person"
                      size={32}
                      color={selectedRole === "student" ? "#7C3AED" : "white"}
                    />
                    <View className="ml-4 flex-1">
                      <Text className={`text-xl font-bold ${selectedRole === "student" ? "text-gray-900" : "text-white"}`}>
                        Student
                      </Text>
                      <Text className={`text-sm ${selectedRole === "student" ? "text-gray-600" : "text-white/80"}`}>
                        Browse and enroll in courses
                      </Text>
                    </View>
                    {selectedRole === "student" && (
                      <Ionicons name="checkmark-circle" size={28} color="#7C3AED" />
                    )}
                  </View>
                </View>
              </Pressable>
            </View>

            {/* User Info */}
            {selectedRole && (
              <View className="mb-6">
                <Text className="text-white text-lg font-semibold mb-3">Your Information</Text>

                <View className="bg-white/20 rounded-xl p-4 mb-3">
                  <TextInput
                    placeholder="Full Name"
                    placeholderTextColor="rgba(255,255,255,0.6)"
                    value={name}
                    onChangeText={setName}
                    className="text-white text-base"
                  />
                </View>

                <View className="bg-white/20 rounded-xl p-4 mb-3">
                  <TextInput
                    placeholder="Email Address"
                    placeholderTextColor="rgba(255,255,255,0.6)"
                    value={email}
                    onChangeText={setEmail}
                    keyboardType="email-address"
                    autoCapitalize="none"
                    className="text-white text-base"
                  />
                </View>

                {/* Teacher Code Input for Students */}
                {selectedRole === "student" && (
                  <>
                    {/* Registration Mode Toggle */}
                    <View className="mb-3">
                      <Text className="text-white text-sm font-semibold mb-2">
                        Register with:
                      </Text>
                      <View className="flex-row gap-2">
                        <Pressable
                          onPress={() => setRegistrationMode("teacher")}
                          className="flex-1"
                        >
                          <View
                            className={`p-3 rounded-xl ${
                              registrationMode === "teacher"
                                ? "bg-white"
                                : "bg-white/20"
                            }`}
                          >
                            <Text
                              className={`text-center font-semibold ${
                                registrationMode === "teacher"
                                  ? "text-purple-600"
                                  : "text-white"
                              }`}
                            >
                              Teacher Code
                            </Text>
                          </View>
                        </Pressable>
                        <Pressable
                          onPress={() => setRegistrationMode("course")}
                          className="flex-1"
                        >
                          <View
                            className={`p-3 rounded-xl ${
                              registrationMode === "course"
                                ? "bg-white"
                                : "bg-white/20"
                            }`}
                          >
                            <Text
                              className={`text-center font-semibold ${
                                registrationMode === "course"
                                  ? "text-purple-600"
                                  : "text-white"
                              }`}
                            >
                              Course Code
                            </Text>
                          </View>
                        </Pressable>
                      </View>
                    </View>

                    {/* Input based on registration mode */}
                    {registrationMode === "teacher" ? (
                      <View className="bg-white/20 rounded-xl p-4">
                        <TextInput
                          placeholder="Teacher Invite Code"
                          placeholderTextColor="rgba(255,255,255,0.6)"
                          value={teacherCode}
                          onChangeText={setTeacherCode}
                          autoCapitalize="characters"
                          maxLength={6}
                          className="text-white text-base"
                        />
                      </View>
                    ) : (
                      <View className="bg-white/20 rounded-xl p-4">
                        <TextInput
                          placeholder="Course Registration Code"
                          placeholderTextColor="rgba(255,255,255,0.6)"
                          value={courseCode}
                          onChangeText={setCourseCode}
                          autoCapitalize="characters"
                          maxLength={6}
                          className="text-white text-base"
                        />
                      </View>
                    )}
                  </>
                )}
              </View>
            )}

            {/* Continue Button */}
            <Pressable
              onPress={handleContinue}
              disabled={
                !selectedRole ||
                !name ||
                !email ||
                (selectedRole === "student" &&
                  ((registrationMode === "teacher" && !teacherCode) ||
                    (registrationMode === "course" && !courseCode)))
              }
              className="mt-auto"
            >
              <View
                className={`p-5 rounded-2xl ${
                  selectedRole &&
                  name &&
                  email &&
                  (selectedRole === "teacher" ||
                    (registrationMode === "teacher" && teacherCode) ||
                    (registrationMode === "course" && courseCode))
                    ? "bg-white"
                    : "bg-white/30"
                }`}
              >
                <Text
                  className={`text-center text-lg font-bold ${
                    selectedRole &&
                    name &&
                    email &&
                    (selectedRole === "teacher" ||
                      (registrationMode === "teacher" && teacherCode) ||
                      (registrationMode === "course" && courseCode))
                      ? "text-purple-600"
                      : "text-white/50"
                  }`}
                >
                  Get Started
                </Text>
              </View>
            </Pressable>
          </View>
        </WebContainer>
      </ScrollView>
      </LinearGradient>
    </KeyboardAvoidingView>
  );
}
