//dummy content only

export default function LandingPage({ onNavigate }) {
  return (
    <div className="min-h-screen flex flex-col" style={{ backgroundColor: '#FCFAFF' }}>
      {/* Landing Navbar */}
      <nav className="flex justify-between items-center px-10 py-6 bg-white shadow-sm">
        <div className="flex items-center gap-2">
          <span className="text-3xl">🦷</span>
          <span className="text-2xl font-bold" style={{ color: '#4C0064' }}>ToothyCo</span>
        </div>
        <button 
          onClick={() => onNavigate('login')}
          className="px-6 py-2 rounded-full font-semibold text-white transition-all hover:opacity-90"
          style={{ backgroundColor: '#4C0064' }}
        >
          Login
        </button>
      </nav>

      {/* Hero Section */}
      <main className="flex-1 flex flex-col items-center justify-center text-center px-6">
        <h1 className="text-5xl md:text-6xl font-extrabold mb-6" style={{ color: '#4C0064' }}>
          Modern Dental Care <br /> 
          <span className="text-blue-600">Simplified.</span>
        </h1>
        <p className="text-lg text-gray-600 max-w-2xl mb-10">
          Streamline your clinic operations, manage patients effortlessly, and 
          provide top-tier dental services with the ToothyCo management system.
        </p>
        <div className="flex gap-4">
          <button 
            onClick={() => onNavigate('login')}
            className="px-8 py-4 rounded-xl font-bold text-white shadow-lg hover:scale-105 transition-transform"
            style={{ backgroundColor: '#4C0064' }}
          >
            Get Started
          </button>
          <button className="px-8 py-4 rounded-xl font-bold border-2 border-gray-200 text-gray-700 hover:bg-gray-50 transition-all">
            Learn More
          </button>
        </div>
      </main>
    </div>
  );
}