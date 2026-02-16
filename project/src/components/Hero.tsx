import { ChevronDown } from 'lucide-react';

const Hero = () => {
  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      className="relative h-screen flex items-center justify-center overflow-hidden"
    >
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url('https://images.pexels.com/photos/1639557/pexels-photo-1639557.jpeg?auto=compress&cs=tinysrgb&w=1920')`,
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/70 to-black/90"></div>
      </div>

      <div className="relative z-10 text-center px-4 max-w-5xl mx-auto animate-fadeIn">
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold text-white mb-6 animate-slideDown">
          Fresh. Hot. <span className="text-orange-500">Delicious.</span>
        </h1>
        <p className="text-xl md:text-2xl text-gray-300 mb-12 animate-slideUp">
          Serving the best pizzas, burgers & fast food in town.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fadeInDelay">
          <button
            onClick={() => scrollToSection('menu')}
            className="px-8 py-4 bg-orange-600 hover:bg-orange-700 text-white font-semibold rounded-lg transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-orange-500/50"
          >
            View Menu
          </button>
          <button
            onClick={() => scrollToSection('contact')}
            className="px-8 py-4 bg-transparent border-2 border-white hover:bg-white hover:text-black text-white font-semibold rounded-lg transform hover:scale-105 transition-all duration-300"
          >
            Order Now
          </button>
        </div>
      </div>

      <button
        onClick={() => scrollToSection('about')}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white animate-bounce cursor-pointer z-10"
      >
        <ChevronDown size={40} />
      </button>
    </section>
  );
};

export default Hero;
