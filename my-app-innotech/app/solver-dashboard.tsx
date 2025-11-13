import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Pressable,
  Image,
  TextInput,
  Modal,
} from "react-native";
import { Stack, useRouter } from "expo-router";
import { useComplaints } from "@/contexts/ComplaintContext";
import { Home, Plus, User, Search, X, Camera } from "lucide-react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useState } from "react";
import * as ImagePicker from "expo-image-picker";

export default function SolverDashboard() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { complaints, getStatsByRole, updateComplaintStatus, currentUser } =
    useComplaints();
  const [searchQuery, setSearchQuery] = useState<string>("");

  const stats = getStatsByRole();
  const [showForm, setShowForm] = useState<boolean>(false);
  const [selectedComplaintId, setSelectedComplaintId] = useState<string>("");
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);

  const getComplaintById = (id: string) => {
    return complaints.find((c) => c.id === id);
  };

  const filteredComplaints = complaints.filter(
    (c) =>
      c.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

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

  const handleOpenForm = (complaintId: string) => {
    setSelectedComplaintId(complaintId);
    setUploadedImage(null);
    setShowForm(true);
  };

  const handleCloseForm = () => {
    setShowForm(false);
    setSelectedComplaintId("");
    setUploadedImage(null);
  };

  const pickImage = async () => {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== "granted") {
      alert("Camera roll permission is required to upload proof of work");
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [4, 3],
      quality: 0.8,
    });

    if (!result.canceled) {
      setUploadedImage(result.assets[0].uri);
    }
  };

  const removeImage = () => {
    setUploadedImage(null);
  };

  const handleSubmit = () => {
    if (uploadedImage && selectedComplaintId) {
      updateComplaintStatus(selectedComplaintId, "resolved");
      handleCloseForm();
    }
  };

  return (
    <View style={styles.container}>
      <Stack.Screen options={{ headerShown: false }} />

      <View
        style={[
          styles.headerContainer,
          {
            paddingTop: insets.top + 20,
          },
        ]}
      >
        <View style={styles.header}>
          <View>
            <Text style={styles.greeting}>Welcome, Solver 👷</Text>
            <Text style={styles.subGreeting}>{currentUser}</Text>
          </View>
        </View>

        <Text style={styles.assignedText}>
          Here are the complaints assigned to you
        </Text>

        <View style={styles.statsContainer}>
          <View style={[styles.statCard, styles.pendingCard]}>
            <Text style={[styles.statNumber, styles.pendingNumber]}>
              {stats.pending}
            </Text>
            <Text style={[styles.statLabel, styles.pendingLabel]}>Pending</Text>
          </View>
          <View style={[styles.statCard, styles.progressCard]}>
            <Text style={[styles.statNumber, styles.progressNumber]}>
              {stats.inProgress}
            </Text>
            <Text style={[styles.statLabel, styles.progressLabel]}>
              In Progress
            </Text>
          </View>
          <View style={[styles.statCard, styles.solvedCard]}>
            <Text style={[styles.statNumber, styles.solvedNumber]}>
              {stats.solved}
            </Text>
            <Text style={[styles.statLabel, styles.solvedLabel]}>Solved</Text>
          </View>
        </View>
      </View>

      <View style={styles.searchSection}>
        <Text style={styles.sectionTitle}>Search complaints</Text>
        <View style={styles.searchContainer}>
          <Search size={20} color="#94a3b8" />
          <TextInput
            style={styles.searchInput}
            placeholder="Search complaints..."
            placeholderTextColor="#94a3b8"
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
        </View>
      </View>

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={[
          styles.scrollContent,
          { paddingBottom: 80 + insets.bottom },
        ]}
      >
        <View style={styles.complaintsSection}>
          {filteredComplaints.map((complaint) => (
            <View key={complaint.id} style={styles.complaintCard}>
              <View style={styles.complaintHeader}>
                {complaint.image && (
                  <Image
                    source={{ uri: complaint.image }}
                    style={styles.complaintImage}
                  />
                )}
                <View style={styles.complaintInfo}>
                  <Text style={styles.complaintTitle}>{complaint.title}</Text>
                  <Text style={styles.userName}>
                    {complaint.raisedBy} • {complaint.raisedDate}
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
                  {complaint.status === "pending"
                    ? "Pending"
                    : complaint.status === "in-progress"
                      ? "In Progress"
                      : "Solved"}
                </Text>
              </View>

              {complaint.status !== "resolved" && (
                <View style={styles.actionButtons}>
                  {complaint.status === "pending" && (
                    <Pressable
                      style={[styles.actionButton, styles.progressButton]}
                      onPress={() =>
                        updateComplaintStatus(complaint.id, "in-progress")
                      }
                    >
                      <Text style={styles.progressButtonText}>
                        Mark In Progress
                      </Text>
                    </Pressable>
                  )}
                  <Pressable
                    style={[styles.actionButton, styles.solveButton]}
                    onPress={() => handleOpenForm(complaint.id)}
                  >
                    <Text style={styles.solveButtonText}>Solve Now</Text>
                  </Pressable>
                </View>
              )}
            </View>
          ))}
        </View>
      </ScrollView>

      <View style={[styles.bottomNav, { paddingBottom: insets.bottom }]}>
        <Pressable style={styles.navItem}>
          <Home size={24} color="#f59e0b" strokeWidth={2} />
          <Text style={[styles.navLabel, styles.activeNavLabel]}>Home</Text>
        </Pressable>
        <Pressable
          style={styles.navItem}
          onPress={() => {
            const pendingComplaint = complaints.find((c) => c.status === "pending");
            if (pendingComplaint) {
              handleOpenForm(pendingComplaint.id);
            }
          }}
        >
          <Plus size={24} color="#64748b" strokeWidth={2} />
          <Text style={styles.navLabel}>Action</Text>
        </Pressable>
        <Pressable
          style={styles.navItem}
          onPress={() => router.push("/solver-profile")}
        >
          <User size={24} color="#64748b" strokeWidth={2} />
          <Text style={styles.navLabel}>Profile</Text>
        </Pressable>
      </View>

      <Modal
        visible={showForm}
        animationType="slide"
        transparent={true}
        onRequestClose={handleCloseForm}
      >
        <View style={styles.modalOverlay}>
          <View style={[styles.modalContent, { paddingBottom: insets.bottom + 20 }]}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Solve Complaint</Text>
              <Pressable onPress={handleCloseForm} style={styles.closeButton}>
                <X size={24} color="#64748b" />
              </Pressable>
            </View>

            <ScrollView style={styles.formScroll} showsVerticalScrollIndicator={false}>
              {getComplaintById(selectedComplaintId) && (
                <>
                  <View style={styles.sectionLabel}>
                    <Text style={styles.sectionLabelText}>Complaint Details (Read-only)</Text>
                  </View>

                  <View style={styles.formGroup}>
                    <Text style={styles.label}>Title</Text>
                    <View style={styles.readOnlyInput}>
                      <Text style={styles.readOnlyText}>
                        {getComplaintById(selectedComplaintId)?.title}
                      </Text>
                    </View>
                  </View>

                  <View style={styles.formGroup}>
                    <Text style={styles.label}>Category</Text>
                    <View style={styles.readOnlyInput}>
                      <Text style={styles.readOnlyText}>
                        {getComplaintById(selectedComplaintId)?.category || "N/A"}
                      </Text>
                    </View>
                  </View>

                  <View style={styles.formGroup}>
                    <Text style={styles.label}>Description</Text>
                    <View style={[styles.readOnlyInput, styles.readOnlyTextArea]}>
                      <Text style={styles.readOnlyText}>
                        {getComplaintById(selectedComplaintId)?.description}
                      </Text>
                    </View>
                  </View>

                  <View style={styles.divider} />

                  <View style={styles.sectionLabel}>
                    <Text style={styles.sectionLabelText}>Upload Proof of Work</Text>
                  </View>

                  {uploadedImage ? (
                    <View style={styles.imagePreviewContainer}>
                      <Image source={{ uri: uploadedImage }} style={styles.imagePreview} />
                      <Pressable
                        style={styles.removeImageButton}
                        onPress={removeImage}
                      >
                        <X size={20} color="#ffffff" strokeWidth={2.5} />
                      </Pressable>
                    </View>
                  ) : (
                    <Pressable style={styles.imageButton} onPress={pickImage}>
                      <Camera size={24} color="#3b82f6" strokeWidth={2} />
                      <Text style={styles.imageButtonText}>Upload Image *</Text>
                    </Pressable>
                  )}

                  <Pressable
                    style={[
                      styles.submitButton,
                      !uploadedImage && styles.submitButtonDisabled,
                    ]}
                    onPress={handleSubmit}
                    disabled={!uploadedImage}
                  >
                    <Text style={styles.submitButtonText}>Mark as Resolved</Text>
                  </Pressable>
                </>
              )}
            </ScrollView>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0f172a",
  },
  headerContainer: {
    backgroundColor: "#0f172a",
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  header: {
    marginBottom: 12,
  },
  greeting: {
    fontSize: 28,
    fontWeight: "700" as const,
    color: "#ffffff",
    marginBottom: 4,
  },
  subGreeting: {
    fontSize: 14,
    color: "#94a3b8",
  },
  assignedText: {
    fontSize: 14,
    color: "#cbd5e1",
    marginBottom: 20,
  },
  statsContainer: {
    flexDirection: "row",
    gap: 12,
  },
  statCard: {
    flex: 1,
    borderRadius: 16,
    padding: 16,
  },
  pendingCard: {
    backgroundColor: "#fee2e2",
  },
  progressCard: {
    backgroundColor: "#fef3c7",
  },
  solvedCard: {
    backgroundColor: "#d1fae5",
  },
  statNumber: {
    fontSize: 28,
    fontWeight: "700" as const,
    marginBottom: 4,
  },
  pendingNumber: {
    color: "#991b1b",
  },
  progressNumber: {
    color: "#92400e",
  },
  solvedNumber: {
    color: "#065f46",
  },
  statLabel: {
    fontSize: 12,
    fontWeight: "600" as const,
  },
  pendingLabel: {
    color: "#991b1b",
  },
  progressLabel: {
    color: "#92400e",
  },
  solvedLabel: {
    color: "#065f46",
  },
  searchSection: {
    backgroundColor: "#0f172a",
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: "600" as const,
    color: "#ffffff",
    marginBottom: 12,
  },
  searchContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#1e293b",
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    gap: 12,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    color: "#ffffff",
  },
  scrollView: {
    flex: 1,
    backgroundColor: "#f8fafc",
  },
  scrollContent: {
    padding: 20,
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
  userName: {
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
    marginBottom: 12,
  },
  statusText: {
    fontSize: 12,
    fontWeight: "600" as const,
  },
  actionButtons: {
    flexDirection: "row",
    gap: 12,
  },
  actionButton: {
    flex: 1,
    borderRadius: 10,
    paddingVertical: 12,
    alignItems: "center",
  },
  progressButton: {
    backgroundColor: "#fef3c7",
  },
  solveButton: {
    backgroundColor: "#3b82f6",
  },
  progressButtonText: {
    fontSize: 14,
    fontWeight: "600" as const,
    color: "#92400e",
  },
  solveButtonText: {
    fontSize: 14,
    fontWeight: "600" as const,
    color: "#ffffff",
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
    color: "#f59e0b",
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.5)",
    justifyContent: "flex-end",
  },
  modalContent: {
    backgroundColor: "#ffffff",
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    paddingTop: 20,
    paddingHorizontal: 20,
    maxHeight: "90%",
  },
  modalHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 24,
  },
  modalTitle: {
    fontSize: 24,
    fontWeight: "700" as const,
    color: "#1e293b",
  },
  closeButton: {
    padding: 4,
  },
  formScroll: {
    flex: 1,
  },
  formGroup: {
    marginBottom: 20,
  },
  label: {
    fontSize: 16,
    fontWeight: "600" as const,
    color: "#1e293b",
    marginBottom: 8,
  },
  input: {
    backgroundColor: "#f8fafc",
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 14,
    fontSize: 16,
    color: "#1e293b",
    borderWidth: 1,
    borderColor: "#e2e8f0",
  },
  textArea: {
    minHeight: 100,
    paddingTop: 14,
  },
  submitButton: {
    backgroundColor: "#3b82f6",
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: "center",
    marginTop: 10,
    marginBottom: 20,
  },
  submitButtonText: {
    fontSize: 16,
    fontWeight: "600" as const,
    color: "#ffffff",
  },
  submitButtonDisabled: {
    backgroundColor: "#cbd5e1",
  },
  sectionLabel: {
    marginBottom: 12,
  },
  sectionLabelText: {
    fontSize: 14,
    fontWeight: "600" as const,
    color: "#64748b",
    textTransform: "uppercase" as const,
    letterSpacing: 0.5,
  },
  readOnlyInput: {
    backgroundColor: "#f1f5f9",
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderWidth: 1,
    borderColor: "#cbd5e1",
  },
  readOnlyText: {
    fontSize: 16,
    color: "#475569",
    fontWeight: "500" as const,
    lineHeight: 24,
  },
  readOnlyTextArea: {
    minHeight: 100,
    justifyContent: "flex-start",
  },
  divider: {
    height: 1,
    backgroundColor: "#e2e8f0",
    marginVertical: 20,
  },
  imagePreviewContainer: {
    position: "relative",
    borderRadius: 12,
    overflow: "hidden",
    backgroundColor: "#ffffff",
    borderWidth: 1,
    borderColor: "#e2e8f0",
    marginBottom: 20,
  },
  imagePreview: {
    width: "100%",
    height: 200,
  },
  removeImageButton: {
    position: "absolute",
    top: 8,
    right: 8,
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: "#ef4444",
    alignItems: "center",
    justifyContent: "center",
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
  },
  imageButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 12,
    backgroundColor: "#eff6ff",
    borderRadius: 12,
    paddingVertical: 16,
    borderWidth: 2,
    borderColor: "#dbeafe",
    borderStyle: "dashed",
    marginBottom: 20,
  },
  imageButtonText: {
    fontSize: 16,
    fontWeight: "600" as const,
    color: "#3b82f6",
  },
});
