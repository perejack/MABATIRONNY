const WhyChooseUs = () => {
  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
          <div>
            <div className="w-16 h-1 bg-red-600 mb-6"></div>
            <h2 className="text-3xl font-bold text-mrm-darkblue mb-6">WHY CHOOSE US?</h2>
            <p className="text-gray-700 mb-4">
              We manufacture roofing solutions that stand up to Kenya’s diverse
              climates. Every sheet is built for durability, corrosion resistance and
              consistent performance across homes, schools and commercial buildings.
            </p>
            <p className="text-gray-700 mb-4">
              Choose from a wide range of profiles, colours and gauges—finished for a
              clean look and long service life. Our distribution network ensures quick
              delivery countrywide.
            </p>
          </div>

          <div>
            <div className="w-16 h-1 bg-red-600 mb-6"></div>
            <h2 className="text-3xl font-bold text-mrm-darkblue mb-6">OUR PRODUCT BENEFITS</h2>
            <ul className="space-y-2">
              <li className="flex items-start">
                <span className="text-red-600 mr-2">•</span>
                <span>Excellent corrosion resistance</span>
              </li>
              <li className="flex items-start">
                <span className="text-red-600 mr-2">•</span>
                <span>Glossy, scratch‑resistant finishes</span>
              </li>
              <li className="flex items-start">
                <span className="text-red-600 mr-2">•</span>
                <span>Heat reflection for cooler interiors</span>
              </li>
              <li className="flex items-start">
                <span className="text-red-600 mr-2">•</span>
                <span>Modern profiles with strong curb appeal</span>
              </li>
              <li className="flex items-start">
                <span className="text-red-600 mr-2">•</span>
                <span>Value for money</span>
              </li>
              <li className="flex items-start">
                <span className="text-red-600 mr-2">•</span>
                <span>Available in all gauges for any budget</span>
              </li>
              <li className="flex items-start">
                <span className="text-red-600 mr-2">•</span>
                <span>Variety of colours, profiles and custom sizes</span>
              </li>
              <li className="flex items-start">
                <span className="text-red-600 mr-2">•</span>
                <span>Reliable for residential and commercial use</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
