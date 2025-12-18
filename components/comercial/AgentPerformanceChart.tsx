"use client"

import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  Legend
} from "recharts"

// Sample data - replace with actual data from your backend
const data = [
  {
    name: "Ene",
    Individual: 67000,
    Equipo: 240000,
    Total: 307000,
  },
  {
    name: "Feb",
    Individual: 78500,
    Equipo: 255000,
    Total: 333500,
  },
  {
    name: "Mar",
    Individual: 72300,
    Equipo: 267000,
    Total: 339300,
  },
  {
    name: "Abr",
    Individual: 80100,
    Equipo: 285000,
    Total: 365100,
  },
  {
    name: "May",
    Individual: 85600,
    Equipo: 298000,
    Total: 383600,
  },
  {
    name: "Jun",
    Individual: 91200,
    Equipo: 310000,
    Total: 401200,
  },
  {
    name: "Jul",
    Individual: 94500,
    Equipo: 318000,
    Total: 412500,
  },
]

export function AgentPerformanceChart() {
  return (
    <ResponsiveContainer width="100%" height={350}>
      <AreaChart data={data}>
        <defs>
          <linearGradient id="colorIndividual" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="#0ea5e9" stopOpacity={0.8}/>
            <stop offset="95%" stopColor="#0ea5e9" stopOpacity={0}/>
          </linearGradient>
          <linearGradient id="colorEquipo" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="#10b981" stopOpacity={0.8}/>
            <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
          </linearGradient>
          <linearGradient id="colorTotal" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.8}/>
            <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0}/>
          </linearGradient>
        </defs>
        <XAxis 
          dataKey="name" 
          stroke="#888888"
          fontSize={12}
          tickLine={false}
          axisLine={false}
        />
        <YAxis
          stroke="#888888"
          fontSize={12}
          tickLine={false}
          axisLine={false}
          tickFormatter={(value) => `$${value / 1000}k`}
        />
        <CartesianGrid 
          strokeDasharray="3 3"
          stroke="#e4e4e7" 
          vertical={false}
        />
        <Tooltip 
          formatter={(value) => [`$${value.toLocaleString()}`, undefined]}
          labelFormatter={(label) => `Mes: ${label}`}
          contentStyle={{
            backgroundColor: "#18181b",
            border: "1px solid #27272a",
            borderRadius: "6px",
            padding: "8px 12px",
          }}
          itemStyle={{ color: "#ffffff" }}
          labelStyle={{ color: "#a1a1aa", marginBottom: "4px" }}
        />
        <Legend 
          formatter={(value) => <span style={{ color: "#888888", fontSize: "12px" }}>{value}</span>}
        />
        <Area
          type="monotone"
          dataKey="Individual"
          stroke="#0ea5e9"
          strokeWidth={2}
          fill="url(#colorIndividual)"
          activeDot={{ r: 6 }}
        />
        <Area
          type="monotone"
          dataKey="Equipo"
          stroke="#10b981"
          strokeWidth={2}
          fill="url(#colorEquipo)"
          activeDot={{ r: 6 }}
        />
        <Area
          type="monotone"
          dataKey="Total"
          stroke="#8b5cf6"
          strokeWidth={2}
          fill="url(#colorTotal)"
          activeDot={{ r: 6 }}
        />
      </AreaChart>
    </ResponsiveContainer>
  )
}