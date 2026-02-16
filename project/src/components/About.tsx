import { Leaf, Truck, DollarSign } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

const About = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const features = [
    {
      icon: <Leaf size={40} />,
      title: 'Fresh Ingredients',
      description: 'Only the finest and freshest ingredients in every dish',
    },
    {
      icon: <Truck size={40} />,
      title: 'Fast Delivery',
      description: 'Hot food delivered to your door in under 30 minutes',
    },
    {
      icon: <DollarSign size={40} />,
      title: 'Affordable Prices',
      description: 'Premium quality without breaking the bank',
    },
  ];

  return (
    <section ref={sectionRef} id="about" className="py-20 bg-black text-white">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 items-center mb-20">
          <div
            className={`transition-all duration-1000 ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-20'
            }`}
          >
            <img
              src="https://images.pexels.com/photos/1566837/pexels-photo-1566837.jpeg?auto=compress&cs=tinysrgb&w=800"
              alt="Restaurant interior"
              className="rounded-2xl shadow-2xl w-full h-[400px] object-cover"
            />
          </div>

          <div
            className={`transition-all duration-1000 delay-300 ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-20'
            }`}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Welcome to <span className="text-orange-500">Zara's Kitchen</span>
            </h2>
            <p className="text-gray-300 text-lg mb-4 leading-relaxed">
              For over a decade, Zara's Kitchen has been serving the community with
              passion, quality, and dedication. What started as a small family kitchen
              has grown into the town's favorite destination for authentic fast food.
            </p>
            <p className="text-gray-300 text-lg leading-relaxed">
              Every dish is prepared with love, using time-tested recipes and the
              freshest ingredients. We believe great food brings people together, and
              that's exactly what we strive to do every single day.
            </p>
          </div>
        </div>

        <div className="text-center mb-12">
          <h3 className="text-3xl md:text-4xl font-bold">
            Why Choose <span className="text-orange-500">Us?</span>
          </h3>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className={`bg-zinc-900 p-8 rounded-xl text-center transform hover:scale-105 transition-all duration-300 hover:shadow-2xl hover:shadow-orange-500/20 ${
                isVisible
                  ? 'opacity-100 translate-y-0'
                  : 'opacity-0 translate-y-10'
              }`}
              style={{ transitionDelay: `${index * 200}ms` }}
            >
              <div className="text-orange-500 flex justify-center mb-4">
                {feature.icon}
              </div>
              <h4 className="text-xl font-bold mb-3">{feature.title}</h4>
              <p className="text-gray-400">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
