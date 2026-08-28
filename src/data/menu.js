import classicChickenImg from '../utils/classic-chicken.png'
import shawarmaImg from '../utils/shawarma.png'
import pizzaImg from '../utils/pizza.png'
import jollofImg from '../utils/jollof.png'
import drinkImg from '../utils/drink.png'

export const menuItems = [
  {
    id: 1,
    category: 'Fried Chicken',
    name: 'Classic Fried Chicken',
    description: 'Crispy seasoned chicken served with house sauce.',
    price: 80,
    image: classicChickenImg,
  },
  {
    id: 2,
    category: 'Burgers',
    name: 'Frontline Burger',
    description: 'Juicy beef patty, garlic mayo, fresh lettuce, and cheese.',
    price: 120,
    image: 'https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 3,
    category: 'Shawarma',
    name: 'Chicken Shawarma Wrap',
    description: 'Tender chicken, salad, and creamy chili sauce in warm wrap.',
    price: 150,
    image: shawarmaImg,
  },
  {
    id: 4,
    category: 'Pizza',
    name: 'Spicy Chicken Pizza',
    description: 'Loaded with chicken, peppers, and melted cheese.',
    price: 250,
    image: pizzaImg,
  },
  {
    id: 5,
    category: 'Rice Meals',
    name: 'Jollof Rice Plate',
    description: 'Savor the rich and spicy chicken jollof with plantain.',
    price: 200,
    image: jollofImg,
  },
  {
    id: 6,
    category: 'Drinks',
    name: 'Citrus Soda',
    description: 'Refreshing soda served ice cold with lemon.',
    price: 35,
    image: drinkImg,
  },
]
