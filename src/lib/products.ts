export type Product = {
    id: string;
    name: string;
    description: string;
    price: number;
    stock: number;
    imageId: string;
  };
  
  export const products: Product[] = [
    {
      id: 'prod_001',
      name: 'Classic Chips',
      description: 'Crispy potato chips with a classic flavor',
      price: 25,
      stock: 15,
      imageId: 'chips',
    },
    {
      id: 'prod_002',
      name: 'Chocolate Bar',
      description: 'Rich milk chocolate bar',
      price: 45,
      stock: 20,
      imageId: 'chocolate',
    },
    {
      id: 'prod_003',
      name: 'Energy Drink',
      description: 'Refreshing energy drink to boost your day',
      price: 60,
      stock: 12,
      imageId: 'energy_drink',
    },
    {
      id: 'prod_004',
      name: 'Cookies Pack',
      description: 'Delicious chocolate chip cookies',
      price: 35,
      stock: 18,
      imageId: 'cookies',
    },
    {
      id: 'prod_005',
      name: 'Nuts Mix',
      description: 'Premium mixed nuts for healthy snacking',
      price: 55,
      stock: 10,
      imageId: 'nuts',
    },
    {
      id: 'prod_006',
      name: 'Soda Can',
      description: 'Refreshing carbonated soft drink',
      price: 30,
      stock: 25,
      imageId: 'soda',
    },
    {
      id: 'prod_007',
      name: 'Granola Bar',
      description: 'Healthy and wholesome granola bar',
      price: 20,
      stock: 22,
      imageId: 'granola',
    },
    {
      id: 'prod_008',
      name: 'Pretzels',
      description: 'Salty and crunchy pretzels',
      price: 20,
      stock: 15,
      imageId: 'pretzel',
    },
    {
      id: 'prod_009',
      name: 'Gummy Bears',
      description: 'Chewy and fruity gummy bears',
      price: 30,
      stock: 18,
      imageId: 'gummy_bears',
    },
    {
      id: 'prod_010',
      name: 'Trail Mix',
      description: 'A mix of nuts, seeds, and dried fruit',
      price: 50,
      stock: 14,
      imageId: 'trail_mix',
    },
    {
      id: 'prod_011',
      name: 'Popcorn',
      description: 'Classic buttered popcorn',
      price: 25,
      stock: 20,
      imageId: 'popcorn',
    },
    {
      id: 'prod_012',
      name: 'Beef Jerky',
      description: 'Savory and high-protein beef jerky',
      price: 70,
      stock: 10,
      imageId: 'beef_jerky',
    },
  ];
  