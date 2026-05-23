export default function HRModule() {
  return (
    <div>
      <h2 className="text-2xl font-bold mb-6">HR & Staffing</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <h3 className="text-lg font-semibold mb-2">Staff Activity</h3>
          <p className="text-gray-600">Daily logs for tasks, visits, and time spent.</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <h3 className="text-lg font-semibold mb-2">Track Location</h3>
          <p className="text-gray-600">Real-time GPS tracking and interactive maps.</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <h3 className="text-lg font-semibold mb-2">Expense Claims</h3>
          <p className="text-gray-600">Submit digital claims, receipts, and manage approvals.</p>
        </div>
      </div>
    </div>
  );
}
