import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Pressable,
  Image,
} from "react-native";
import { Stack, useRouter } from "expo-router";
import { useComplaints } from "@/contexts/ComplaintContext";
import { Home, Plus, User } from "lucide-react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export default function RaiserDashboard() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { getUserComplaints, getStatsByRole, currentUser } = useComplaints();

  const complaints = getUserComplaints();
  const stats = getStatsByRole();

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
          { paddingBottom: 80 + insets.bottom },
        ]}
      >
        <View style={styles.header}>
          <View>
            <Text style={styles.greeting}>Hi {currentUser} 👋</Text>
            <Text style={styles.subGreeting}>
              Here&apos;s a review of your complaints
            </Text>
          </View>
        </View>

        <View style={styles.statsContainer}>
          <View style={[styles.statCard, styles.raisedCard]}>
            <Text style={[styles.statNumber, styles.raisedNumber]}>
              {stats.raised}
            </Text>
            <Text style={[styles.statLabel, styles.raisedLabel]}>Raised</Text>
          </View>
          <View style={[styles.statCard, styles.progressCard]}>
            <Text style={[styles.statNumber, styles.progressNumber]}>
              {stats.inProgress}
            </Text>
            <Text style={[styles.statLabel, styles.progressLabel]}>
              In Progress
            </Text>
          </View>
          <View style={[styles.statCard, styles.resolvedCard]}>
            <Text style={[styles.statNumber, styles.resolvedNumber]}>
              {stats.resolved}
            </Text>
            <Text style={[styles.statLabel, styles.resolvedLabel]}>
              Resolved
            </Text>
          </View>
        </View>

        <View style={styles.complaintsSection}>
          {complaints.map((complaint) => (
            <Pressable
              key={complaint.id}
              onPress={() =>
                router.push({
                  pathname: "/complaint-detail",
                  params: { id: complaint.id },
                })
              }
            >
              <View style={styles.complaintCard}>
              <View style={styles.complaintHeader}>
                {complaint.image && (
                  <Image
                    source={{ uri: complaint.image }}
                    style={styles.complaintImage}
                  />
                )}
                <View style={styles.complaintInfo}>
                  <Text style={styles.complaintTitle}>{complaint.title}</Text>
                  <Text style={styles.complaintDate}>
                    {complaint.raisedDate}
                  </Text>
                </View>
              </View>
              <Text style={styles.complaintDescription} numberOfLines={2}>
                {complaint.description}
              </Text>
              <View
                style={[
                  styles.statusBadge,
                  { backgroundColor: getStatusBg(complaint.status) },
                ]}
              >
                <Text
                  style={[
                    styles.statusText,
                    { color: getStatusColor(complaint.status) },
                  ]}
                >
                  {getStatusLabel(complaint.status)}
                </Text>
              </View>
            </View>
            </Pressable>
          ))}
        </View>
      </ScrollView>

      <Pressable
        style={[styles.fab, { bottom: 70 + insets.bottom }]}
        onPress={() => router.push("/raise-complaint")}
      >
        <Plus size={28} color="#ffffff" strokeWidth={2.5} />
      </Pressable>

      <View style={[styles.bottomNav, { paddingBottom: insets.bottom }]}>
        <Pressable style={styles.navItem}>
          <Home size={24} color="#3b82f6" strokeWidth={2} />
          <Text style={[styles.navLabel, styles.activeNavLabel]}>Home</Text>
        </Pressable>
        <Pressable
          style={styles.navItem}
          onPress={() => router.push("/raise-complaint")}
        >
          <Plus size={24} color="#64748b" strokeWidth={2} />
          <Text style={styles.navLabel}>Action</Text>
        </Pressable>
        <Pressable
          style={styles.navItem}
          onPress={() => router.push("/raiser-profile")}
        >
          <User size={24} color="#64748b" strokeWidth={2} />
          <Text style={styles.navLabel}>Profile</Text>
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
  },
  header: {
    marginBottom: 24,
  },
  greeting: {
    fontSize: 28,
    fontWeight: "700" as const,
    color: "#1e293b",
    marginBottom: 4,
  },
  subGreeting: {
    fontSize: 14,
    color: "#64748b",
  },
  statsContainer: {
    flexDirection: "row",
    gap: 12,
    marginBottom: 24,
  },
  statCard: {
    flex: 1,
    borderRadius: 16,
    padding: 16,
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
  },
  raisedCard: {
    backgroundColor: "#dbeafe",
  },
  progressCard: {
    backgroundColor: "#fef3c7",
  },
  resolvedCard: {
    backgroundColor: "#d1fae5",
  },
  statNumber: {
    fontSize: 28,
    fontWeight: "700" as const,
    marginBottom: 4,
  },
  raisedNumber: {
    color: "#1e40af",
  },
  progressNumber: {
    color: "#92400e",
  },
  resolvedNumber: {
    color: "#065f46",
  },
  statLabel: {
    fontSize: 12,
    fontWeight: "600" as const,
  },
  raisedLabel: {
    color: "#1e40af",
  },
  progressLabel: {
    color: "#92400e",
  },
  resolvedLabel: {
    color: "#065f46",
  },
  complaintsSection: {
    gap: 16,
  },
  complaintCard: {
    backgroundColor: "#ffffff",
    borderRadius: 16,
    padding: 16,
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
  },
  complaintHeader: {
    flexDirection: "row",
    marginBottom: 12,
    gap: 12,
  },
  complaintImage: {
    width: 56,
    height: 56,
    borderRadius: 12,
    backgroundColor: "#e2e8f0",
  },
  complaintInfo: {
    flex: 1,
    justifyContent: "center",
  },
  complaintTitle: {
    fontSize: 16,
    fontWeight: "600" as const,
    color: "#1e293b",
    marginBottom: 4,
  },
  complaintDate: {
    fontSize: 12,
    color: "#94a3b8",
  },
  complaintDescription: {
    fontSize: 14,
    color: "#64748b",
    lineHeight: 20,
    marginBottom: 12,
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
  fab: {
    position: "absolute",
    right: 20,
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: "#3b82f6",
    alignItems: "center",
    justifyContent: "center",
    elevation: 4,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
  },
  bottomNav: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    flexDirection: "row",
    backgroundColor: "#ffffff",
    borderTopWidth: 1,
    borderTopColor: "#e2e8f0",
    paddingTop: 12,
    paddingHorizontal: 20,
  },
  navItem: {
    flex: 1,
    alignItems: "center",
    gap: 4,
  },
  navLabel: {
    fontSize: 12,
    color: "#64748b",
    fontWeight: "500" as const,
  },
  activeNavLabel: {
    color: "#3b82f6",
  },
});
