import createContextHook from "@nkzw/create-context-hook";
import { useState, useCallback, useMemo } from "react";
import { Complaint, ComplaintStatus, UserRole } from "@/types/complaint";
import { mockComplaints } from "@/mocks/complaints";

export const [ComplaintProvider, useComplaints] = createContextHook(() => {
  const [complaints, setComplaints] = useState<Complaint[]>(mockComplaints);
  const [currentRole, setCurrentRole] = useState<UserRole | null>(null);
  const [currentUser, setCurrentUser] = useState<string>("Aditya");

  const addComplaint = useCallback(
    (complaint: Omit<Complaint, "id" | "raisedDate">) => {
      const newComplaint: Complaint = {
        ...complaint,
        id: Date.now().toString(),
        raisedDate: new Date().toLocaleDateString("en-GB", {
          day: "numeric",
          month: "short",
          year: "numeric",
        }),
      };
      setComplaints((prev) => [newComplaint, ...prev]);
    },
    []
  );

  const updateComplaintStatus = useCallback(
    (id: string, status: ComplaintStatus) => {
      setComplaints((prev) =>
        prev.map((complaint) =>
          complaint.id === id ? { ...complaint, status } : complaint
        )
      );
    },
    []
  );

  const getStatsByRole = useCallback(() => {
    if (currentRole === "raiser") {
      const userComplaints = complaints.filter(
        (c) => c.raisedBy === currentUser
      );
      return {
        raised: userComplaints.length,
        inProgress: userComplaints.filter((c) => c.status === "in-progress")
          .length,
        resolved: userComplaints.filter((c) => c.status === "resolved").length,
      };
    } else {
      return {
        pending: complaints.filter((c) => c.status === "pending").length,
        inProgress: complaints.filter((c) => c.status === "in-progress").length,
        solved: complaints.filter((c) => c.status === "resolved").length,
      };
    }
  }, [complaints, currentRole, currentUser]);

  const getUserComplaints = useCallback(() => {
    return complaints.filter((c) => c.raisedBy === currentUser);
  }, [complaints, currentUser]);

  return useMemo(
    () => ({
      complaints,
      currentRole,
      currentUser,
      setCurrentRole,
      setCurrentUser,
      addComplaint,
      updateComplaintStatus,
      getStatsByRole,
      getUserComplaints,
    }),
    [
      complaints,
      currentRole,
      currentUser,
      setCurrentRole,
      setCurrentUser,
      addComplaint,
      updateComplaintStatus,
      getStatsByRole,
      getUserComplaints,
    ]
  );
});
