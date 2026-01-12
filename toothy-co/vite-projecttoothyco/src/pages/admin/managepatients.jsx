export default function ManagePatients() {
    return (
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <h2 className="text-2xl font-bold text-gray-800">Clinic Overview</h2>
          <button className="bg-blue-600 text-white px-4 py-2 rounded-lg">Add Patient</button>
        </div>
  
        {/* Grid for Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 bg-white rounded-2xl shadow-sm border border-gray-100">
            <p className="text-gray-500 text-sm">Total Patients</p>
            <h3 className="text-3xl font-bold">1,284</h3>
          </div>
          {/* More cards... */}
        </div>
      </div>
    );
  }