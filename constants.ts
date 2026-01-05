
import { Cupcake } from './types';

export const MOCK_CUPCAKES: Cupcake[] = [
  {
    id: '1',
    name: 'Strawberry Velvet',
    description: '采用普罗旺斯有机草莓，搭配丝滑奶油霜与手工白巧克力心，甜美而轻盈。',
    price: 4.50,
    image: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&q=80&w=800',
    category: 'Fruit',
    rating: 4.8,
    ingredients: ['有机草莓', '马达加斯加香草', '手工奶油'],
    detailedIngredients: [
      { name: '有机红颜草莓', origin: '普罗旺斯果园' },
      { name: '波本香草籽', origin: '马达加斯加' },
      { name: '特级发酵黄油', origin: '法国诺曼底' }
    ],
    sizes: ['Petit', 'Classic', 'Grand'],
    stock: 12,
    calories: 320
  },
  {
    id: '2',
    name: 'Mocha Lava',
    description: '浓郁的单源黑巧克力底座，包裹着流心甘那许，表面点缀24K食用金箔。',
    price: 5.20,
    image: 'https://images.unsplash.com/photo-1599785209707-a456fc1337bb?auto=format&fit=crop&q=80&w=800',
    category: 'Decadent',
    rating: 4.9,
    ingredients: ['70% 巧克力', '盐之花', '巧克力流心'],
    detailedIngredients: [
      { name: '单源可可豆', origin: '厄瓜多尔' },
      { name: 'Guerande 盐之花', origin: '法国布列塔尼' },
      { name: '24K 食用金箔', origin: '日本金泽' }
    ],
    sizes: ['Classic', 'Grand'],
    stock: 5,
    calories: 450
  },
  {
    id: '3',
    name: 'Vanilla Pearl',
    description: '如同云朵般轻盈的香草蛋糕，顶层装饰着天蓝色棉花糖霜与手工银珠。',
    price: 3.90,
    image: 'https://images.unsplash.com/photo-1519869325930-28162b597574?auto=format&fit=crop&q=80&w=800',
    category: 'Classic',
    rating: 4.5,
    ingredients: ['波本香草', '棉花糖霜', '有机面粉'],
    detailedIngredients: [
      { name: '纯净香草精', origin: '留尼汪岛' },
      { name: '蓝莲花茶萃取', origin: '天然植物染' },
      { name: '石磨有机面粉', origin: '本土农场' }
    ],
    sizes: ['Petit', 'Classic'],
    stock: 24,
    calories: 280
  },
  {
    id: '4',
    name: 'Zen Matcha',
    description: '特级宇治抹茶粉揉入湿润蛋糕体，搭配白巧克力微甜点缀，禅意十足。',
    price: 4.80,
    image: 'https://images.unsplash.com/photo-1582760901242-f542477f191f?auto=format&fit=crop&q=80&w=800',
    category: 'Tea',
    rating: 4.7,
    ingredients: ['宇治抹茶', '白巧克力', '椴树蜂蜜'],
    detailedIngredients: [
      { name: '祭祀级抹茶粉', origin: '日本京都宇治' },
      { name: '原生椴树蜜', origin: '长白山脉' },
      { name: '丝绒白可可脂', origin: '公平贸易' }
    ],
    sizes: ['Petit', 'Classic'],
    stock: 8,
    calories: 310
  }
];
