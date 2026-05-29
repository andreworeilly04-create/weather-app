'use client';

import { AreaChart, Area, ResponsiveContainer, YAxis } from 'recharts';

const data = [
    { temp: 100 }, { temp: 91 }, { temp: 84 },
    { temp: 79 }, { temp: 71 }, { temp: 67 },
];

export default function WeatherTemp() {
    return (
        <div style={{ width: '100%', height: '100px' }}>
            <ResponsiveContainer>
                <AreaChart data={data}>
                <YAxis hide domain={['auto', 'auto']} />
                <Area type="monotone" 
                dataKey="temp"
                stroke="#ffffff"
                fill="rgba(255, 255, 255, 0.2)"
                strokeWidth={3}
                />
                </AreaChart>
                
            </ResponsiveContainer>
        </div>
    );
}