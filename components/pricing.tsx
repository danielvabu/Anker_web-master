import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import NewItinerarios from "./pricing/newItinerarios"
import RatesPage from "./pricing/rates"

export default function PricingPage() {
  return (
    <div className="flex-1 space-y-4 p-8 pt-6">
      <Tabs defaultValue="newitinerarios" className="space-y-4">
        <TabsList>
          <TabsTrigger value="newitinerarios">Nuevo Itinerarios</TabsTrigger>
          <TabsTrigger value="rates">Tarifas</TabsTrigger>
        </TabsList>
        <TabsContent value="newitinerarios">
          <NewItinerarios />
        </TabsContent>
        <TabsContent value="rates">
          <RatesPage />
        </TabsContent>
      </Tabs>
    </div>
  )
}