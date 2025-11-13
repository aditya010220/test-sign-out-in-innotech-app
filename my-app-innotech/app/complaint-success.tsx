import {
  View,
  Text,
  StyleSheet,
  Pressable,
  ScrollView,
  Platform,
} from "react-native";
import { Stack, useRouter, useLocalSearchParams } from "expo-router";
import { Check, ArrowLeft, Home } from "lucide-react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export default function ComplaintSuccessScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const params = useLocalSearchParams();

  const complaintData = params.complaint ? JSON.parse(params.complaint as string) : null;

  const getStatusColor = (status: string) => {
    switch (status) {
      case "pending":
        return "#ef4444";
      case "in-progress":
        return "#f59e0b";
      case "resolved":
        return "#10b981";
      default:
        return "#64748b";
    }
  };

  const getStatusBg = (status: string) => {
    switch (status) {
      case "pending":
        return "#fee2e2";
      case "in-progress":
        return "#fef3c7";
      case "resolved":
        return "#d1fae5";
      default:
        return "#f1f5f9";
    }
  };

  const getStatusLabel = (status: string) => {
    switch (status) {
      case "pending":
        return "Pending";
      case "in-progress":
        return "In Progress";
      case "resolved":
        return "Resolved";
      default:
        return status;
    }
  };

  return (
    <View style={styles.container}>
      <Stack.Screen options={{ headerShown: false }} />

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={[
          styles.scrollContent,
          { paddingTop: insets.top + 20 },
        ]}
      >
        <View style={styles.successIcon}>
          <View style={styles.checkCircle}>
            <Check size={40} color="#ffffff" strokeWidth={3} />
          </View>
        </View>

        <Text style={styles.successTitle}>Complaint Submitted!</Text>
        <Text style={styles.successSubtitle}>
          Your complaint has been successfully registered
        </Text>

        {complaintData && (
          <View style={styles.summaryCard}>
            <Text style={styles.summaryTitle}>Complaint Summary</Text>

            <View style={styles.summarySection}>
              <Text style={styles.summaryLabel}>Title</Text>
              <Text style={styles.summaryValue}>{complaintData.title}</Text>
            </View>

            {complaintData.category && (
              <View style={styles.summarySection}>
                <Text style={styles.summaryLabel}>Category</Text>
                <Text style={styles.summaryValue}>{complaintData.category}</Text>
              </View>
            )}

            <View style={styles.summarySection}>
              <Text style={styles.summaryLabel}>Description</Text>
              <Text style={styles.summaryValue}>{complaintData.description}</Text>
            </View>

            <View style={styles.summarySection}>
              <Text style={styles.summaryLabel}>Status</Text>
              <View
                style={[
                  styles.statusBadge,
                  { backgroundColor: getStatusBg(complaintData.status) },
                ]}
              >
                <Text
                  style={[
                    styles.statusText,
                    { color: getStatusColor(complaintData.status) },
                  ]}
                >
                  {getStatusLabel(complaintData.status)}
                </Text>
              </View>
            </View>

            {complaintData.raisedDate && (
              <View style={styles.summarySection}>
                <Text style={styles.summaryLabel}>Submitted Date</Text>
                <Text style={styles.summaryValue}>{complaintData.raisedDate}</Text>
              </View>
            )}

            {complaintData.id && (
              <View style={styles.summarySection}>
                <Text style={styles.summaryLabel}>Complaint ID</Text>
                <Text style={styles.summaryValue}>{complaintData.id}</Text>
              </View>
            )}
          </View>
        )}

        <View style={styles.infoBox}>
          <Text style={styles.infoText}>
            You can track your complaint progress from your dashboard. A copy of this submission has been saved to your account.
          </Text>
        </View>
      </ScrollView>

      <View style={[styles.footer, { paddingBottom: insets.bottom + 20 }]}>
        <Pressable
          style={styles.primaryButton}
          onPress={() => router.push("/raiser-dashboard")}
        >
          <Home size={20} color="#ffffff" strokeWidth={2} />
          <Text style={styles.primaryButtonText}>Go to Dashboard</Text>
        </Pressable>

        <Pressable
          style={styles.secondaryButton}
          onPress={() => router.push("/raise-complaint")}
        >
          <Text style={styles.secondaryButtonText}>File Another Complaint</Text>
        </Pressable>
      </View>
    </View>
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
  scrollContent: {
    padding: 20,
    paddingBottom: 40,
  },
  successIcon: {
    alignItems: "center",
    marginBottom: 24,
    marginTop: 20,
  },
  checkCircle: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: "#10b981",
    alignItems: "center",
    justifyContent: "center",
    elevation: 4,
    shadowColor: "#10b981",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
  },
  successTitle: {
    fontSize: 28,
    fontWeight: "700" as const,
    color: "#1e293b",
    textAlign: "center",
    marginBottom: 8,
  },
  successSubtitle: {
    fontSize: 16,
    color: "#64748b",
    textAlign: "center",
    marginBottom: 32,
  },
  summaryCard: {
    backgroundColor: "#ffffff",
    borderRadius: 16,
    padding: 20,
    marginBottom: 20,
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    borderLeftWidth: 4,
    borderLeftColor: "#10b981",
  },
  summaryTitle: {
    fontSize: 18,
    fontWeight: "600" as const,
    color: "#1e293b",
    marginBottom: 16,
  },
  summarySection: {
    marginBottom: 16,
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: "#e2e8f0",
  },
  summaryLabel: {
    fontSize: 12,
    fontWeight: "600" as const,
    color: "#64748b",
    textTransform: "uppercase" as const,
    marginBottom: 4,
    letterSpacing: 0.5,
  },
  summaryValue: {
    fontSize: 16,
    fontWeight: "500" as const,
    color: "#1e293b",
    lineHeight: 24,
  },
  statusBadge: {
    alignSelf: "flex-start",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
  },
  statusText: {
    fontSize: 12,
    fontWeight: "600" as const,
  },
  infoBox: {
    backgroundColor: "#eff6ff",
    borderRadius: 12,
    padding: 16,
    borderLeftWidth: 4,
    borderLeftColor: "#3b82f6",
    marginBottom: 20,
  },
  infoText: {
    fontSize: 14,
    color: "#1e40af",
    lineHeight: 20,
    fontWeight: "500" as const,
  },
  footer: {
    paddingHorizontal: 20,
    gap: 12,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: "#e2e8f0",
    backgroundColor: "#ffffff",
  },
  primaryButton: {
    backgroundColor: "#3b82f6",
    borderRadius: 12,
    paddingVertical: 16,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    elevation: 2,
    shadowColor: "#3b82f6",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
  },
  primaryButtonText: {
    fontSize: 16,
    fontWeight: "600" as const,
    color: "#ffffff",
  },
  secondaryButton: {
    backgroundColor: "#ffffff",
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#e2e8f0",
  },
  secondaryButtonText: {
    fontSize: 16,
    fontWeight: "600" as const,
    color: "#3b82f6",
  },
});
