import React from 'react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import { curveCardinal } from 'd3-shape';

const data = [
  { name: 'Page A', uv: 4000 },
  { name: 'Page B', uv: 3000 },
  { name: 'Page C', uv: 2000 },
  { name: 'Page D', uv: 2780 },
  { name: 'Page E', uv: 1890 },
  { name: 'Page F', uv: 2390 },
  { name: 'Page G', uv: 3490 },
];

const cardinal = curveCardinal.tension(0.2);

const ChartComponent = () => {
    return (
      <div style={{ width: '100%', height: 220, backgroundColor: '#374151', borderRadius: '8px' }}>
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data}>
            <Tooltip contentStyle={{ backgroundColor: '#333', border: 'none', color: '#fff' }} />
            <Area
              type={cardinal}
              dataKey="uv"
              stroke="#FFD700"
              fill="rgba(255, 215, 0, 0.2)"
              strokeWidth={2}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    );
  };
  

export default ChartComponent;
