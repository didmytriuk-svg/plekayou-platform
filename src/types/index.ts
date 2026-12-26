export type UserRole = "admin" | "volunteer" | "student";
export type ApplicationType = "student" | "volunteer" | "partner";
export type ApplicationStatus = "pending" | "approved" | "rejected";
export type PairStatus = "active" | "completed" | "cancelled";

export interface Profile {
  id: string;
  email: string;
  full_name: string;
  role: UserRole;
  avatar_url?: string;
  bio?: string;
  telegram?: string;
  phone?: string;
  created_at: string;
  updated_at: string;
}

export interface Stream {
  id: string;
  title: string;
  name?: string;
  slug: string;
  start_date: string;
  end_date?: string;
  is_active: boolean;
  created_at: string;
}

export interface Pair {
  id: string;
  stream_id?: string;
  student_id: string;
  volunteer_id: string;
  subject: string;
  status: PairStatus;
  schedule_details?: string;
  created_at: string;
  updated_at: string;
}

export interface Application {
  id: string;
  type: ApplicationType;
  full_name: string;
  email: string;
  phone: string;
  telegram: string;
  stream_id?: string;
  details: Record<string, unknown>;
  status: ApplicationStatus;
  admin_notes?: string;
  created_at: string;
  updated_at: string;
}

export interface Opportunity {
  id: string;
  title: string;
  category: string;
  description: string;
  link: string;
  deadline?: string;
  is_active: boolean;
  created_at: string;
}

export interface EventItem {
  id: string;
  title: string;
  slug: string;
  description: string;
  event_date: string;
  location: string;
  registration_url?: string;
  is_active: boolean;
  created_at: string;
}

export interface MaterialItem {
  id: string;
  title: string;
  subject: string;
  category: string;
  file_url: string;
  file_type: string;
  created_at: string;
}

export interface Partner {
  id: string;
  name: string;
  logo_url: string;
  website_url?: string;
  order_index: number;
  created_at: string;
}