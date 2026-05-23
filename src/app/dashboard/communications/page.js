export default function CommunicationsModule() {
  return (
    <div>
      <h2 className="text-2xl font-bold mb-6">Communications Module</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <h3 className="text-lg font-semibold mb-2">Email Integration</h3>
          <p className="text-gray-600">Connect business email, use templates, track opens.</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <h3 className="text-lg font-semibold mb-2">Call App & Logging</h3>
          <p className="text-gray-600">Maintain records of voice conversations and outcomes.</p>
        </div>
      </div>
    </div>
  );
}
