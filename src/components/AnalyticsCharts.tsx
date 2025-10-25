import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { BarChart2, Clock2 } from 'lucide-react';

const taskCompletionData = [
  { day: 'Mon', completed: 45, pending: 12 },
  { day: 'Tue', completed: 52, pending: 8 },
  { day: 'Wed', completed: 38, pending: 15 },
  { day: 'Thu', completed: 61, pending: 5 },
  { day: 'Fri', completed: 48, pending: 10 },
  { day: 'Sat', completed: 35, pending: 7 },
  { day: 'Sun', completed: 42, pending: 6 },
];

const delayData = [
  { hour: '6am', delays: 3 },
  { hour: '9am', delays: 8 },
  { hour: '12pm', delays: 12 },
  { hour: '3pm', delays: 7 },
  { hour: '6pm', delays: 4 },
  { hour: '9pm', delays: 2 },
];

const CustomTooltip = ({ active, payload }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-background border border-border rounded-lg p-2 sm:p-3 shadow-lg">
        <p className="text-foreground text-sm font-semibold">{payload[0].value}</p>
      </div>
    );
  }
  return null;
};

export default function AnalyticsCharts() {
  return (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
      {/* Task Completion Chart */}
      <div className="bg-card rounded-2xl p-4 sm:p-6 border border-border hover:border-primary/30 transition-all hover:shadow-lg hover:shadow-primary/10">
        <div className="flex items-center gap-2 sm:gap-3 mb-4 sm:mb-6">
          {/* Optional Icon */}
          {/* <div className="p-2 rounded-lg bg-primary">
            <BarChart2 className="h-5 w-5 text-background" />
          </div> */}
          <h3 className="text-lg font-semibold text-foreground">
            Task Completion Rate
          </h3>
        </div>
        <div className="w-full h-[200px] sm:h-[250px] md:h-[300px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={taskCompletionData} margin={{ top: 10, right: 20, left: -10, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#333" />
              <XAxis dataKey="day" stroke="#666" style={{ fontSize: '12px' }} />
              <YAxis stroke="#666" style={{ fontSize: '12px' }} />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="completed" fill="#A6FF00" radius={[8, 8, 0, 0]} animationDuration={1000} />
              <Bar dataKey="pending" fill="#666" radius={[8, 8, 0, 0]} animationDuration={1000} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Delay Analysis Chart */}
      <div className="bg-card rounded-2xl p-4 sm:p-6 border border-border hover:border-primary/30 transition-all hover:shadow-lg hover:shadow-primary/10">
        <div className="flex items-center gap-2 sm:gap-3 mb-4 sm:mb-6">
          {/* Optional Icon */}
          {/* <div className="p-2 rounded-lg bg-primary">
            <Clock2 className="h-5 w-5 text-background" />
          </div> */}
          <h3 className="text-lg font-semibold text-foreground">Delay Analysis</h3>
        </div>
        <div className="w-full h-[200px] sm:h-[250px] md:h-[300px]">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={delayData} margin={{ top: 10, right: 20, left: -10, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#333" />
              <XAxis dataKey="hour" stroke="#666" style={{ fontSize: '12px' }} />
              <YAxis stroke="#666" style={{ fontSize: '12px' }} />
              <Tooltip content={<CustomTooltip />} />
              <Line
                type="monotone"
                dataKey="delays"
                stroke="#FFA500"
                strokeWidth={3}
                dot={{ fill: '#FFA500', r: 3 }}
                animationDuration={1000}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
