"use client"

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"

// Sample data for top sales agents - replace with actual data from your backend
const topAgents = [
  {
    id: 1,
    name: "Carlos Mendez",
    position: "Senior Account Manager",
    avatar: "/avatars/carlos.jpg",
    salesAmount: 142500,
    target: 150000,
    growth: "+12%",
    region: "Norte"
  },
  {
    id: 2,
    name: "Lucia Fernandez",
    position: "Enterprise Sales",
    avatar: "/avatars/lucia.jpg",
    salesAmount: 137800,
    target: 160000,
    growth: "+18%",
    region: "Centro"
  },
  {
    id: 3,
    name: "Miguel Torres",
    position: "Account Executive",
    avatar: "/avatars/miguel.jpg",
    salesAmount: 126400,
    target: 130000,
    growth: "+8%",
    region: "Sur"
  },
  {
    id: 4,
    name: "Ana Gomez",
    position: "Senior Sales Rep",
    avatar: "/avatars/ana.jpg",
    salesAmount: 118700,
    target: 125000,
    growth: "+15%",
    region: "Oeste"
  },
  {
    id: 5,
    name: "David Ruiz",
    position: "Account Manager",
    avatar: "/avatars/david.jpg",
    salesAmount: 109200,
    target: 120000,
    growth: "+7%",
    region: "Este"
  }
]

export function TopSalesAgents() {
  return (
    <div className="space-y-6">
      {topAgents.map((agent, index) => {
        return (
          <div key={agent.id} className="flex items-center justify-between space-x-4">
            <div className="flex items-center space-x-4">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-muted">
                <span className="text-sm font-medium">{index + 1}</span>
              </div>
              <Avatar className="h-10 w-10">
                <AvatarImage src={agent.avatar} alt={agent.name} />
                <AvatarFallback>{agent.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
              </Avatar>
              <div>
                <p className="text-sm font-medium leading-none">{agent.name}</p>
                <p className="text-xs text-muted-foreground">{agent.position}</p>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <Badge variant="outline" className="text-xs">{agent.region}</Badge>
              <div className="flex flex-col items-end">
                <p className="text-sm font-medium">${agent.salesAmount.toLocaleString()}</p>
                <div className="flex items-center space-x-1">
                  <span className={`text-xs ${agent.growth.startsWith('+') ? 'text-green-500' : 'text-red-500'}`}>
                    {agent.growth}
                  </span>
                  <span className="text-xs text-muted-foreground">vs. anterior</span>
                </div>
              </div>
            </div>
          </div>
        )
      })}

      <div className="mt-4 pt-4 border-t">
        <div className="flex items-center justify-between text-sm">
          <span className="text-muted-foreground">Meta del equipo: $685,000</span>
          <span className="font-medium">92%</span>
        </div>
        <Progress className="mt-2" value={92} />
      </div>
    </div>
  )
}