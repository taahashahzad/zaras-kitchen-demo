import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Pizza, Beef, Drumstick, Wine } from 'lucide-react';

interface MenuItem {
  name: string;
  description: string;
  price: string;
  image: string;
}

interface MenuCategory {
  name: string;
  icon: JSX.Element;
  items: MenuItem[];
}

const Menu = () => {
  const [activeCategory, setActiveCategory] = useState(0);
  const [currentSlide, setCurrentSlide] = useState(0);

  const categories: MenuCategory[] = [
    {
      name: 'Pizzas',
      icon: <Pizza size={24} />,
      items: [
        {
          name: 'Margherita Supreme',
          description: 'Classic tomato, mozzarella, fresh basil',
          price: '$12.99',
          image: 'https://images.pexels.com/photos/2147491/pexels-photo-2147491.jpeg?auto=compress&cs=tinysrgb&w=600',
        },
        {
          name: 'Pepperoni Feast',
          description: 'Double pepperoni, extra cheese, herbs',
          price: '$14.99',
          image: 'https://images.pexels.com/photos/1653877/pexels-photo-1653877.jpeg?auto=compress&cs=tinysrgb&w=600',
        },
        {
          name: 'BBQ Chicken',
          description: 'BBQ sauce, grilled chicken, onions',
          price: '$15.99',
          image: 'https://images.pexels.com/photos/905847/pexels-photo-905847.jpeg?auto=compress&cs=tinysrgb&w=600',
        },
        {
          name: 'Veggie Delight',
          description: 'Mixed vegetables, olives, mushrooms',
          price: '$13.99',
          image: 'https://images.pexels.com/photos/1146760/pexels-photo-1146760.jpeg?auto=compress&cs=tinysrgb&w=600',
        },
      ],
    },
    {
      name: 'Burgers',
      icon: <Beef size={24} />,
      items: [
        {
          name: 'Classic Beef Burger',
          description: 'Angus beef, lettuce, tomato, special sauce',
          price: '$9.99',
          image: 'https://images.pexels.com/photos/1639557/pexels-photo-1639557.jpeg?auto=compress&cs=tinysrgb&w=600',
        },
        {
          name: 'Cheese Explosion',
          description: 'Triple cheese, caramelized onions, pickles',
          price: '$11.99',
          image: 'https://images.pexels.com/photos/1556698/pexels-photo-1556698.jpeg?auto=compress&cs=tinysrgb&w=600',
        },
        {
          name: 'Spicy Chicken',
          description: 'Crispy chicken, jalapeños, chipotle mayo',
          price: '$10.99',
          image: 'https://images.pexels.com/photos/2725744/pexels-photo-2725744.jpeg?auto=compress&cs=tinysrgb&w=600',
        },
        {
          name: 'Mushroom Swiss',
          description: 'Sautéed mushrooms, Swiss cheese, garlic aioli',
          price: '$11.49',
          image: 'https://images.pexels.com/photos/3219483/pexels-photo-3219483.jpeg?auto=compress&cs=tinysrgb&w=600',
        },
      ],
    },
    {
      name: 'Fast Food',
      icon: <Drumstick size={24} />,
      items: [
        {
          name: 'Crispy Wings',
          description: '10 pieces with choice of sauce',
          price: '$8.99',
          image: 'https://images.pexels.com/photos/1437267/pexels-photo-1437267.jpeg?auto=compress&cs=tinysrgb&w=600',
        },
        {
          name: 'Loaded Fries',
          description: 'Cheese, bacon bits, sour cream',
          price: '$6.99',
          image: 'https://images.pexels.com/photos/1583884/pexels-photo-1583884.jpeg?auto=compress&cs=tinysrgb&w=600',
        },
        {
          name: 'Chicken Tenders',
          description: '6 pieces with honey mustard',
          price: '$7.99',
          image: 'https://images.pexels.com/photos/2337862/pexels-photo-2337862.jpeg?auto=compress&cs=tinysrgb&w=600',
        },
        {
          name: 'Onion Rings',
          description: 'Golden crispy with ranch dip',
          price: '$5.99',
          image: 'https://images.pexels.com/photos/2664216/pexels-photo-2664216.jpeg?auto=compress&cs=tinysrgb&w=600',
        },
      ],
    },
    {
      name: 'Drinks',
      icon: <Wine size={24} />,
      items: [
        {
          name: 'Fresh Lemonade',
          description: 'House-made with fresh lemons',
          price: '$3.99',
          image: 'https://images.pexels.com/photos/96974/pexels-photo-96974.jpeg?auto=compress&cs=tinysrgb&w=600',
        },
        {
          name: 'Milkshakes',
          description: 'Chocolate, vanilla, or strawberry',
          price: '$5.99',
          image: 'https://images.pexels.com/photos/1031177/pexels-photo-1031177.jpeg?auto=compress&cs=tinysrgb&w=600',
        },
        {
          name: 'Smoothies',
          description: 'Mixed berry or tropical mango',
          price: '$6.49',
          image: 'https://images.pexels.com/photos/775032/pexels-photo-775032.jpeg?auto=compress&cs=tinysrgb&w=600',
        },
        {
          name: 'Iced Coffee',
          description: 'Cold brew with your choice of flavor',
          price: '$4.49',
          image: 'https://images.pexels.com/photos/1251175/pexels-photo-1251175.jpeg?auto=compress&cs=tinysrgb&w=600',
        },
      ],
    },
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % categories[activeCategory].items.length);
    }, 5000);

    return () => clearInterval(timer);
  }, [activeCategory, categories]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % categories[activeCategory].items.length);
  };

  const prevSlide = () => {
    setCurrentSlide(
      (prev) =>
        (prev - 1 + categories[activeCategory].items.length) %
        categories[activeCategory].items.length
    );
  };

  const handleCategoryChange = (index: number) => {
    setActiveCategory(index);
    setCurrentSlide(0);
  };

  return (
    <section id="menu" className="py-20 bg-zinc-950 text-white relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-orange-600/5 to-transparent"></div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Our <span className="text-orange-500">Menu</span>
          </h2>
          <p className="text-gray-400 text-lg">Explore our delicious offerings</p>
        </div>

        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((category, index) => (
            <button
              key={index}
              onClick={() => handleCategoryChange(index)}
              className={`flex items-center gap-2 px-6 py-3 rounded-full font-semibold transition-all duration-300 transform hover:scale-105 ${
                activeCategory === index
                  ? 'bg-orange-600 text-white shadow-lg shadow-orange-500/50'
                  : 'bg-zinc-900 text-gray-400 hover:bg-zinc-800'
              }`}
            >
              {category.icon}
              <span>{category.name}</span>
            </button>
          ))}
        </div>

        <div className="relative max-w-6xl mx-auto">
          <div className="overflow-hidden">
            <div
              className="flex transition-transform duration-500 ease-out"
              style={{ transform: `translateX(-${currentSlide * 100}%)` }}
            >
              {categories[activeCategory].items.map((item, index) => (
                <div key={index} className="min-w-full px-4">
                  <div className="bg-zinc-900 rounded-2xl overflow-hidden max-w-4xl mx-auto transform hover:scale-105 transition-all duration-300 hover:shadow-2xl hover:shadow-orange-500/30">
                    <div className="grid md:grid-cols-2 gap-0">
                      <div className="h-80 md:h-auto">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="p-8 flex flex-col justify-center">
                        <h3 className="text-3xl font-bold mb-3">{item.name}</h3>
                        <p className="text-gray-400 text-lg mb-6">{item.description}</p>
                        <div className="flex items-center justify-between">
                          <span className="text-4xl font-bold text-orange-500">
                            {item.price}
                          </span>
                          <button className="px-6 py-3 bg-orange-600 hover:bg-orange-700 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105">
                            Add to Cart
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <button
            onClick={prevSlide}
            className="absolute left-0 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-orange-600 p-3 rounded-full transition-all duration-300 backdrop-blur-sm"
          >
            <ChevronLeft size={30} />
          </button>
          <button
            onClick={nextSlide}
            className="absolute right-0 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-orange-600 p-3 rounded-full transition-all duration-300 backdrop-blur-sm"
          >
            <ChevronRight size={30} />
          </button>

          <div className="flex justify-center gap-2 mt-8">
            {categories[activeCategory].items.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentSlide(index)}
                className={`h-2 rounded-full transition-all duration-300 ${
                  currentSlide === index ? 'w-8 bg-orange-600' : 'w-2 bg-gray-600'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Menu;
