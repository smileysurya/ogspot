export const menuCategories = [
  {
    id: 'chicken',
    name: 'Chicken Specials',
    emoji: '🍗',
    items: [
      { id: 1, name: 'Chicken Popcorn', desc: 'Crispy bite-sized chicken with our secret spice blend', price: 99, rating: 4.8, tag: 'Bestseller', emoji: '🍗', image: 'public/Chicken_Popcorn.jpg' },
      { id: 2, name: "Lay's Chicken", desc: "Crispy fried chicken with Lay's chips crunch coating", price: 129, rating: 4.7, tag: 'New', emoji: '🐔', image: 'public/lay.png' },
      { id: 3, name: 'Chicken Wings', desc: '6-piece crispy wings with hot sauce and ranch dip', price: 149, rating: 4.9, tag: 'Hot', emoji: '🍖', image: 'public/Chicken_Wings.jpg' },
      { id: 4, name: 'Chicken Lollipops', desc: 'Juicy lollipop cuts fried to golden perfection', price: 139, rating: 4.6, tag: null, emoji: '🍡', image: 'public/Chicken_Lollipops.jpg' },
    ]
  },
  {
    id: 'burgers',
    name: 'Burgers & Sandwiches',
    emoji: '🍔',
    items: [
      { id: 5, name: 'Crispy Chicken Burger', desc: 'Thick patty with coleslaw, cheese & special OG sauce', price: 99, rating: 4.9, tag: 'Bestseller', emoji: '🍔', image: 'public/Chicken_burger.jpg' },
      { id: 6, name: 'No-Bun Burger', desc: 'Lettuce-wrapped crispy chicken with jalapeños', price: 89, rating: 4.5, tag: null, emoji: '🥬', image: 'https://images.unsplash.com/photo-1551615593-ef5fe247e8f7?w=400&h=300&fit=crop&q=80' },
      { id: 7, name: 'Chicken Sandwich', desc: 'Soft bread, grilled chicken, fresh veggies & mayo', price: 79, rating: 4.6, tag: null, emoji: '🥪', image: 'https://images.unsplash.com/photo-1709689156424-16fe0e05b47b?w=400&h=300&fit=crop&q=80' },
    ]
  },
  {
    id: 'wraps',
    name: 'Wraps & Street Bites',
    emoji: '🌯',
    items: [
      { id: 8, name: 'Chicken Frankie', desc: 'Mumbai-style roll with spicy chicken and chutney', price: 89, rating: 4.7, tag: 'Spicy', emoji: '🌯', image: 'https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=400&h=300&fit=crop&q=80' },
      { id: 9, name: 'Chicken Roll', desc: 'Flour tortilla stuffed with grilled chicken and veggies', price: 99, rating: 4.6, tag: null, emoji: '🌮', image: 'public/chicken-roll.jpg' },
      { id: 10, name: 'Chicken Bread Omelette', desc: 'Egg omelette stuffed with spiced chicken filling', price: 79, rating: 4.4, tag: null, emoji: '🍳', image: 'public/Bread-Omelette-Sandwich.png' },
      { id: 11, name: 'Pani Puri', desc: '6 pieces with spiced water, potato & chickpea filling', price: 49, rating: 4.5, tag: null, emoji: '🫙', image: 'https://images.unsplash.com/photo-1647144013544-2617adc86729?w=400&h=300&fit=crop&q=80' },
    ]
  },
  {
    id: 'sides',
    name: 'Sides & Drinks',
    emoji: '🍟',
    items: [
      { id: 13, name: 'Loaded Fries with Chicken', desc: 'Crispy fries topped with chicken, cheese sauce & jalapeños', price: 119, rating: 4.8, tag: 'Bestseller', emoji: '🍟', image: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=400&h=300&fit=crop&q=80' },
      { id: 14, name: 'Classic French Fries', desc: 'Golden crispy fries seasoned with our special spice mix', price: 59, rating: 4.5, tag: null, emoji: '🍟', image: 'https://images.unsplash.com/photo-1630384060421-cb20d0e0649d?w=400&h=300&fit=crop&q=80' },
      { id: 15, name: 'Refreshing Mojito', desc: 'Fresh lime mint mojito — Virgin, Blue or Watermelon', price: 79, rating: 4.7, tag: 'New', emoji: '🍹', image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?w=400&h=300&fit=crop&q=80' },
    ]
  }
];

export const bestSellers = [
  { id: 1, name: 'Crispy Chicken Burger', price: 99, rating: 4.9, reviews: 2840, tag: '🔥 #1 Bestseller', emoji: '🍔', image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&h=300&fit=crop&q=80' },
  { id: 2, name: 'Chicken Popcorn', price: 99, rating: 4.8, reviews: 1920, tag: '⭐ Fan Favourite', emoji: '🍗', image: 'https://images.unsplash.com/photo-1562967914-608f82629710?w=400&h=300&fit=crop&q=80' },
  { id: 3, name: 'Chicken Wings', price: 149, rating: 4.9, reviews: 1540, tag: '🌶️ Hot Pick', emoji: '🍖', image: 'https://images.unsplash.com/photo-1608039829572-78524f79c4c7?w=400&h=300&fit=crop&q=80' },
  { id: 4, name: 'Loaded Fries', price: 119, rating: 4.8, reviews: 1230, tag: '😍 Must Try', emoji: '🍟', image: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=400&h=300&fit=crop&q=80' },
  { id: 5, name: 'Refreshing Mojito', price: 79, rating: 4.7, reviews: 980, tag: '🥤 Cooling', emoji: '🍹', image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?w=400&h=300&fit=crop&q=80' },
];

export const reviews = [
  { id: 1, name: 'Rahul Kumar', rating: 5, text: "Best fried chicken in Chennai! The crispy coating and juicy inside is unmatched. OG Spot has raised the bar!", initials: 'RK', color: '#FF6B00' },
  { id: 2, name: 'Priya Sharma', rating: 5, text: "The Chicken Popcorn is absolutely addictive! I drive 20 minutes just for this. Totally worth it every time.", initials: 'PS', color: '#FFC107' },
  { id: 3, name: 'Arun Murugan', rating: 5, text: "Loaded Fries are life-changing! The cheese sauce, chicken combo is ridiculously good. 10/10 would recommend.", initials: 'AM', color: '#E53935' },
  { id: 4, name: 'Deepa Nair', rating: 5, text: "The BUY 1 GET 1 offer is insane value! Two full chicken burgers for ₹99. How do they even do that?!", initials: 'DN', color: '#4CAF50' },
  { id: 5, name: 'Karthik Raja', rating: 5, text: "I've tried all the famous chicken joints in Chennai. OG Spot beats them all hands down. The wings are 🔥", initials: 'KR', color: '#9C27B0' },
  { id: 6, name: 'Meena Krishnan', rating: 4, text: "Super fresh and crispy every single time. The staff is friendly and service is fast. My family's go-to spot!", initials: 'MK', color: '#2196F3' },
];

export const branches = [
  {
    id: 1,
    name: 'OG Spot — OMR (Mettupukkam)',
    address: 'AKDR Tower, Mettupukkam, OMR, Chennai',
    phone: '+91 98765 43210',
    timing: 'Open Daily: 4:30 PM – 10:30 PM',
    mapUrl: 'https://maps.google.com/?q=AKDR+Tower+Mettupukkam+OMR+Chennai',
  },
  {
    id: 2,
    name: 'OG Spot — OMR (Thuraipakkam)',
    address: 'Thuraipakkam Bus Stand, OMR, Chennai',
    phone: '+91 98765 43211',
    timing: 'Open Daily: 4:30 PM – 10:30 PM',
    mapUrl: 'https://maps.google.com/?q=Thuraipakkam+Bus+Stand+OMR+Chennai',
  }
];
