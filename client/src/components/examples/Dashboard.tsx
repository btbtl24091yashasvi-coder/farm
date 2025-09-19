import Dashboard from '../Dashboard';

export default function DashboardExample() {
  const handleNavigate = (page: string) => {
    console.log('Navigate to:', page);
  };

  return (
    <div className="min-h-screen bg-background p-8">
      <div className="max-w-7xl mx-auto">
        <Dashboard language="en" onNavigate={handleNavigate} />
      </div>
    </div>
  );
}