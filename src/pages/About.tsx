import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FloatingWhatsAppButton from "@/components/FloatingWhatsAppButton";

const About = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-grow">
        {/* Hero Section */}
        <div className="relative h-96">
          <img 
            src="/images/about-hero.jpg" 
            alt="Mabati Rolling Mills Factory" 
            className="w-full h-full object-cover brightness-50"
          />
          <div className="absolute inset-0 flex items-center justify-center">
            <h1 className="text-6xl font-bold text-white">ABOUT US</h1>
          </div>
        </div>

        <div className="container mx-auto px-4 py-16">
          {/* Our Story Section */}
          <div className="mb-16">
            <div className="text-center mb-8">
              <div className="inline-block">
                <div className="h-1 bg-red-600 w-24 mx-auto mb-3"></div>
                <h2 className="text-lg uppercase text-mrm-blue font-medium">MABATI ROLLING MILLS</h2>
              </div>
              <h2 className="text-5xl font-bold text-mrm-darkblue mt-2">OUR STORY</h2>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mt-10">
              <div>
                <p className="text-gray-700 mb-6">
                  Mabati Rolling Mills (MRM) has been shaping Kenya’s skylines for decades. We focus on
                  engineering dependable roofing and steel solutions that meet international standards while
                  addressing local building needs. Our purpose is clear: make quality, long‑lasting products
                  accessible for projects of every size.
                </p>
                <p className="text-gray-700">
                  From raw material to finished sheet, our processes emphasise durability, functionality and
                  value so that homeowners, contractors and institutions can build with confidence.
                </p>
              </div>
              <div>
                <p className="text-gray-700 mb-6">
                  Continuous improvement keeps us ahead—modern equipment, rigorous testing and a customer‑first
                  mindset help us deliver consistent results. Our portfolio spans popular profiles and finishes,
                  tailored to Kenyan conditions and supported by a strong distribution network.
                </p>
                <p className="text-gray-700">
                  We owe our growth to customers who trust our products and teams that stand behind every order.
                  That partnership drives us to raise the bar for quality and service year after year.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12">
              <div>
                <img 
                  src="/images/packaging-delivery.jpg" 
                  alt="MRM Factory Floor" 
                  className="rounded-lg shadow-lg w-full h-auto"
                />
              </div>
              <div>
                <img 
                  src="/images/mrm-manufacturing-equipment.jpg" 
                  alt="MRM Manufacturing Equipment" 
                  className="rounded-lg shadow-lg w-full h-auto"
                />
              </div>
            </div>
          </div>

          {/* Our Values Section */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-mrm-blue mb-8">Our Values</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="bg-white p-8 rounded-lg shadow-md">
                <h3 className="text-xl font-bold text-mrm-blue mb-4">Quality</h3>
                <p className="text-gray-700">
                  We pursue quality at every stage—from coil selection to final inspection—so our sheets perform
                  reliably in Kenya’s varied environments.
                </p>
              </div>
              
              <div className="bg-white p-8 rounded-lg shadow-md">
                <h3 className="text-xl font-bold text-mrm-blue mb-4">Innovation</h3>
                <p className="text-gray-700">
                  We refine coatings, profiles and processes to improve corrosion resistance, scratch resistance
                  and heat reflectivity for real‑world comfort and value.
                </p>
              </div>
              
              <div className="bg-white p-8 rounded-lg shadow-md">
                <h3 className="text-xl font-bold text-mrm-blue mb-4">Affordability</h3>
                <p className="text-gray-700">
                  We strive to keep quality within reach—fair pricing and efficient delivery help customers
                  finish projects on budget.
                </p>
              </div>
            </div>
          </div>

          {/* Group Companies */}
          <div>
            <h2 className="text-3xl font-bold text-mrm-blue mb-8">Group Companies</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                "SAFAL GROUP",
                "MABATI ROLLING MILLS (Kenya)",
                "ALAF LIMITED (Tanzania)",
                "UGANDA BAATI (Uganda)",
                "SAFINTRA (Southern Africa)",
                "SAFAL STEEL (South Africa)"
              ].map((company, index) => (
                <div key={index} className="flex items-center bg-white p-6 rounded-lg shadow-md">
                  <span className="bg-red-600 h-4 w-4 rounded-full mr-4"></span>
                  <span className="font-medium text-mrm-blue">{company}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
      <Footer />
      <FloatingWhatsAppButton />
    </div>
  );
};

export default About;
