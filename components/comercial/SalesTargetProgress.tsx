"use client"

import { Progress } from "@/components/ui/progress"
import { 
  Card, 
  CardContent, 
  CardDescription, 
  CardHeader, 
  CardTitle 
} from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs"
import { CheckCircle2, Clock } from "lucide-react"

// Sample data - replace with actual data from your backend
const teamsData = [
  {
    id: "norte",
    name: "Equipo Norte",
    target: 450000,
    current: 387200,
    lastMonth: 341500,
    managers: ["Carlos Mendez", "Elena Martinez"],
    agents: 8,
    timeRemaining: "12 días"
  },
  {
    id: "centro",
    name: "Equipo Centro",
    target: 500000,
    current: 392700,
    lastMonth: 386000,
    managers: ["Lucia Fernandez", "Javier Lopez"],
    agents: 9,
    timeRemaining: "12 días"
  },
  {
    id: "sur",
    name: "Equipo Sur",
    target: 410000,
    current: 326800,
    lastMonth: 289300,
    managers: ["Miguel Torres", "Sofia Moreno"],
    agents: 7,
    timeRemaining: "12 días"
  },
  {
    id: "este",
    name: "Equipo Este",
    target: 380000,
    current: 297400,
    lastMonth: 264500,
    managers: ["David Ruiz"],
    agents: 5,
    timeRemaining: "12 días"
  },
  {
    id: "oeste",
    name: "Equipo Oeste",
    target: 370000,
    current: 315430,
    lastMonth: 292700,
    managers: ["Ana Gomez"],
    agents: 6,
    timeRemaining: "12 días"
  }
]

export function SalesTargetProgress() {
  return (
    <div className="space-y-8">
      <Tabs defaultValue="teams">
        <TabsList className="mb-4">
          <TabsTrigger value="teams">Por Equipos</TabsTrigger>
          <TabsTrigger value="products">Por Productos</TabsTrigger>
          <TabsTrigger value="regions">Por Regiones</TabsTrigger>
        </TabsList>
        
        <TabsContent value="teams" className="space-y-6">
          {teamsData.map(team => {
            const progressPercentage = Math.round((team.current / team.target) * 100)
            const changePercentage = Math.round(((team.current - team.lastMonth) / team.lastMonth) * 100)
            
            let status = "warning"
            
            if (progressPercentage >= 90) {
              status = "success"
            } else if (progressPercentage < 70) {
              status = "danger"
            }
            
            return (
              <Card key={team.id} className="relative overflow-hidden">
                {status === "success" && (
                  <div className="absolute top-0 right-0 p-1.5 bg-green-100 dark:bg-green-900/20 rounded-bl-lg">
                    <CheckCircle2 className="h-4 w-4 text-green-600 dark:text-green-400" />
                  </div>
                )}
                
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle>{team.name}</CardTitle>
                    <Badge 
                      variant={progressPercentage >= 100 ? "default" : "outline"}
                      className={`${
                        progressPercentage >= 100 
                          ? "bg-green-600" 
                          : progressPercentage >= 90 
                            ? "text-amber-600 border-amber-600" 
                            : progressPercentage < 70 
                              ? "text-red-600 border-red-600" 
                              : ""
                      }`}
                    >
                      {progressPercentage}% Completado
                    </Badge>
                  </div>
                  <CardDescription className="flex items-center gap-2">
                    <span>Gerentes: {team.managers.join(", ")}</span>
                    <span className="text-muted-foreground">·</span>
                    <span>{team.agents} agentes</span>
                  </CardDescription>
                </CardHeader>
                
                <CardContent>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <div className="flex flex-col">
                        <span className="font-medium text-muted-foreground">Progreso</span>
                        <span className="text-xl font-bold">${team.current.toLocaleString()}</span>
                      </div>
                      <div className="flex flex-col items-end">
                        <span className="font-medium text-muted-foreground">Meta</span>
                        <span className="text-xl font-bold">${team.target.toLocaleString()}</span>
                      </div>
                    </div>
                    
                    <Progress 
                      value={progressPercentage} 
                      className={`h-2 ${
                        progressPercentage >= 100 
                          ? "bg-green-200" 
                          : progressPercentage < 70 
                            ? "bg-red-200" 
                            : "bg-amber-200"
                      }`}
                    />
                    
                    <div className="flex items-center justify-between text-sm pt-2">
                      <div className="flex items-center gap-1">
                        <span className={changePercentage >= 0 ? "text-green-600" : "text-red-600"}>
                          {changePercentage >= 0 ? "+" : ""}{changePercentage}%
                        </span>
                        <span className="text-muted-foreground">vs. mes anterior</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock className="h-4 w-4 text-muted-foreground" />
                        <span>Restan: {team.timeRemaining}</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </TabsContent>
        
        <TabsContent value="products">
          <Card className="p-8 flex items-center justify-center">
            <p className="text-muted-foreground">Vista por productos - Implementación pendiente</p>
          </Card>
        </TabsContent>
        
        <TabsContent value="regions">
          <Card className="p-8 flex items-center justify-center">
            <p className="text-muted-foreground">Vista por regiones - Implementación pendiente</p>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}