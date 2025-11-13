xport type ComplaintStatus = "pending" | "in-progress" | "resolved";

export type UserRole = "raiser" | "solver";

export interface Complaint {
  id: string;
  title: string;
  description: string;
  status: ComplaintStatus;
  raisedBy: string;
  raisedDate: string;
  image?: string;
  category?: string;
}