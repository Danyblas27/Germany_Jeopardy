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
      insight: 'These colors represent German democracy and unity. They originated from the uniforms of the Lützow Free Corps during the Napoleonic Wars — black coats with red facings and gold-colored brass buttons.',
    },
    200: {
      question: 'True or False: It is illegal to run out of fuel (gasoline) on the German highway (Autobahn).',
      options: ['True', 'False', 'Only on weekends', 'Only for trucks'],
      correctAnswer: 0,
      insight: 'Running out of fuel on the Autobahn is considered a preventable breakdown — meaning you are illegally stopping on a high-speed highway where stopping is strictly forbidden except in absolute emergencies.',
    },
    300: {
      question: 'Germany shares its land borders with how many countries?',
      options: ['5 countries', '7 countries', '9 countries', '12 countries'],
      correctAnswer: 2,
      insight: 'With 9 neighbors, Germany is tied with Russia for second-most in Europe. Within western Europe, it serves as a massive geographical and economic crossroads.',
    },
    400: {
      question: "Germany has more than 25,000 of these old, royal buildings. Disney's logo is inspired by one of them. What are they?",
      options: ['Skyscrapers', 'Cathedrals', 'Castles', 'Windmills'],
      correctAnswer: 2,
      insight: 'Neuschwanstein Castle in Bavaria is the specific fairy-tale castle that inspired Walt Disney\'s design for Sleeping Beauty\'s Castle at Disneyland and the famous company logo.',
    },
    500: {
      question: 'While smoking is highly restricted in buildings, what unusual item is still legally sold in street vending machines across Germany?',
      options: ['Beer bottles', 'Hot sausages', 'Cigarettes', 'Gummy bears'],
      correctAnswer: 2,
      insight: 'While Germany banned indoor public smoking in 2007, thousands of outdoor automated cigarette vending machines (Zigarettenautomaten) remain on streets, accessible via age verification using an ID card or driver\'s license.',
    },
  },
  'food-drinks': {
    100: {
      question: 'This soft, baked pastry is twisted into a knot and covered in coarse salt. What is it?',
      options: ['Croissant', 'Pretzel', 'Baguette', 'Donut'],
      correctAnswer: 1,
      insight: 'The classic twisted shape was originally created by Christian monks in the Early Middle Ages. The loops were designed to resemble arms crossed in prayer, and the three holes represented the Holy Trinity.',
    },
    200: {
      question: 'Germany has more than 1,500 varieties of this specific meat product, often grilled and eaten with mustard. What is it?',
      options: ['Steak', 'Chicken wings', 'Sausage (Bratwurst)', 'Meatballs'],
      correctAnswer: 2,
      insight: 'The Nürnberger Rostbratwurst is protected under EU law — it must be made in the city of Nuremberg and be exactly between 7 to 9 centimeters long.',
    },
    300: {
      question: 'This healthy meal made of rolled oats, grains, nuts, and dried fruit was popularized in the German Alpine region. What is it called?',
      options: ['Muesli', 'Corn flakes', 'Pancakes', 'Porridge'],
      correctAnswer: 0,
      insight: 'Muesli was developed around 1900 by Swiss physician Maximilian Bircher-Benner as a healthy dietary hospital treatment for patients.',
    },
    400: {
      question: 'What vegetable is fermented to make the famous German side dish known as "Sauerkraut"?',
      options: ['Potato', 'Cabbage', 'Carrot', 'Onion'],
      correctAnswer: 1,
      insight: 'Sauerkraut means "sour cabbage." The sour flavor comes from natural lactic acid fermentation — a preservation method that kept sailors healthy on long voyages thanks to its high Vitamin C content.',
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
      insight: 'Invented by Dario Fontanella in Mannheim in 1969, Spaghettieis features vanilla ice cream pressed through a potato ricer, topped with strawberry coulis ("tomato sauce") and white chocolate flakes ("parmesan").',
    },
  },
  culture: {
    100: {
      question: 'What is the capital and largest city of Germany?',
      options: ['Munich', 'Frankfurt', 'Berlin', 'Hamburg'],
      correctAnswer: 2,
      insight: 'Berlin is roughly nine times larger in area than Paris but has a much lower population density. It has more bridges than Venice and is famous for its massive green spaces and numerous lakes.',
    },
    200: {
      question: 'German builds massive compound words. The word "Hand-schuh" literally translates to "Hand-shoe". What is it?',
      options: ['A sock', 'A ring', 'A glove', 'A bracelet'],
      correctAnswer: 2,
      insight: 'German is a highly logical language — many complex ideas are built by combining literal nouns. Putting a shoe (Schuh) on your hand (Hand) logically gives you a Handschuh!',
    },
    300: {
      question: 'Which massive world-famous festival takes place in Munich every autumn, featuring traditional clothing and large tents?',
      options: ['Tomorrowland', 'Oktoberfest', 'Carnival of Cultures', 'Winter Dom'],
      correctAnswer: 1,
      insight: 'Despite its name, Oktoberfest actually begins in mid-September to take advantage of warmer weather. It originally started in 1810 to celebrate the royal marriage of Crown Prince Ludwig of Bavaria.',
    },
    400: {
      question: "If you congratulate someone or blow out birthday candles BEFORE their actual birthday in Germany, it is believed to bring:",
      options: ['Great wealth', 'Bad luck', 'Good health', 'Many years of rain'],
      correctAnswer: 1,
      insight: 'In German culture, congratulating someone early (vorfeiern) is believed to tempt fate — an old superstition that something unexpected could happen to prevent the milestone from being reached.',
    },
    500: {
      question: 'Which famous German brothers collected and published classic folk fairy tales like Cinderella and Hansel and Gretel?',
      options: ['The Brothers Grimm', 'The Warner Brothers', 'The Wright Brothers', 'The Dassler Brothers'],
      correctAnswer: 0,
      insight: 'Jacob and Wilhelm Grimm were not just story collectors — they were elite academics who compiled the very first comprehensive German dictionary (Deutsches Wörterbuch) to preserve national language and folklore.',
    },
  },
  sports: {
    100: {
      question: 'What is undisputedly the most popular and widely followed sport in Germany?',
      options: ['Basketball', 'Tennis', 'Football (Soccer)', 'Ice Hockey'],
      correctAnswer: 2,
      insight: 'Germany boasts the highest average stadium attendance in the world, driven by affordable ticket pricing and the "50+1 rule," which ensures club fans retain majority voting rights over their clubs.',
    },
    200: {
      question: 'How many times has the German men\'s national football team won the FIFA World Cup?',
      options: ['2 times', '3 times', '4 times', '5 times'],
      correctAnswer: 2,
      insight: 'Germany won in 1954 (defeating Hungary), 1974 (defeating Netherlands), 1990 (defeating Argentina), and 2014 (defeating Argentina again in the final).',
    },
    300: {
      question: 'What is the official German nickname used globally for their national football team?',
      options: ['Die Mannschaft', 'El Tricolor', 'The Three Lions', 'Les Bleus'],
      correctAnswer: 0,
      insight: 'While fans still use Die Mannschaft (The Team) worldwide, the German Football Association (DFB) officially retired the marketing use of the name in 2022 to freshen up national branding.',
    },
    400: {
      question: 'Which iconic German football defensive legend and World Cup champion was famously nicknamed "Der Kaiser"?',
      options: ['Miroslav Klose', 'Oliver Kahn', 'Franz Beckenbauer', 'Thomas Müller'],
      correctAnswer: 2,
      insight: 'Beckenbauer earned "Der Kaiser" for his elegant style and commanding presence. He is one of only three men in history to win the World Cup both as a player (1974) and as a manager (1990).',
    },
    500: {
      question: 'In the 2014 World Cup semifinals, Germany shocked the world by defeating the host country 7-1. Who did they beat?',
      options: ['Argentina', 'Brazil', 'France', 'Spain'],
      correctAnswer: 1,
      insight: 'Played on July 8, 2014, at the Estádio Mineirão in Belo Horizonte, this match became known as the Mineiraço. Germany scored 5 goals within the first 29 minutes, the biggest victory in a World Cup semi-final ever.',
    },
  },
  brands: {
    100: {
      question: 'Which of the following contains ONLY famous German-founded automotive corporations?',
      options: ['Ferrari, Fiat, and Alfa Romeo', 'BMW, Mercedes-Benz, and Audi', 'Toyota, Honda, and Nissan', 'Ford, Chevrolet, and Tesla'],
      correctAnswer: 1,
      insight: 'Mercedes-Benz is credited with inventing the modern petrol-powered automobile in 1886. German engineering prestige is also reinforced by strict quality control standards like the mandatory TÜV vehicle inspections.',
    },
    200: {
      question: 'This international sportswear giant with a distinct three-stripe logo was founded by German cobbler Adolf Dassler. What is it?',
      options: ['Nike', 'Puma', 'Adidas', 'Reebok'],
      correctAnswer: 2,
      insight: 'The name combines founder\'s nickname "Adi" and the first three letters of "Dassler." After a bitter family feud, his brother Rudolf moved across the river to found the rival brand Puma.',
    },
    300: {
      question: 'Which common pain-relief medication was invented and originally patented by the German chemical company Bayer in 1899?',
      options: ['Ibuprofen', 'Paracetamol', 'Aspirin', 'Vitamin C'],
      correctAnswer: 2,
      insight: 'Acetylsalicylic acid was synthesized by Bayer chemist Felix Hoffmann in 1897 while searching for a way to relieve his father\'s chronic arthritis pain. It became the most widely used painkiller in medical history.',
    },
    400: {
      question: 'The world-famous chewy gummy bears were invented in Bonn, Germany in 1922. What is the name of the brand?',
      options: ['Trolli', 'Haribo', 'Skittles', 'Starburst'],
      correctAnswer: 1,
      insight: 'HARIBO is an acronym: HAns RIegel, BOnn. The dancing bears (Tanzbären) were inspired by the real trained bears that used to perform at festivals in 19th-century Europe.',
    },
    500: {
      question: 'What ubiquitous digital audio file format was researched and developed by German engineers at the Fraunhofer Institute?',
      options: ['MP3', 'WAV', 'FLAC', 'MIDI'],
      correctAnswer: 0,
      insight: 'Developed by Karlheinz Brandenburg and his team, MP3 reduced audio file size by roughly 90% without losing noticeable quality — laying the foundation for internet music sharing and digital streaming.',
    },
  },
};
