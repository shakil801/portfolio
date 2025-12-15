import "./globals.css";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export const metadata = {
  title: "Shakil | Web Developer",
  description: "Portfolio website using Next.js",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="text-gray-800">
        <Navbar />
        <main className="min-h-screen max-w-7xl mx-auto py-6">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}