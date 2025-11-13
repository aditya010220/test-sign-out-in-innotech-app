import {
  View,
  Text,
  StyleSheet,
  Pressable,
  ScrollView,
  TextInput,
  Image,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import { Stack, useLocalSearchParams, useRouter } from "expo-router";
import { useComplaints } from "@/contexts/ComplaintContext";
import { ArrowLeft, Edit3, Save, X } from "lucide-react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useState } from "react";

export default function ComplaintDetailScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const params = useLocalSearchParams();
  const { complaints, updateComplaintStatus } = useComplaints();

  const complaintId = params.id as string;
  const complaint = complaints.find((c) => c.id === complaintId);

  const [isEditing, setIsEditing] = useState(false);
  const [editedData, setEditedData] = useState({
    title: complaint?.title || "",
    description: complaint?.description || "",
    category: complaint?.category || "",
  });

  if (!complaint) {
    return (
      <View style={styles.container}>
        <Stack.Screen options={{ headerShown: false }} />
        <View style={[styles.header, { paddingTop: insets.top + 16 }]}>
          <Pressable
            style={styles.backButton}
            onPress={() => router.back()}
          >
            <ArrowLeft size={24} color="#1e293b" strokeWidth={2} />
          </Pressable>
          <Text style={styles.headerTitle}>Complaint Details</Text>
          <View style={styles.headerSpacer} />
        </View>
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyText}>Complaint not found</Text>
        </View>
      </View>
    );
  }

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

  const handleSaveChanges = () => {
    // Update complaint (in a real app, this would call an API)
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditedData({
      title: complaint.title,
      description: complaint.description,
      category: complaint.category || "",
    });
    setIsEditing(false);
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <Stack.Screen options={{ headerShown: false }} />

      <View style={[styles.header, { paddingTop: insets.top + 16 }]}>
        <Pressable
          style={styles.backButton}
          onPress={() => router.back()}
        >
          <ArrowLeft size={24} color="#1e293b" strokeWidth={2} />
        </Pressable>
        <Text style={styles.headerTitle}>Complaint Details</Text>
        <Pressable
          style={styles.editIconButton}
          onPress={() => setIsEditing(!isEditing)}
        >
          {isEditing ? (
            <X size={24} color="#ef4444" strokeWidth={2} />
          ) : (
            <Edit3 size={24} color="#3b82f6" strokeWidth={2} />
          )}
        </Pressable>
      </View>

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={[
          styles.scrollContent,
          { paddingBottom: insets.bottom + 20 },
        ]}
      >
        {complaint.image && (
          <Image
            source={{ uri: complaint.image }}
            style={styles.complaintImage}
          />
        )}

        <View style={styles.contentSection}>
          {isEditing ? (
            <View style={styles.editForm}>
              <View style={styles.inputGroup}>
                <Text style={styles.label}>Title *</Text>
                <TextInput
                  style={styles.input}
                  value={editedData.title}
                  onChangeText={(text) =>
                    setEditedData({ ...editedData, title: text })
                  }
                  placeholder="Enter title"
                  placeholderTextColor="#94a3b8"
                />
              </View>

              <View style={styles.inputGroup}>
                <Text style={styles.label}>Category</Text>
                <TextInput
                  style={styles.input}
                  value={editedData.category}
                  onChangeText={(text) =>
                    setEditedData({ ...editedData, category: text })
                  }
                  placeholder="Enter category"
                  placeholderTextColor="#94a3b8"
                />
              </View>

              <View style={styles.inputGroup}>
                <Text style={styles.label}>Description *</Text>
                <TextInput
                  style={[styles.input, styles.textArea]}
                  value={editedData.description}
                  onChangeText={(text) =>
                    setEditedData({ ...editedData, description: text })
                  }
                  placeholder="Enter description"
                  placeholderTextColor="#94a3b8"
                  multiline
                  numberOfLines={6}
                  textAlignVertical="top"
                />
              </View>

              <View style={styles.buttonGroup}>
                <Pressable
                  style={styles.saveButton}
                  onPress={handleSaveChanges}
                >
                  <Save size={18} color="#ffffff" strokeWidth={2} />
                  <Text style={styles.saveButtonText}>Save Changes</Text>
                </Pressable>
                <Pressable
                  style={styles.cancelButton}
                  onPress={handleCancel}
                >
                  <Text style={styles.cancelButtonText}>Cancel</Text>
                </Pressable>
              </View>
            </View>
          ) : (
            <View style={styles.viewForm}>
              <View style={styles.infoGroup}>
                <Text style={styles.infoLabel}>Title</Text>
                <Text style={styles.infoValue}>{complaint.title}</Text>
              </View>

              <View style={styles.infoGroup}>
                <Text style={styles.infoLabel}>Category</Text>
                <Text style={styles.infoValue}>
                  {complaint.category || "Not specified"}
                </Text>
              </View>

              <View style={styles.infoGroup}>
                <Text style={styles.infoLabel}>Description</Text>
                <Text style={styles.infoValue}>{complaint.description}</Text>
              </View>

              <View style={styles.divider} />

              <View style={styles.infoGroup}>
                <Text style={styles.infoLabel}>Status</Text>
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

              <View style={styles.infoGroup}>
                <Text style={styles.infoLabel}>Raised By</Text>
                <Text style={styles.infoValue}>{complaint.raisedBy}</Text>
              </View>

              <View style={styles.infoGroup}>
                <Text style={styles.infoLabel}>Raised Date</Text>
                <Text style={styles.infoValue}>{complaint.raisedDate}</Text>
              </View>

              <View style={styles.infoGroup}>
                <Text style={styles.infoLabel}>Complaint ID</Text>
                <Text style={styles.infoValue}>{complaint.id}</Text>
              </View>
            </View>
          )}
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
  header: {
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
  editIconButton: {
    width: 40,
    height: 40,
    alignItems: "center",
    justifyContent: "center",
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: "600" as const,
    color: "#1e293b",
    flex: 1,
    textAlign: "center",
  },
  headerSpacer: {
    width: 40,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 40,
  },
  complaintImage: {
    width: "100%",
    height: 250,
    backgroundColor: "#e2e8f0",
  },
  contentSection: {
    padding: 20,
  },
  viewForm: {
    gap: 20,
  },
  editForm: {
    gap: 20,
  },
  infoGroup: {
    marginBottom: 12,
  },
  inputGroup: {
    gap: 8,
  },
  infoLabel: {
    fontSize: 12,
    fontWeight: "600" as const,
    color: "#64748b",
    textTransform: "uppercase" as const,
    marginBottom: 4,
    letterSpacing: 0.5,
  },
  label: {
    fontSize: 14,
    fontWeight: "600" as const,
    color: "#1e293b",
  },
  infoValue: {
    fontSize: 16,
    fontWeight: "500" as const,
    color: "#1e293b",
    lineHeight: 24,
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
  textArea: {
    minHeight: 120,
    paddingTop: 14,
  },
  statusBadge: {
    alignSelf: "flex-start",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
    marginTop: 4,
  },
  statusText: {
    fontSize: 12,
    fontWeight: "600" as const,
  },
  divider: {
    height: 1,
    backgroundColor: "#e2e8f0",
    marginVertical: 12,
  },
  buttonGroup: {
    flexDirection: "column",
    gap: 12,
    marginTop: 12,
  },
  saveButton: {
    backgroundColor: "#10b981",
    borderRadius: 12,
    paddingVertical: 14,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    elevation: 2,
    shadowColor: "#10b981",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
  },
  saveButtonText: {
    fontSize: 16,
    fontWeight: "600" as const,
    color: "#ffffff",
  },
  cancelButton: {
    backgroundColor: "#ffffff",
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#e2e8f0",
  },
  cancelButtonText: {
    fontSize: 16,
    fontWeight: "600" as const,
    color: "#64748b",
  },
  emptyContainer: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
  },
  emptyText: {
    fontSize: 16,
    color: "#64748b",
  },
});
