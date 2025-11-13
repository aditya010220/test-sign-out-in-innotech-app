import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Pressable,
} from "react-native";
import { Stack, useRouter } from "expo-router";
import { Home, Plus, User, Edit3, LogOut } from "lucide-react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useComplaints } from "@/contexts/ComplaintContext";

export default function RaiserProfile() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { setCurrentRole, setCurrentUser } = useComplaints();

  const handleEditProfile = () => {
    router.push("/edit-raiser-profile");
  };

  const handleSignOut = () => {
    setCurrentRole(null);
    setCurrentUser("");
    router.replace("/sign-in");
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
        <View style={styles.profileSection}>
          <View style={styles.avatarContainer}>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>AM</Text>
            </View>
          </View>

          <Text style={styles.name}>Aditya Maurya</Text>
          <View style={styles.roleBadge}>
            <Text style={styles.roleText}>Complaint Raiser</Text>
          </View>

          <View style={styles.actionButtons}>
            <Pressable style={styles.editButton} onPress={handleEditProfile}>
              <Edit3 size={16} color="#3b82f6" strokeWidth={2} />
              <Text style={styles.editButtonText}>Edit Profile</Text>
            </Pressable>
            <Pressable style={styles.signOutButton} onPress={handleSignOut}>
              <LogOut size={16} color="#1e293b" strokeWidth={2} />
              <Text style={styles.signOutButtonText}>Sign Out</Text>
            </Pressable>
          </View>
        </View>

        <View style={styles.infoSection}>
          <Text style={styles.sectionTitle}>Account Information</Text>

          <View style={styles.infoCard}>
            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>Email</Text>
              <Text style={styles.infoValue}>aditya.maurya@example.com</Text>
            </View>
            <View style={styles.divider} />
            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>Phone</Text>
              <Text style={styles.infoValue}>+91 98765 43210</Text>
            </View>
            <View style={styles.divider} />
            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>Member Since</Text>
              <Text style={styles.infoValue}>January 2025</Text>
            </View>
          </View>
        </View>

        <View style={styles.infoSection}>
          <Text style={styles.sectionTitle}>Settings</Text>

          <View style={styles.infoCard}>
            <Pressable style={styles.settingRow}>
              <Text style={styles.settingLabel}>Notifications</Text>
              <Text style={styles.settingValue}>Enabled</Text>
            </Pressable>
            <View style={styles.divider} />
            <Pressable style={styles.settingRow}>
              <Text style={styles.settingLabel}>Language</Text>
              <Text style={styles.settingValue}>English</Text>
            </Pressable>
            <View style={styles.divider} />
            <Pressable style={styles.settingRow}>
              <Text style={styles.settingLabel}>Privacy Policy</Text>
              <Text style={styles.settingArrow}>›</Text>
            </Pressable>
          </View>
        </View>
      </ScrollView>

      <View style={[styles.bottomNav, { paddingBottom: insets.bottom }]}>
        <Pressable
          style={styles.navItem}
          onPress={() => router.push("/raiser-dashboard")}
        >
          <Home size={24} color="#64748b" strokeWidth={2} />
          <Text style={styles.navLabel}>Home</Text>
        </Pressable>
        <Pressable
          style={styles.navItem}
          onPress={() => router.push("/raise-complaint")}
        >
          <Plus size={24} color="#64748b" strokeWidth={2} />
          <Text style={styles.navLabel}>Action</Text>
        </Pressable>
        <Pressable style={styles.navItem}>
          <User size={24} color="#3b82f6" strokeWidth={2} />
          <Text style={[styles.navLabel, styles.activeNavLabel]}>Profile</Text>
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
  profileSection: {
    alignItems: "center",
    paddingVertical: 32,
  },
  avatarContainer: {
    marginBottom: 20,
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: "#3b82f6",
    alignItems: "center",
    justifyContent: "center",
    elevation: 4,
    shadowColor: "#3b82f6",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
  },
  avatarText: {
    fontSize: 36,
    fontWeight: "700" as const,
    color: "#ffffff",
  },
  name: {
    fontSize: 26,
    fontWeight: "700" as const,
    color: "#1e293b",
    marginBottom: 8,
  },
  roleBadge: {
    backgroundColor: "#dbeafe",
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    marginBottom: 24,
  },
  roleText: {
    fontSize: 14,
    fontWeight: "600" as const,
    color: "#1e40af",
  },
  actionButtons: {
    flexDirection: "row",
    gap: 12,
  },
  editButton: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    backgroundColor: "#dbeafe",
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 12,
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
  },
  editButtonText: {
    fontSize: 14,
    fontWeight: "600" as const,
    color: "#3b82f6",
  },
  signOutButton: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    backgroundColor: "#e2e8f0",
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 12,
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
  },
  signOutButtonText: {
    fontSize: 14,
    fontWeight: "600" as const,
    color: "#1e293b",
  },

  infoSection: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "700" as const,
    color: "#1e293b",
    marginBottom: 12,
  },
  infoCard: {
    backgroundColor: "#ffffff",
    borderRadius: 16,
    padding: 20,
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
  },
  infoRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 12,
  },
  infoLabel: {
    fontSize: 14,
    color: "#64748b",
    fontWeight: "500" as const,
  },
  infoValue: {
    fontSize: 14,
    color: "#1e293b",
    fontWeight: "600" as const,
  },
  divider: {
    height: 1,
    backgroundColor: "#e2e8f0",
  },
  settingRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 12,
  },
  settingLabel: {
    fontSize: 14,
    color: "#1e293b",
    fontWeight: "500" as const,
  },
  settingValue: {
    fontSize: 14,
    color: "#64748b",
    fontWeight: "500" as const,
  },
  settingArrow: {
    fontSize: 24,
    color: "#94a3b8",
    fontWeight: "300" as const,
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
