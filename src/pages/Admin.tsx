
import PDFManager from "@/components/admin/PDFManager";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

const Admin = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <main className="flex-grow pt-24">
        <div className="container mx-auto px-4">
          <PDFManager />
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default Admin;
