export interface Report {
  id: string;
  category: 'flood' | 'waste' | 'traffic';
  subcategory: string;
  description: string;
  location: {
    lat: number;
    lng: number;
    address: string;
  };
  timestamp: number;
  evidence: {
    imageUrl?: string;
    audioUrl?: string;
  };
  priority: 'Low' | 'Medium' | 'High' | 'Critical';
  aiAnalysis?: {
    detectedObjects?: string[];
    confidence?: number;
    notes?: string;
  };
  status: 'Submitted' | 'Under Review' | 'Action Required' | 'Resolved' | 'Rejected';
  statusHistory: Array<{
    status: string;
    timestamp: number;
    note?: string;
  }>;
}