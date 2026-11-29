import { Report } from '../types';

const STORAGE_KEY = 'nammaguard_reports_v1';

export const getReports = (): Report[] => {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    if (!data) return [];
    return JSON.parse(data);
  } catch (e) {
    console.error('Failed to load reports from localStorage', e);
    return [];
  }
};

export const saveReport = (report: Report): void => {
  try {
    const reports = getReports();
    reports.unshift(report);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(reports));
  } catch (e) {
    console.error('Failed to save report to localStorage', e);
  }
};

export const updateReportStatus = (id: string, newStatus: Report['status'], note?: string): void => {
  try {
    const reports = getReports();
    const updated = reports.map(r => {
      if (r.id === id) {
        return {
          ...r,
          status: newStatus,
          statusHistory: [
            ...r.statusHistory,
            { status: newStatus, timestamp: Date.now(), note }
          ]
        };
      }
      return r;
    });
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  } catch (e) {
    console.error('Failed to update report status', e);
  }
};

export const checkDuplicateReports = (lat: number, lng: number, category: string): Report[] => {
  const reports = getReports();
  // Simple proximity check (approx 500m radius)
  return reports.filter(r => {
    if (r.category !== category || r.status === 'Resolved' || r.status === 'Rejected') return false;
    const distance = Math.sqrt(Math.pow(r.location.lat - lat, 2) + Math.pow(r.location.lng - lng, 2));
    return distance < 0.005; // rough degrees for ~500m
  });
};

export const assessPriority = (category: string, description: string): Report['priority'] => {
  const text = description.toLowerCase();
  if (category === 'flood' && (text.includes('severe') || text.includes('house') || text.includes('danger') || text.includes('deep'))) {
    return 'Critical';
  }
  if (category === 'traffic' && (text.includes('accident') || text.includes('injury'))) {
    return 'Critical';
  }
  if (text.includes('urgent') || text.includes('overflow') || text.includes('blocked')) {
    return 'High';
  }
  if (category === 'waste') return 'Medium';
  return 'Low';
};
