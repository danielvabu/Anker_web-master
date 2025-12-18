import ShipmentsPage from "@/components/gama/shipments"; // Updated import path and component name
import Layout from "@/components/dashboard_components/layout";

export default function ShipmentsPageWrapper() { // Optionally renamed wrapper function
  return (
    <Layout>
      <ShipmentsPage /> {/* Use the imported ShipmentsPage component */}
    </Layout>
  );
}