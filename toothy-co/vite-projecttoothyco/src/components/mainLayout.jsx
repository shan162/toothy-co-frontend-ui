// src/components/mainLayout.jsx
export default function MainLayout({ children, isCollapsed }) {
  return (
    <main
      className={`flex-1 p-8 transition-all duration-300 ${
        isCollapsed ? 'ml-16' : 'ml-64'
      }`}
      style={{ color: '#4C0064' }}
    >
      <div className="max-w-7xl mx-auto">
        {children}
      </div>
    </main>
  );
}