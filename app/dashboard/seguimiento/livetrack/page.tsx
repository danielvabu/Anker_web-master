import LiveTrackComponent from "@/components/seguimiento/livetrack"; // Renamed import
import Layout from "@/components/dashboard_components/layout";

export default function LiveTrackPage() { // Renamed function
  return (
    <Layout>
      <LiveTrackComponent /> {/* Use renamed import */}
    </Layout>
  );
}