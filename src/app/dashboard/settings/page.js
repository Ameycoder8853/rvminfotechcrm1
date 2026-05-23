export default function SettingsModule() {
  return (
    <div>
      <h2 className="text-2xl font-bold mb-6">System Settings</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <h3 className="text-lg font-semibold mb-2">User & Staff Management</h3>
          <p className="text-gray-600">Manage users, roles, and permissions (RBAC).</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <h3 className="text-lg font-semibold mb-2">Organization Settings</h3>
          <p className="text-gray-600">Manage business branding, currency, and details.</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <h3 className="text-lg font-semibold mb-2">Integration Settings</h3>
          <p className="text-gray-600">Configure email, webhooks, and API keys.</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <h3 className="text-lg font-semibold mb-2">Workflow Customization</h3>
          <p className="text-gray-600">Define lead stages, ticket categories, and templates.</p>
        </div>
      </div>
    </div>
  );
}
