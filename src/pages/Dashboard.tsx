import { getReports } from '../utils/storage';
import { CheckCircle2, AlertCircle } from 'lucide-react';

export default function Dashboard() {
  const reports = getReports();
  const total = reports.length;
  const pending = reports.filter(r => r.status === 'Submitted').length;
  const review = reports.filter(r => r.status === 'Under Review').length;
  const resolved = reports.filter(r => r.status === 'Resolved').length;

  return (
    <div className="max-w-6xl mx-auto p-8">
      <h2 className="text-3xl font-serif text-imperial-blue mb-6">Citizen Dashboard</h2>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <p className="text-sm text-gray-500 mb-1">Total Reports</p>
          <p className="text-3xl font-bold text-imperial-blue">{total}</p>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <p className="text-sm text-gray-500 mb-1">Pending</p>
          <p className="text-3xl font-bold text-amber-600">{pending}</p>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <p className="text-sm text-gray-500 mb-1">Under Review</p>
          <p className="text-3xl font-bold text-blue-600">{review}</p>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <p className="text-sm text-gray-500 mb-1">Resolved</p>
          <p className="text-3xl font-bold text-green-600">{resolved}</p>
        </div>
      </div>

      <h3 className="text-xl font-semibold text-gray-800 mb-4">Recent Activity</h3>
      {reports.length === 0 ? (
        <div className="bg-white p-12 rounded-xl shadow-sm border border-gray-100 text-center">
          <p className="text-gray-500 text-lg">No reports yet. Be the first to report an issue.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {reports.map(r => (
            <div key={r.id} className="bg-white p-5 rounded-xl shadow-sm border border-gray-100 flex items-center justify-between">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="font-semibold text-imperial-blue">{r.id}</span>
                  <span className="text-sm px-2 py-0.5 bg-gray-100 rounded-full text-gray-700">{r.category}</span>
                </div>
                <p className="text-sm text-gray-600 truncate max-w-md">{r.description}</p>
                <p className="text-xs text-gray-400 mt-1">{new Date(r.timestamp).toLocaleString()}</p>
              </div>
              <div className="text-sm font-medium flex items-center gap-2">
                {r.status === 'Resolved' ? <CheckCircle2 className="w-4 h-4 text-green-600" /> : <AlertCircle className="w-4 h-4 text-amber-600" />}
                {r.status}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}