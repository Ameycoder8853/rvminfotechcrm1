export default function SalesModule() {
  return (
    <div>
      <h2 className="text-2xl font-bold mb-6">Sales Module</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <h3 className="text-lg font-semibold mb-2">Lead Management</h3>
          <p className="text-gray-600">Centralize lead acquisition and track pipeline.</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <h3 className="text-lg font-semibold mb-2">Contact Database</h3>
          <p className="text-gray-600">360-degree customer view and interaction history.</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <h3 className="text-lg font-semibold mb-2">Task Management</h3>
          <p className="text-gray-600">Create, assign, and track tasks linked to contacts.</p>
        </div>
      </div>
    </div>
  );
}
