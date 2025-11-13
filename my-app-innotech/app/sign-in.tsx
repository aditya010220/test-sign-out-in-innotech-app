import {
  View,
  Text,
  StyleSheet,
  Pressable,
  TextInput,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import { Stack, useRouter } from "expo-router";
import { useComplaints } from "@/contexts/ComplaintContext";
import { ArrowLeft } from "lucide-react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useState } from "react";

export default function SignInScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { setCurrentRole, setCurrentUser } = useComplaints();

  const [selectedRole, setSelectedRole] = useState<"raiser" | "solver" | null>(
    null
  );
  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [error, setError] = useState<string>("");
  const [isLoading, setIsLoading] = useState<boolean>(false);


  const handleSignIn = async () => {
    if (!selectedRole) {
      setError("Please select a role");
      return;
    }

    if (!email.trim() || !password.trim()) {
      setError("Please enter email and password");
      return;
    }

    setIsLoading(true);
    setError("");

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 500));

    setCurrentRole(selectedRole);
    const userName = selectedRole === "raiser" ? "Aditya Maurya" : "Solver Manager";
    setCurrentUser(userName);

    if (selectedRole === "raiser") {
      router.push("/raiser-dashboard");
    } else {
      router.push("/solver-dashboard");
    }

    setIsLoading(false);
  };


  const handleBackToRoleSelection = () => {
    setSelectedRole(null);
    setEmail("");
    setPassword("");
    setError("");
  };

  if (!selectedRole) {
    return (
      <View style={styles.container}>
        <Stack.Screen options={{ headerShown: false }} />

        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={[
            styles.roleSelectionContent,
            { paddingTop: insets.top + 40 },
          ]}
        >
          <View style={styles.header}>
            <Text style={styles.title}>Complaint Management</Text>
            <Text style={styles.subtitle}>Choose your role to sign in</Text>
          </View>

          <View style={styles.rolesContainer}>
            <Pressable
              style={[
                styles.roleCard,
                styles.raiserCard,
                selectedRole === "raiser" && styles.selectedRole,
              ]}
              onPress={() => setSelectedRole("raiser")}
            >
              <View style={styles.roleCardContent}>
                <View
                  style={[styles.roleIcon, styles.raiserIcon]}
                >
                  <Text style={styles.roleIconText}>👤</Text>
                </View>
                <Text style={[styles.roleTitle, styles.raiserTitle]}>
                  Complaint Raiser
                </Text>
                <Text style={[styles.roleSubtitle, styles.raiserSubtitle]}>
                  Report complaints
                </Text>
              </View>
            </Pressable>

            <Pressable
              style={[
                styles.roleCard,
                styles.solverCard,
                selectedRole === "solver" && styles.selectedRole,
              ]}
              onPress={() => setSelectedRole("solver")}
            >
              <View style={styles.roleCardContent}>
                <View
                  style={[styles.roleIcon, styles.solverIcon]}
                >
                  <Text style={styles.roleIconText}>🔧</Text>
                </View>
                <Text style={[styles.roleTitle, styles.solverTitle]}>
                  Complaint Solver
                </Text>
                <Text style={[styles.roleSubtitle, styles.solverSubtitle]}>
                  Resolve complaints
                </Text>
              </View>
            </Pressable>
          </View>

        </ScrollView>
      </View>
    );
  }

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <Stack.Screen options={{ headerShown: false }} />

      <View style={[styles.header2, { paddingTop: insets.top + 16 }]}>
        <Pressable
          style={styles.backButton}
          onPress={handleBackToRoleSelection}
        >
          <ArrowLeft size={24} color="#1e293b" strokeWidth={2} />
        </Pressable>
        <Text style={styles.headerTitle}>Sign In</Text>
        <View style={styles.headerSpacer} />
      </View>

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={[
          styles.scrollContent,
          { paddingBottom: insets.bottom + 20 },
        ]}
      >
        <View style={styles.form}>
          <View style={styles.roleBadge}>
            <Text style={styles.roleBadgeText}>
              {selectedRole === "raiser"
                ? "Complaint Raiser"
                : "Complaint Solver"}
            </Text>
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Email</Text>
            <TextInput
              style={styles.input}
              placeholder="Enter your email"
              placeholderTextColor="#94a3b8"
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              editable={!isLoading}
            />
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Password</Text>
            <TextInput
              style={styles.input}
              placeholder="Enter your password"
              placeholderTextColor="#94a3b8"
              value={password}
              onChangeText={setPassword}
              secureTextEntry
              editable={!isLoading}
            />
          </View>

          {error ? <Text style={styles.errorText}>{error}</Text> : null}

          <Pressable
            style={[
              styles.signInButton,
              isLoading && styles.signInButtonDisabled,
            ]}
            onPress={handleSignIn}
            disabled={isLoading}
          >
            <Text style={styles.signInButtonText}>
              {isLoading ? "Signing In..." : "Sign In"}
            </Text>
          </Pressable>
        </View>

      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f8fafc",
  },
  scrollView: {
    flex: 1,
  },
  roleSelectionContent: {
    paddingHorizontal: 20,
    paddingBottom: 40,
  },
  scrollContent: {
    padding: 20,
  },
  header: {
    alignItems: "center",
    marginBottom: 40,
  },
  title: {
    fontSize: 28,
    fontWeight: "700" as const,
    color: "#1e293b",
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 14,
    color: "#64748b",
  },
  rolesContainer: {
    gap: 16,
    marginBottom: 32,
  },
  roleCard: {
    borderRadius: 16,
    padding: 24,
    borderWidth: 2,
    borderColor: "transparent",
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
  },
  raiserCard: {
    backgroundColor: "#dbeafe",
  },
  solverCard: {
    backgroundColor: "#fef3c7",
  },
  selectedRole: {
    borderColor: "#1e293b",
    borderWidth: 3,
  },
  roleCardContent: {
    alignItems: "center",
  },
  roleIcon: {
    width: 64,
    height: 64,
    borderRadius: 32,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 16,
    fontSize: 32,
  },
  raiserIcon: {
    backgroundColor: "#3b82f6",
  },
  solverIcon: {
    backgroundColor: "#f59e0b",
  },
  roleIconText: {
    fontSize: 32,
  },
  roleTitle: {
    fontSize: 18,
    fontWeight: "700" as const,
    marginBottom: 4,
  },
  raiserTitle: {
    color: "#1e40af",
  },
  solverTitle: {
    color: "#92400e",
  },
  roleSubtitle: {
    fontSize: 12,
    fontWeight: "400" as const,
  },
  raiserSubtitle: {
    color: "#1e40af",
  },
  solverSubtitle: {
    color: "#92400e",
  },
  header2: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    paddingBottom: 16,
    backgroundColor: "#ffffff",
    borderBottomWidth: 1,
    borderBottomColor: "#e2e8f0",
  },
  backButton: {
    width: 40,
    height: 40,
    alignItems: "center",
    justifyContent: "center",
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: "600" as const,
    color: "#1e293b",
  },
  headerSpacer: {
    width: 40,
  },
  form: {
    gap: 20,
  },
  roleBadge: {
    backgroundColor: "#e0f2fe",
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
    alignSelf: "flex-start",
    marginBottom: 8,
  },
  roleBadgeText: {
    fontSize: 12,
    fontWeight: "600" as const,
    color: "#1e40af",
  },
  inputGroup: {
    gap: 8,
  },
  label: {
    fontSize: 14,
    fontWeight: "600" as const,
    color: "#1e293b",
  },
  input: {
    backgroundColor: "#ffffff",
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 14,
    fontSize: 16,
    color: "#1e293b",
    borderWidth: 1,
    borderColor: "#e2e8f0",
  },
  errorText: {
    fontSize: 14,
    color: "#ef4444",
    fontWeight: "500" as const,
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: "#fee2e2",
    borderRadius: 8,
    marginTop: 8,
  },
  signInButton: {
    backgroundColor: "#3b82f6",
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: "center",
    elevation: 2,
    shadowColor: "#3b82f6",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
  },
  signInButtonDisabled: {
    backgroundColor: "#cbd5e1",
    shadowOpacity: 0,
  },
  signInButtonText: {
    fontSize: 16,
    fontWeight: "600" as const,
    color: "#ffffff",
  },
});
