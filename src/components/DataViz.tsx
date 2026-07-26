import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { VIZ_DATA } from '../constants';

export default function DataViz() {
  return (
    <div className="p-8 bg-white ring-1 ring-ink/5 rounded-sm">
      <div className="flex justify-between items-baseline mb-8">
        <h2 className="font-serif italic text-xl text-ink/80">Measured Impact</h2>
        <div className="caption">% Improvement · Recent Projects</div>
      </div>

      <div className="h-[280px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={VIZ_DATA} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
            <CartesianGrid vertical={false} stroke="rgba(0,0,0,0.03)" />
            <XAxis
              dataKey="name"
              axisLine={false}
              tickLine={false}
              tick={{ fill: 'rgba(0,0,0,0.3)', fontSize: 10, fontFamily: 'JetBrains Mono' }}
              dy={10}
            />
            <YAxis
              axisLine={false}
              tickLine={false}
              tick={{ fill: 'rgba(0,0,0,0.3)', fontSize: 10, fontFamily: 'JetBrains Mono' }}
              tickFormatter={(v) => `${v}%`}
            />
            <Tooltip
              formatter={(value: number) => [`${value}%`, 'Improvement']}
              contentStyle={{
                backgroundColor: '#FFF',
                border: 'none',
                boxShadow: '0 4px 20px -4px rgba(0,0,0,0.1)',
                padding: '12px',
                fontFamily: 'Inter'
              }}
              cursor={{ fill: 'rgba(139,69,19,0.05)' }}
            />
            <Bar dataKey="value" radius={[2, 2, 0, 0]} maxBarSize={72}>
              {VIZ_DATA.map((entry) => (
                <Cell key={entry.name} fill="#8B4513" />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-8 editorial-border pt-8">
        <div>
          <div className="caption mb-1">Tech4Dev Data Track</div>
          <div className="text-2xl font-serif text-ink">1st</div>
        </div>
        <div>
          <div className="caption mb-1">Overall / 15,000+</div>
          <div className="text-2xl font-serif text-ink">4th</div>
        </div>
        <div>
          <div className="caption mb-1">Academic GPA</div>
          <div className="text-2xl font-serif text-ink">4.88</div>
        </div>
        <div className="hidden md:block">
          <div className="caption mb-1">Revenue Impact</div>
          <div className="text-2xl font-serif text-accent italic">+12%</div>
        </div>
      </div>
    </div>
  );
}
