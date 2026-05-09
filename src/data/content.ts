export interface Motorcycle {
  id: string;
  name: string;
  category: 'Classic' | 'Adventure' | 'Cruiser' | 'Roadster' | 'Twin';
  engine: string;
  power: string;
  torque: string;
  description: string;
  image: string;
  price: string;
}

export interface Accessory {
  id: string;
  name: string;
  category: 'Apparel' | 'Luggage' | 'Protection' | 'Comfort';
  description: string;
  image: string;
  price: string;
}

export const motorcycles: Motorcycle[] = [
  {
    id: 'interceptor-650',
    name: 'Interceptor 650',
    category: 'Twin',
    engine: '648cc Parallel Twin',
    power: '47 BHP @ 7150 RPM',
    torque: '52 Nm @ 5250 RPM',
    description: 'The quintessential modern classic roadster. Timeless style meets modern performance.',
    image: 'https://images.unsplash.com/photo-1558981403-c5f9899a28bc?auto=format&fit=crop&q=80&w=800',
    price: 'Starting from $6,149'
  },
  {
    id: 'himalayan-450',
    name: 'The New Himalayan',
    category: 'Adventure',
    engine: '452cc Liquid Cooled',
    power: '40.02 PS @ 8000 RPM',
    torque: '40 Nm @ 5500 RPM',
    description: 'Built for all roads. Built for no roads. The ultimate companion for your epic adventures.',
    image: 'https://images.unsplash.com/photo-1614164185128-e4ec99c436d7?auto=format&fit=crop&q=80&w=800',
    price: 'Starting from $5,449'
  },
  {
    id: 'classic-350',
    name: 'Classic 350',
    category: 'Classic',
    engine: '349cc Air-Oil Cooled',
    power: '20.2 BHP @ 6100 RPM',
    torque: '27 Nm @ 4000 RPM',
    description: 'Born of a heritage that dates back to 1948. The unmistakable sound and soul of Royal Enfield.',
    image: 'https://images.unsplash.com/photo-1622185135505-2d795003994a?auto=format&fit=crop&q=80&w=800',
    price: 'Starting from $4,599'
  },
  {
    id: 'shotgun-650',
    name: 'Shotgun 650',
    category: 'Twin',
    engine: '648cc Parallel Twin',
    power: '47 BHP @ 7250 RPM',
    torque: '52.3 Nm @ 5650 RPM',
    description: 'A custom-inspired motorcycle that breaks the mold. Pure aesthetic meet pure performance.',
    image: 'https://images.unsplash.com/photo-1591637333184-19aa84b3e01f?auto=format&fit=crop&q=80&w=800',
    price: 'Starting from $6,899'
  },
  {
    id: 'super-meteor-650',
    name: 'Super Meteor 650',
    category: 'Cruiser',
    engine: '648cc Parallel Twin',
    power: '47 BHP @ 7250 RPM',
    torque: '52.3 Nm @ 5650 RPM',
    description: 'Cruising at its purest. Relaxed ergonomics and the smooth power of the 650 Twin.',
    image: 'https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?auto=format&fit=crop&q=80&w=800',
    price: 'Starting from $6,999'
  }
];

export const accessories: Accessory[] = [
  {
    id: 'leather-jacket',
    name: 'Streetwear Leather Jacket',
    category: 'Apparel',
    description: 'Premium cowhide leather with CE level 2 protection.',
    image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&q=80&w=800',
    price: '$249'
  },
  {
    id: 'touring-panniers',
    name: 'Adventure Pannier Kit',
    category: 'Luggage',
    description: 'Waterproof aluminum panniers with 37L capacity each.',
    image: 'https://images.unsplash.com/photo-1589113316204-517fc59817e0?auto=format&fit=crop&q=80&w=800',
    price: '$450'
  }
];
