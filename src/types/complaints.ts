// Types for product complaints and batch registry used by demo data

export type ComplaintStatus = 'open' | 'investigating' | 'resolved' | 'closed';

export interface ProductComplaint {
  id: string;
  user_id: string;
  verification_id?: string | null;
  batch_number: string;
  brand_name: string;
  crop_type: string;
  district: string;
  issue_type: string;
  description: string;
  days_since_sowing?: number;
  severity_score?: number;
  field_image_url?: string | null;
  status: ComplaintStatus;
  created_at: string;
  updated_at: string;
}

export type BatchRiskLevel = 'low' | 'normal' | 'suspicious' | 'high_risk';

export interface BatchRiskRegistry {
  batch_number: string;
  brand_name: string;
  total_complaints: number;
  unique_districts: number;
  risk_level: BatchRiskLevel;
  last_complaint_at: string;
  updated_at: string;
}

export interface ComplaintStats {
  highRiskBatchesCount: number;
  todayComplaintsCount: number;
  worstPerformingDistrict?: string;
}
