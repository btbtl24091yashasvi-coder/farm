import WeatherDashboard from '../WeatherDashboard';

export default function WeatherDashboardExample() {
  return (
    <div className="min-h-screen bg-background p-8">
      <div className="max-w-4xl mx-auto">
        <WeatherDashboard language="en" />
      </div>
    </div>
  );
}