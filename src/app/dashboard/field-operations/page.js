export default function FieldOperationsModule() {
  return (
    <div>
      <h2 className="text-2xl font-bold mb-6">Field Operations</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <h3 className="text-lg font-semibold mb-2">Service Tickets</h3>
          <p className="text-gray-600">Log, assign, and resolve customer support tickets.</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <h3 className="text-lg font-semibold mb-2">AMC Contracts</h3>
          <p className="text-gray-600">Track renewals, schedule preventive maintenance.</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <h3 className="text-lg font-semibold mb-2">Installations</h3>
          <p className="text-gray-600">Track projects from start to finish with digital logs.</p>
        </div>
      </div>
    </div>
  );
}
