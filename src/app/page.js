import Link from "next/link";

export default function Home() {
  return (
    <div className="bg-white">
      {/* Hero Section */}
      <div className="relative isolate px-6 pt-14 lg:px-8 bg-gray-50 border-b border-gray-200">
        <div className="mx-auto max-w-2xl py-32 sm:py-48 lg:py-56 text-center">
          <h1 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-6xl">
            RVM Infotech CRM
          </h1>
          <p className="mt-6 text-lg leading-8 text-gray-600">
            All-in-One CRM Software. Manage Your Sales, Service & Team
            Operations.
          </p>
          <p className="mt-4 text-md leading-8 text-gray-500">
            Running a business becomes challenging when your sales team works
            manually, service complaints pile up, and you have no real-time
            visibility. We built a smart, simple, and scalable CRM Software
            designed to help you manage your complete business operations
            effortlessly.
          </p>
          <div className="mt-10 flex items-center justify-center gap-x-6">
            <Link
              href="/dashboard"
              className="rounded-md bg-indigo-600 px-3.5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-indigo-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
            >
              Get Started / Dashboard
            </Link>
            <a
              href="#demo"
              className="text-sm font-semibold leading-6 text-gray-900"
            >
              Book a Free Demo <span aria-hidden="true">→</span>
            </a>
          </div>
        </div>
      </div>

      {/* Value Proposition */}
      <div className="py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl lg:text-center">
            <h2 className="text-base font-semibold leading-7 text-indigo-600">
              Adaptive. Scalable. Your Business, Your Way.
            </h2>
            <p className="mt-2 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
              Why Choose RVM CRM?
            </p>
            <p className="mt-6 text-lg leading-8 text-gray-600">
              Our CRM is designed with a human-first approach — simple to use,
              easy to learn, and powerful enough to handle all your business
              needs.
            </p>
          </div>
          <div className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-4xl">
            <dl className="grid max-w-xl grid-cols-1 gap-x-8 gap-y-10 lg:max-w-none lg:grid-cols-2 lg:gap-y-16">
              {[
                "Streamlines your entire workflow",
                "Improves sales performance and productivity",
                "Reduces manual workload and errors",
                "Enhances customer satisfaction and service delivery",
                "Offers real-time team tracking & reporting",
                "Accessible anytime, anywhere — Web & Mobile App",
                "100% secure cloud-based technology",
              ].map((feature) => (
                <div key={feature} className="relative pl-16">
                  <dt className="text-base font-semibold leading-7 text-gray-900">
                    <div className="absolute left-0 top-0 flex h-10 w-10 items-center justify-center rounded-lg bg-indigo-600">
                      <svg
                        className="h-6 w-6 text-white"
                        fill="none"
                        viewBox="0 0 24 24"
                        strokeWidth="1.5"
                        stroke="currentColor"
                        aria-hidden="true"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M4.5 12.75l6 6 9-13.5"
                        />
                      </svg>
                    </div>
                    {feature}
                  </dt>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>

      {/* Modules Section */}
      <div className="bg-gray-50 py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl lg:text-center">
            <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
              Core Modules
            </h2>
          </div>
          <div className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-none">
            <div className="grid grid-cols-1 gap-x-8 gap-y-16 lg:grid-cols-3">
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">
                  Sales Module
                </h3>
                <p className="text-gray-600 mb-4">
                  Grow Your Sales Faster & Smarter. Complete control over leads,
                  follow-ups, quotations, and orders.
                </p>
                <ul className="list-disc pl-5 text-gray-600 space-y-2">
                  <li>Contact Management</li>
                  <li>Lead Management System</li>
                  <li>Order & Quotation Management</li>
                </ul>
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">
                  Service Module
                </h3>
                <p className="text-gray-600 mb-4">
                  Deliver Fast, Reliable & Professional Support. Your service
                  department becomes faster and highly efficient.
                </p>
                <ul className="list-disc pl-5 text-gray-600 space-y-2">
                  <li>Complaint Management System</li>
                  <li>AMC Management</li>
                  <li>Installation Management</li>
                </ul>
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">
                  Mobile App & Tracking
                </h3>
                <p className="text-gray-600 mb-4">
                  Work Anytime, Anywhere. Monitor team movement live with GPS
                  tracking.
                </p>
                <ul className="list-disc pl-5 text-gray-600 space-y-2">
                  <li>GPS-based Attendance</li>
                  <li>Live Location Monitoring</li>
                  <li>Task & Activity Updates</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Demo Booking Form */}
      <div id="demo" className="py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
              Book Your Free Demo Today
            </h2>
            <p className="mt-4 text-lg leading-8 text-gray-600">
              Transform the way you manage your business in just 3 easy steps.
            </p>
          </div>
          <form className="mx-auto mt-16 max-w-xl sm:mt-20">
            <div className="grid grid-cols-1 gap-x-8 gap-y-6 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label
                  htmlFor="name"
                  className="block text-sm font-semibold leading-6 text-gray-900"
                >
                  Name
                </label>
                <div className="mt-2.5">
                  <input
                    type="text"
                    name="name"
                    id="name"
                    className="block w-full rounded-md border-0 px-3.5 py-2 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6"
                  />
                </div>
              </div>
              <div className="sm:col-span-2">
                <label
                  htmlFor="email"
                  className="block text-sm font-semibold leading-6 text-gray-900"
                >
                  Email
                </label>
                <div className="mt-2.5">
                  <input
                    type="email"
                    name="email"
                    id="email"
                    className="block w-full rounded-md border-0 px-3.5 py-2 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6"
                  />
                </div>
              </div>
              <div className="sm:col-span-2">
                <label
                  htmlFor="phone"
                  className="block text-sm font-semibold leading-6 text-gray-900"
                >
                  Contact Number
                </label>
                <div className="mt-2.5">
                  <input
                    type="tel"
                    name="phone"
                    id="phone"
                    className="block w-full rounded-md border-0 px-3.5 py-2 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6"
                  />
                </div>
              </div>
              <div className="sm:col-span-2">
                <label
                  htmlFor="company"
                  className="block text-sm font-semibold leading-6 text-gray-900"
                >
                  Company Name
                </label>
                <div className="mt-2.5">
                  <input
                    type="text"
                    name="company"
                    id="company"
                    className="block w-full rounded-md border-0 px-3.5 py-2 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6"
                  />
                </div>
              </div>
              <div className="sm:col-span-2">
                <label
                  htmlFor="message"
                  className="block text-sm font-semibold leading-6 text-gray-900"
                >
                  Project Description / Needs
                </label>
                <div className="mt-2.5">
                  <textarea
                    name="message"
                    id="message"
                    rows={4}
                    className="block w-full rounded-md border-0 px-3.5 py-2 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6"
                  />
                </div>
              </div>
            </div>
            <div className="mt-10">
              <button
                type="button"
                className="block w-full rounded-md bg-indigo-600 px-3.5 py-2.5 text-center text-sm font-semibold text-white shadow-sm hover:bg-indigo-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
              >
                Book Free Demo Now!
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
