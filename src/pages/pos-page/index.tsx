import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs"
import PrintingPage from "./printing-page"

export function PosPage() {
  return (
    <Tabs defaultValue="print-photocopy" className="flex flex-col relative">
      <TabsList variant="line">
        <TabsTrigger value="print-photocopy">Print & Photocopy</TabsTrigger>
        <TabsTrigger value="rush-id">Rush ID</TabsTrigger>
        <TabsTrigger value="tarpaulin">Tarpaulin</TabsTrigger>
        <TabsTrigger value="more">More</TabsTrigger>
      </TabsList>
      <TabsContent value="print-photocopy">
        <PrintingPage />
      </TabsContent>
      <TabsContent value="rush-id">
        <div className="flex items-center justify-center">
            <h1 className="text-lg font-semibold">Rush ID</h1>
        </div>
      </TabsContent>
      <TabsContent value="tarpaulin">
        <div className="flex items-center justify-center">
            <h1 className="text-lg font-semibold">Tarpaulin</h1>
        </div>
      </TabsContent>
      <TabsContent value="more">
        <div className="flex items-center justify-center">
            <h1 className="text-lg font-semibold">More</h1>
        </div>
      </TabsContent>
    </Tabs>
  )
}
