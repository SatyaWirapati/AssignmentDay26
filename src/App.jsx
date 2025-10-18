import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Services from "./components/Services";
import Destinations from "./components/Destinations";
import Footer from "./components/Footer";
import ContohBranch from "./components/ContohBranch";

function App() {
  return (
    <div className="font-sans text-gray-800">
      <Navbar />
      <Hero />
      <Services />
      <Destinations />
      <ContohBranch />
      <Footer />
    </div>
  );
}

export default App;
