import React from "react";
import "./About.css";
import About from "./about.jpg";
import house from "./houseclean.jpg"
import painter from "./painter.jpeg"
import plumber from "./plumber.jpeg"
import delivery from "./delivery.jpeg"
import electrician from "./electrician.jpg"

export default function AboutPage() {
  const services = [
    {
      name: "Electrician",
      desc: `Our professional electricians provide a wide range of services for both homes and offices. This includes:
- Fan and light fixture installation and repair
- Appliance troubleshooting and fixing (refrigerators, microwaves, washing machines, etc.)
- Complete wiring solutions and safety inspections
- Switchboard and MCB installation or replacement
- Emergency electrical repairs to ensure safety and convenience

Using this website, you can easily find electricians near your location, check verified ratings and reviews, view service charges upfront, and book the service instantly. Our platform ensures that you get reliable, trusted professionals at your doorstep quickly, saving time and avoiding the hassle of searching manually. 
Whether it's a scheduled repair or an urgent electrical issue, our service guarantees efficiency, safety, and peace of mind.`,
      img:electrician,
    },
    {
      name: "Plumber",
  desc: `Our skilled plumbers provide comprehensive plumbing services for homes, offices, and commercial spaces. Services include: 
- Repairing leaking taps, faucets, and pipelines  
- Fixing water motor issues and pump installations  
- Kitchen and bathroom fittings, including sinks, showers, and toilets  
- Pipe replacement, unclogging drains, and sewer maintenance  
- Water tank repairs, filtration system installation, and maintenance  

Using this website, you can quickly search for plumbers in your city, compare their ratings and reviews, check service charges, and book a verified plumber instantly. Our platform ensures timely, professional, and reliable service. Whether it's a minor leak, a clogged drain, or a full plumbing installation, you can book with confidence and convenience, saving time and avoiding unnecessary stress.`,
      img:plumber,
    },
    {
      name: "House Cleaning",
  desc: `Our expert house cleaning services ensure your home or office is spotless and hygienic. Services include:  
- Deep floor scrubbing and mopping  
- Sofa, carpet, and upholstery cleaning  
- Kitchen cleaning including countertops, cabinets, and sinks  
- Bathroom sanitization including tiles, toilets, and showers  
- Dusting, window cleaning, and general tidying for a healthier environment  

Using this website, you can easily find verified cleaning professionals in your area, view their ratings and pricing, and book instantly. Whether it's a one-time deep cleaning or regular maintenance, our cleaners provide reliable, thorough, and safe service. Enjoy a clean, fresh, and organized space without the hassle, all at your convenience.`,
      img:house,
    },
    {
      name: "Delivery Services",
  desc: `Our fast and reliable delivery services ensure that your documents, parcels, and packages reach their destination safely and on time. Services include:  
- Pickup and drop-off of documents, parcels, and small packages  
- Medicine and grocery deliveries within your city  
- Timely deliveries with real-time tracking for convenience  
- Safe handling and careful transport of fragile items  
- Doorstep service ensuring minimal effort for you  

Using this website, you can quickly find verified delivery personnel in your area, check ratings and service charges, and book instantly. Whether you need urgent document delivery, daily parcels, or special item transport, our platform makes it easy to get reliable service at your doorstep, saving time and ensuring peace of mind.`,
      img:delivery,
    },
    {
      name: "Painter",
  desc: `Our professional painting services transform your home or office with high-quality finishes. Services include:  
- Interior painting for walls, ceilings, and decorative elements  
- Exterior painting with weatherproof and long-lasting coatings  
- Texture painting and special wall designs for a premium look  
- Waterproof coating and protective layers to prevent damage  
- Furniture and fixture painting for a complete aesthetic upgrade  

Why choose our services:  
- Verified and skilled painters for reliable quality  
- Transparent pricing and service details available on our website  
- Easy booking process – select location, view ratings, and schedule instantly  
- Timely completion and professional handling for minimal disruption  

Using this website, you can easily find trusted painters in your city, compare services, and book instantly for both small and large painting projects.`,
      img:painter,
    },
  ];

  return (
    <div className="about-page-container">
      
      {/* About Local Services */}
      <section className="about-section">
        <div className="about-content">
          <div className="about-text">
            <h2>About Local Services</h2>
            <p>
              Local services are professional services available in your city or town that help you solve everyday problems quickly and efficiently.
              These include home repairs, plumbing, electrical work, painting, cleaning, delivery, IT support, mechanics, and more.
            </p>
            <p>
              Our platform connects you with the nearest verified service providers. You can search by location, view ratings, check pricing, and book instantly. 
              Enjoy the convenience, reliability, and quality assurance of local professionals right at your fingertips.
            </p>
            <p>
              Whether you need urgent repairs, regular maintenance, or specialized services, our local service providers are ready to help. 
              Save time, effort, and cost while ensuring your home or office runs smoothly.
            </p>
          </div>
          <div className="about-image">
            <img src={About} alt="Local Services" />
          </div>
        </div>
      </section>

      {/* Services Details */}
      <section className="services-details">
        <h2 className="popular">Our Popular Services</h2>
        {services.map((service, index) => (
          <div 
            className={`service-detail ${index % 2 === 0 ? "normal" : "reverse"}`} 
            key={index}
          >
            <div className="service-text">
              <h3>{service.name}</h3>
              <p>{service.desc}</p>
            </div>
            <div className="service-image">
              <img src={service.img} alt={service.name} />
            </div>
          </div>
        ))}
      </section>

    </div>
  );
}
