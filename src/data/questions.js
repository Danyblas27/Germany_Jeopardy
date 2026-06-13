export const CATEGORIES = [
  {
    id: 'random-facts',
    name: 'Random Facts',
    emoji: '🇩🇪',
    color: { bg: '#2A4A62', label: '#A8C8DC', hover: '#315572' },
  },
  {
    id: 'food-drinks',
    name: 'Food & Drinks',
    emoji: '🥨',
    color: { bg: '#4A3820', label: '#D4B882', hover: '#564226' },
  },
  {
    id: 'culture',
    name: 'Culture & Traditions',
    emoji: '🏰',
    color: { bg: '#3A2A50', label: '#C0A0D8', hover: '#453060' },
  },
  {
    id: 'sports',
    name: 'World Cup & Sports',
    emoji: '⚽',
    color: { bg: '#1E3D28', label: '#88C898', hover: '#244830' },
  },
  {
    id: 'brands',
    name: 'Brands & Inventions',
    emoji: '🏭',
    color: { bg: '#4A2028', label: '#D89098', hover: '#562530' },
  },
];

export const POINT_VALUES = [100, 200, 300, 400, 500];

// correctAnswer is 0-indexed (0=A, 1=B, 2=C, 3=D)
export const QUESTIONS = {
  'random-facts': {
    100: {
      question: 'What are the three official colors of the German flag?',
      options: ['Red, White, and Blue', 'Black, Red, and Gold (Yellow)', 'Green, Black, and Gold', 'Black, White, and Red'],
      correctAnswer: 1,
    },
    200: {
      question: 'True or False: It is illegal to run out of fuel (gasoline) on the German highway (Autobahn).',
      options: ['True', 'False', 'Only on weekends', 'Only for trucks'],
      correctAnswer: 0,
    },
    300: {
      question: 'Germany shares its land borders with how many countries?',
      options: ['5 countries', '7 countries', '9 countries', '12 countries'],
      correctAnswer: 2,
    },
    400: {
      question: "Germany has more than 25,000 of these old, royal buildings. Disney's logo is inspired by one of them. What are they?",
      options: ['Skyscrapers', 'Cathedrals', 'Castles', 'Windmills'],
      correctAnswer: 2,
    },
    500: {
      question: 'While smoking is highly restricted in buildings, what unusual item is still legally sold in street vending machines across Germany?',
      options: ['Beer bottles', 'Hot sausages', 'Cigarettes', 'Gummy bears'],
      correctAnswer: 2,
    },
  },
  'food-drinks': {
    100: {
      question: 'This soft, baked pastry is twisted into a knot and covered in coarse salt. What is it?',
      options: ['Croissant', 'Pretzel', 'Baguette', 'Donut'],
      correctAnswer: 1,
    },
    200: {
      question: 'Germany has more than 1,500 varieties of this specific meat product, often grilled and eaten with mustard. What is it?',
      options: ['Steak', 'Chicken wings', 'Sausage (Bratwurst)', 'Meatballs'],
      correctAnswer: 2,
    },
    300: {
      question: 'This healthy meal made of rolled oats, grains, nuts, and dried fruit was popularized in the German Alpine region. What is it called?',
      options: ['Muesli', 'Corn flakes', 'Pancakes', 'Porridge'],
      correctAnswer: 0,
    },
    400: {
      question: 'What vegetable is fermented to make the famous German side dish known as "Sauerkraut"?',
      options: ['Potato', 'Cabbage', 'Carrot', 'Onion'],
      correctAnswer: 1,
    },
    500: {
      question: 'What exactly is a German "Spaghettieis"?',
      options: [
        'Regular Italian pasta with sweet tomato sauce',
        'Ice cream pressed to look like spaghetti noodles with strawberry sauce',
        'A specialized type of German pizza topped with noodles',
        'Cold noodle soup eaten during hot summer days',
      ],
      correctAnswer: 1,
    },
  },
  culture: {
    100: {
      question: 'What is the capital and largest city of Germany?',
      options: ['Munich', 'Frankfurt', 'Berlin', 'Hamburg'],
      correctAnswer: 2,
    },
    200: {
      question: 'German builds massive compound words. The word "Hand-schuh" literally translates to "Hand-shoe". What is it?',
      options: ['A sock', 'A ring', 'A glove', 'A bracelet'],
      correctAnswer: 2,
    },
    300: {
      question: 'Which massive world-famous festival takes place in Munich every autumn, featuring traditional clothing and large tents?',
      options: ['Tomorrowland', 'Oktoberfest', 'Carnival of Cultures', 'Winter Dom'],
      correctAnswer: 1,
    },
    400: {
      question: "If you congratulate someone or blow out birthday candles BEFORE their actual birthday in Germany, it is believed to bring:",
      options: ['Great wealth', 'Bad luck', 'Good health', 'Many years of rain'],
      correctAnswer: 1,
    },
    500: {
      question: 'Which famous German brothers collected and published classic folk fairy tales like Cinderella and Hansel and Gretel?',
      options: ['The Brothers Grimm', 'The Warner Brothers', 'The Wright Brothers', 'The Dassler Brothers'],
      correctAnswer: 0,
    },
  },
  sports: {
    100: {
      question: 'What is undisputedly the most popular and widely followed sport in Germany?',
      options: ['Basketball', 'Tennis', 'Football (Soccer)', 'Ice Hockey'],
      correctAnswer: 2,
    },
    200: {
      question: 'How many times has the German men\'s national football team won the FIFA World Cup?',
      options: ['2 times', '3 times', '4 times', '5 times'],
      correctAnswer: 2,
    },
    300: {
      question: 'What is the official German nickname used globally for their national football team?',
      options: ['Die Mannschaft', 'El Tricolor', 'The Three Lions', 'Les Bleus'],
      correctAnswer: 0,
    },
    400: {
      question: 'Which iconic German football defensive legend and World Cup champion was famously nicknamed "Der Kaiser"?',
      options: ['Miroslav Klose', 'Oliver Kahn', 'Franz Beckenbauer', 'Thomas Müller'],
      correctAnswer: 2,
    },
    500: {
      question: 'In the 2014 World Cup semifinals, Germany shocked the world by defeating the host country 7-1. Who did they beat?',
      options: ['Argentina', 'Brazil', 'France', 'Spain'],
      correctAnswer: 1,
    },
  },
  brands: {
    100: {
      question: 'Which of the following contains ONLY famous German-founded automotive corporations?',
      options: ['Ferrari, Fiat, and Alfa Romeo', 'BMW, Mercedes-Benz, and Audi', 'Toyota, Honda, and Nissan', 'Ford, Chevrolet, and Tesla'],
      correctAnswer: 1,
    },
    200: {
      question: 'This international sportswear giant with a distinct three-stripe logo was founded by German cobbler Adolf Dassler. What is it?',
      options: ['Nike', 'Puma', 'Adidas', 'Reebok'],
      correctAnswer: 2,
    },
    300: {
      question: 'Which common pain-relief medication was invented and originally patented by the German chemical company Bayer in 1899?',
      options: ['Ibuprofen', 'Paracetamol', 'Aspirin', 'Vitamin C'],
      correctAnswer: 2,
    },
    400: {
      question: 'The world-famous chewy gummy bears were invented in Bonn, Germany in 1922. What is the name of the brand?',
      options: ['Trolli', 'Haribo', 'Skittles', 'Starburst'],
      correctAnswer: 1,
    },
    500: {
      question: 'What ubiquitous digital audio file format was researched and developed by German engineers at the Fraunhofer Institute?',
      options: ['MP3', 'WAV', 'FLAC', 'MIDI'],
      correctAnswer: 0,
    },
  },
};
