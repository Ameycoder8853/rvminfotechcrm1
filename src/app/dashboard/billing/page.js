export default function BillingModule() {
  return (
    <div>
      <h2 className="text-2xl font-bold mb-6">Business Billing</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <h3 className="text-lg font-semibold mb-2">Quotations</h3>
          <p className="text-gray-600">Create custom quotes and convert to orders in 1 click.</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <h3 className="text-lg font-semibold mb-2">Orders</h3>
          <p className="text-gray-600">Track order workflow from pending to delivered.</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <h3 className="text-lg font-semibold mb-2">Invoices</h3>
          <p className="text-gray-600">Generate automated, professional invoices instantly.</p>
        </div>
      </div>
    </div>
  );
}
