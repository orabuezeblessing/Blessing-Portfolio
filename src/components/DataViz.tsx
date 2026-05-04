import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { VIZ_DATA } from '../constants';

export default function DataViz() {
  return (
    <div className="p-8 bg-white ring-1 ring-ink/5 rounded-sm">
      <div className="flex justify-between items-baseline mb-8">
        <h2 className="font-serif italic text-xl text-ink/80">Regional Growth Variance</h2>
        <div className="caption">Quarterly Analysis</div>
      </div>
      
      <div className="h-[280px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={VIZ_DATA}>
            <defs>
              <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#8B4513" stopOpacity={0.1}/>
                <stop offset="95%" stopColor="#8B4513" stopOpacity={0}/>
              </linearGradient>
            </defs>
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
            />
            <Tooltip 
              contentStyle={{ 
                backgroundColor: '#FFF', 
                border: 'none', 
                boxShadow: '0 4px 20px -4px rgba(0,0,0,0.1)',
                padding: '12px',
                fontFamily: 'Inter'
              }}
              cursor={{ stroke: '#8B4513', strokeWidth: 1 }}
            />
            <Area 
              type="monotone" 
              dataKey="value" 
              stroke="#8B4513" 
              fillOpacity={1} 
              fill="url(#colorValue)" 
              strokeWidth={1}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-8 editorial-border pt-8">
        <div>
          <div className="caption mb-1">Reliability Index</div>
          <div className="text-2xl font-serif text-ink">0.985</div>
        </div>
        <div>
          <div className="caption mb-1">Volume Proxy</div>
          <div className="text-2xl font-serif text-ink">12,400</div>
        </div>
        <div>
          <div className="caption mb-1">Performance</div>
          <div className="text-2xl font-serif text-accent italic">Exceptional</div>
        </div>
        <div className="hidden md:block">
          <div className="caption mb-1">Last Update</div>
          <div className="text-2xl font-serif text-ink">May '26</div>
        </div>
      </div>
    </div>
  );
}
