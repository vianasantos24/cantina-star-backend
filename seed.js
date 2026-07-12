const mongoose = require('mongoose');
require('dotenv').config();

// Connect to MongoDB
mongoose.connect(process.env.MONGODB_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true
});

// Menu Schema
const menuSchema = new mongoose.Schema({
  id: String,
  name: String,
  category: String,
  price: Number,
  description: String,
  image: String,
  available: { type: Boolean, default: true }
}, { timestamps: true });

const Menu = mongoose.model('Menu', menuSchema);

// Sample Menu Items (Brazilian Boteco Style)
const menuItems = [
  // Appetizers
  {
    id: '1',
    name: 'Pastéis de Queso',
    category: 'Appetizers',
    price: 8.99,
    description: 'Crispy fried pastries with cheese filling',
    image: 'pasteis.jpg',
    available: true
  },
  {
    id: '2',
    name: 'Coxinhas de Frango',
    category: 'Appetizers',
    price: 7.99,
    description: 'Chicken croquettes with creamy center',
    image: 'coxinhas.jpg',
    available: true
  },
  {
    id: '3',
    name: 'Bolinhas de Carne',
    category: 'Appetizers',
    price: 9.99,
    description: 'Meat balls in tomato sauce',
    image: 'bolinhas.jpg',
    available: true
  },
  {
    id: '4',
    name: 'Acarajé',
    category: 'Appetizers',
    price: 6.99,
    description: 'Black-eyed pea fritters with shrimp',
    image: 'acaraje.jpg',
    available: true
  },

  // Main Dishes
  {
    id: '5',
    name: 'Feijoada Completa',
    category: 'Main Dishes',
    price: 16.99,
    description: 'Traditional black bean stew with pork cuts',
    image: 'feijoada.jpg',
    available: true
  },
  {
    id: '6',
    name: 'Moqueca Baiana',
    category: 'Main Dishes',
    price: 18.99,
    description: 'Shrimp and fish stew in coconut milk',
    image: 'moqueca.jpg',
    available: true
  },
  {
    id: '7',
    name: 'Frango à Passarinho',
    category: 'Main Dishes',
    price: 14.99,
    description: 'Crispy fried chicken pieces with garlic',
    image: 'frango.jpg',
    available: true
  },
  {
    id: '8',
    name: 'Picanha Grelhada',
    category: 'Main Dishes',
    price: 22.99,
    description: 'Grilled Brazilian ribeye cut',
    image: 'picanha.jpg',
    available: true
  },

  // Sides
  {
    id: '9',
    name: 'Pão de Queijo',
    category: 'Sides',
    price: 5.99,
    description: 'Warm cheese bread rolls',
    image: 'pao.jpg',
    available: true
  },
  {
    id: '10',
    name: 'Feijão Tropeiro',
    category: 'Sides',
    price: 6.99,
    description: 'Beans with cassava flour and bacon',
    image: 'feijao.jpg',
    available: true
  },
  {
    id: '11',
    name: 'Arroz e Feijão',
    category: 'Sides',
    price: 4.99,
    description: 'Rice and beans - Brazilian staple',
    image: 'arroz.jpg',
    available: true
  },
  {
    id: '12',
    name: 'Mandioca Frita',
    category: 'Sides',
    price: 5.99,
    description: 'Fried cassava sticks',
    image: 'mandioca.jpg',
    available: true
  },

  // Desserts
  {
    id: '13',
    name: 'Brigadeiro',
    category: 'Desserts',
    price: 4.99,
    description: 'Chocolate truffle - classic treat',
    image: 'brigadeiro.jpg',
    available: true
  },
  {
    id: '14',
    name: 'Pavê',
    category: 'Desserts',
    price: 7.99,
    description: 'Layered dessert with cream and wafers',
    image: 'pave.jpg',
    available: true
  },
  {
    id: '15',
    name: 'Pudim de Leite Condensado',
    category: 'Desserts',
    price: 6.99,
    description: 'Caramel flan with condensed milk',
    image: 'pudim.jpg',
    available: true
  },
  {
    id: '16',
    name: 'Açaí Bowl',
    category: 'Desserts',
    price: 8.99,
    description: 'Frozen açaí with granola and berries',
    image: 'acai.jpg',
    available: true
  },

  // Drinks
  {
    id: '17',
    name: 'Caipirinha Clássica',
    category: 'Drinks',
    price: 9.99,
    description: 'Cachaça with lime and sugar',
    image: 'caipirinha.jpg',
    available: true
  },
  {
    id: '18',
    name: 'Caipirinha de Morango',
    category: 'Drinks',
    price: 10.99,
    description: 'Cachaça with fresh strawberry',
    image: 'caipirinha_morango.jpg',
    available: true
  },
  {
    id: '19',
    name: 'Água de Coco',
    category: 'Drinks',
    price: 5.99,
    description: 'Fresh coconut water',
    image: 'agua_coco.jpg',
    available: true
  },
  {
    id: '20',
    name: 'Suco Natural',
    category: 'Drinks',
    price: 6.99,
    description: 'Fresh fruit juice - ask for flavor',
    image: 'suco.jpg',
    available: true
  }
];

async function seed() {
  try {
    // Clear existing menu items
    await Menu.deleteMany({});
    console.log('🗑️  Cleared existing menu items');

    // Insert new items
    const result = await Menu.insertMany(menuItems);
    console.log(`✅ Seeded ${result.length} menu items successfully!`);

    // Display seeded items
    const allItems = await Menu.find().sort({ category: 1 });
    console.log('\n📋 Menu Items by Category:');
    let currentCategory = '';
    allItems.forEach(item => {
      if (item.category !== currentCategory) {
        currentCategory = item.category;
        console.log(`\n${currentCategory}:`);
      }
      console.log(`  - ${item.name} ($${item.price})`);
    });

    console.log('\n✨ Database seeding complete!');
    process.exit(0);
  } catch (error) {
    console.error('❌ Seeding failed:', error.message);
    process.exit(1);
  }
}

seed();
