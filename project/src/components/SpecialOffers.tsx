import { Sparkles } from 'lucide-react';

const SpecialOffers = () => {
  const offers = [
    {
      title: 'Family Feast',
      description: '2 Large Pizzas + 1 Side + 2L Drink',
      originalPrice: '$45.99',
      price: '$34.99',
      discount: '25% OFF',
      image: 'https://images.pexels.com/photos/708587/pexels-photo-708587.jpeg?auto=compress&cs=tinysrgb&w=800',
    },
    {
      title: 'Burger Combo',
      description: '2 Burgers + Large Fries + 2 Drinks',
      originalPrice: '$28.99',
      price: '$21.99',
      discount: '20% OFF',
      image: 'https://images.pexels.com/photos/1633578/pexels-photo-1633578.jpeg?auto=compress&cs=tinysrgb&w=800',
    },
    {
      title: 'Weekend Special',
      description: 'Any Pizza + Wings + Dessert',
      originalPrice: '$32.99',
      price: '$24.99',
      discount: '30% OFF',
      image: 'https://images.pexels.com/photos/1566837/pexels-photo-1566837.jpeg?auto=compress&cs=tinysrgb&w=800',
    },
  ];

  return (
    <section className="py-20 bg-black text-white relative overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-orange-600/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-red-600/10 rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Sparkles className="text-orange-500" size={32} />
            <h2 className="text-4xl md:text-5xl font-bold">
              Special <span className="text-orange-500">Offers</span>
            </h2>
            <Sparkles className="text-orange-500" size={32} />
          </div>
          <p className="text-gray-400 text-lg">
            Limited time deals you don't want to miss!
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {offers.map((offer, index) => (
            <div
              key={index}
              className="bg-zinc-900 rounded-2xl overflow-hidden transform hover:scale-105 transition-all duration-300 relative group"
              style={{ animationDelay: `${index * 200}ms` }}
            >
              <div className="absolute top-4 right-4 z-10">
                <div className="bg-red-600 text-white px-4 py-2 rounded-full font-bold text-sm animate-pulse shadow-lg shadow-red-500/50">
                  {offer.discount}
                </div>
              </div>

              <div className="h-48 overflow-hidden">
                <img
                  src={offer.image}
                  alt={offer.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>

              <div className="p-6">
                <h3 className="text-2xl font-bold mb-2">{offer.title}</h3>
                <p className="text-gray-400 mb-4">{offer.description}</p>

                <div className="flex items-center gap-3 mb-4">
                  <span className="text-gray-500 line-through text-lg">
                    {offer.originalPrice}
                  </span>
                  <span className="text-3xl font-bold text-orange-500 glow-text">
                    {offer.price}
                  </span>
                </div>

                <button className="w-full py-3 bg-orange-600 hover:bg-orange-700 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-orange-500/50">
                  Order Now
                </button>
              </div>

              <div className="absolute inset-0 bg-gradient-to-t from-orange-600/0 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SpecialOffers;
