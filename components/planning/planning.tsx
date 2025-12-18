import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import NewLoadPlansPage from "./newLoadplans"
import NewTransshipmentPage from "./newTransshipment"
import NewDestinationChargesPage from "./newDestinationcharges"

export default function PlanningPage() {
  return (
    <div className="flex-1 space-y-4 p-8 pt-6">
      <Tabs defaultValue="newiloadplan" className="space-y-4">
        <TabsList>
          <TabsTrigger value="newiloadplan">Nuevo Load Plan</TabsTrigger>
          <TabsTrigger value="transShipment">TransShipment</TabsTrigger>
          <TabsTrigger value="destinationcharges">Destination Charges</TabsTrigger>
        </TabsList>
        <TabsContent value="newiloadplan">
          <NewLoadPlansPage />
        </TabsContent>
        <TabsContent value="transShipment">
          <NewTransshipmentPage />
        </TabsContent>
        <TabsContent value="destinationcharges">
          <NewDestinationChargesPage />
        </TabsContent>
      </Tabs>
    </div>
  )
}