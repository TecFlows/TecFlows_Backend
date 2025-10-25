import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';

const performanceData = [
  { time: '00:00', value: 65 },
  { time: '04:00', value: 72 },
  { time: '08:00', value: 85 },
  { time: '12:00', value: 78 },
  { time: '16:00', value: 92 },
  { time: '20:00', value: 88 },
  { time: '24:00', value: 95 },
];

const CustomTooltip = ({ active, payload }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-card border border-border rounded-lg p-2 sm:p-3 shadow-xl">
        <p className="text-foreground text-xs sm:text-sm font-semibold">
          {payload[0].value}%
        </p>
      </div>
    );
  }
  return null;
};

export default function WorkflowPerformance() {
  return (
    <div className="bg-card rounded-2xl p-4 sm:p-6 border border-border hover:border-primary/30 transition-all hover:shadow-lg hover:shadow-primary/10">
      <h3 className="text-lg font-semibold text-foreground mb-4 sm:mb-6">
        Workflow Performance
      </h3>

      <div className="w-full h-[200px] sm:h-[250px] md:h-[300px]">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={performanceData} margin={{ top: 10, right: 20, left: -10, bottom: 0 }}>
            <defs>
              <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#A6FF00" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#A6FF00" stopOpacity={0} />
              </linearGradient>
            </defs>

            <CartesianGrid strokeDasharray="3 3" stroke="#333" />

            <XAxis
              dataKey="time"
              stroke="#666"
              tickLine={false}
              axisLine={false}
              style={{
                fontSize: '10px',
                fill: '#999',
              }}
              interval="preserveStartEnd"
            />

            <YAxis
              stroke="#666"
              tickLine={false}
              axisLine={false}
              style={{
                fontSize: '10px',
                fill: '#999',
              }}
              width={30}
            />

            <Tooltip content={<CustomTooltip />} cursor={{ stroke: '#A6FF00', strokeWidth: 1 }} />

            <Area
              type="monotone"
              dataKey="value"
              stroke="#A6FF00"
              strokeWidth={2}
              fill="url(#colorValue)"
              animationDuration={1000}
              dot={{ r: 3, stroke: '#A6FF00', fill: '#A6FF00' }}
              activeDot={{ r: 5 }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
