const quizData = {
  math: {
    icon: "➗",
    label: "MATH",
    questions: [
      { question: "What is 8 × 7?", answers: ["54", "56", "64", "48"], correct: 1, fact: "8 × 7 = 56. A handy one to have in your back pocket!" },
      { question: "Which number is a prime number?", answers: ["21", "27", "29", "33"], correct: 2, fact: "29 is prime: its only factors are 1 and 29." },
      { question: "What is ¾ written as a decimal?", answers: ["0.25", "0.5", "0.75", "1.25"], correct: 2, fact: "¾ = 0.75, or 75 hundredths." },
      { question: "A triangle has angles of 60° and 70°. What is the third angle?", answers: ["40°", "50°", "60°", "70°"], correct: 1, fact: "Triangle angles always add up to 180°." },
      { question: "What is the square root of 144?", answers: ["11", "12", "14", "16"], correct: 1, fact: "12 × 12 = 144, so √144 = 12." },
      { question: "What is 15% of 200?", answers: ["15", "20", "30", "45"], correct: 2, fact: "10% of 200 is 20 and 5% is 10, so 15% is 30." },
      { question: "How many sides does a hexagon have?", answers: ["5", "6", "7", "8"], correct: 1, fact: "A hexagon has six sides. 'Hexa' means six!" }
    ]
  },
  english: {
    icon: "✍️",
    label: "ENGLISH",
    questions: [
      { question: "Which word is a synonym for “enormous”?", answers: ["Tiny", "Angry", "Huge", "Quiet"], correct: 2, fact: "Enormous and huge both mean very large." },
      { question: "Which one is a noun?", answers: ["Quickly", "Happiness", "Jump", "Bright"], correct: 1, fact: "Happiness is a noun: it names a feeling or idea." },
      { question: "What is the plural of “mouse”?", answers: ["Mouses", "Mices", "Mouse", "Mice"], correct: 3, fact: "Mouse becomes mice in the plural—an irregular noun." },
      { question: "Which punctuation ends a question?", answers: ["Period .", "Comma ,", "Question mark ?", "Colon :"], correct: 2, fact: "A question mark tells us a question is being asked." },
      { question: "What is the opposite of “ancient”?", answers: ["Old", "Modern", "Historic", "Past"], correct: 1, fact: "Modern means relating to the present or recent times." },
      { question: "Which word is an adjective?", answers: ["Carefully", "Whisper", "Blue", "Under"], correct: 2, fact: "Blue is an adjective when it describes a noun, like a blue sky." },
      { question: "“They’re” is a contraction for…", answers: ["There are", "They are", "Their are", "They were"], correct: 1, fact: "They're combines 'they' and 'are'." }
    ]
  },
  history: {
    icon: "🏛️",
    label: "HISTORY",
    questions: [
      { question: "Which ancient civilization built the pyramids at Giza?", answers: ["Romans", "Mayans", "Ancient Egyptians", "Greeks"], correct: 2, fact: "The Great Pyramid of Giza was built in ancient Egypt over 4,500 years ago." },
      { question: "Who was the first person to walk on the Moon?", answers: ["Buzz Aldrin", "Neil Armstrong", "Yuri Gagarin", "John Glenn"], correct: 1, fact: "Neil Armstrong stepped onto the Moon on July 20, 1969." },
      { question: "The Renaissance began in which country?", answers: ["France", "Italy", "England", "Spain"], correct: 1, fact: "The Renaissance began in Italy around the 14th century." },
      { question: "Which document begins with “We the People”?", answers: ["Magna Carta", "Declaration of Independence", "U.S. Constitution", "Bill of Rights"], correct: 2, fact: "The opening words of the U.S. Constitution are 'We the People'." },
      { question: "The ancient Olympic Games began in…", answers: ["Rome", "Athens", "Olympia, Greece", "Sparta"], correct: 2, fact: "The ancient games were held at Olympia in Greece, beginning in 776 BCE." },
      { question: "Which famous ship sank in 1912?", answers: ["Mayflower", "Titanic", "Beagle", "Endeavour"], correct: 1, fact: "The RMS Titanic sank in the North Atlantic in April 1912." },
      { question: "Who painted the ceiling of the Sistine Chapel?", answers: ["Leonardo da Vinci", "Raphael", "Michelangelo", "Donatello"], correct: 2, fact: "Michelangelo painted the Sistine Chapel ceiling between 1508 and 1512." }
    ]
  },
  computer: {
    icon: "💻",
    label: "COMPUTER",
    questions: [
      { question: "What does “www” stand for in a website address?", answers: ["Wide World Web", "World Wide Web", "Web World Wide", "World Web Window"], correct: 1, fact: "WWW stands for World Wide Web, the system of linked web pages." },
      { question: "Which part is often called the computer’s “brain”?", answers: ["Monitor", "Keyboard", "CPU", "Mouse"], correct: 2, fact: "The CPU processes instructions and coordinates computer tasks." },
      { question: "Which of these is a web browser?", answers: ["Google Chrome", "Microsoft Word", "Photoshop", "Windows"], correct: 0, fact: "Chrome is a web browser used to visit websites." },
      { question: "What does “save” do in most apps?", answers: ["Deletes your work", "Stores your work", "Prints your work", "Shares your work"], correct: 1, fact: "Saving stores your work so you can open it later." },
      { question: "Which device moves the pointer on a desktop screen?", answers: ["Speaker", "Printer", "Mouse", "Microphone"], correct: 2, fact: "A mouse controls the on-screen pointer on most desktop computers." },
      { question: "What is a strong password more likely to include?", answers: ["Your first name", "123456", "A mix of characters", "The word password"], correct: 2, fact: "Long, unique passwords with a mix of characters are harder to guess." },
      { question: "Which one is an input device?", answers: ["Monitor", "Keyboard", "Projector", "Speaker"], correct: 1, fact: "A keyboard sends information into the computer, so it's an input device." }
    ]
  },
  arts: {
    icon: "🎨",
    label: "ARTS",
    questions: [
      { question: "What do you get when you mix blue and yellow paint?", answers: ["Purple", "Orange", "Green", "Pink"], correct: 2, fact: "Blue and yellow are primary colors that mix to make green." },
      { question: "How many strings does a standard violin have?", answers: ["4", "5", "6", "8"], correct: 0, fact: "A standard violin has four strings: G, D, A, and E." },
      { question: "Which instrument has black and white keys?", answers: ["Flute", "Piano", "Drum", "Trumpet"], correct: 1, fact: "A piano keyboard has keys that play different musical notes." },
      { question: "A person who writes music is called a…", answers: ["Conductor", "Composer", "Sculptor", "Choreographer"], correct: 1, fact: "A composer creates and writes music." },
      { question: "Which art tool is used to blend colored pencils?", answers: ["Ruler", "Blending stump", "Compass", "Palette knife"], correct: 1, fact: "A blending stump smooths and blends pencil or pastel marks." },
      { question: "In a play, who performs the characters?", answers: ["Actors", "Editors", "Authors", "Painters"], correct: 0, fact: "Actors bring characters to life on stage." },
      { question: "Which of these is a warm color?", answers: ["Blue", "Violet", "Orange", "Teal"], correct: 2, fact: "Red, orange, and yellow are generally considered warm colors." }
    ]
  },
  stem: {
    icon: "🧪",
    label: "STEM",
    questions: [
      { question: "Which planet is known as the Red Planet?", answers: ["Venus", "Mars", "Jupiter", "Mercury"], correct: 1, fact: "Iron-rich dust gives Mars its reddish color." },
      { question: "What gas do plants absorb from the air?", answers: ["Oxygen", "Helium", "Carbon dioxide", "Hydrogen"], correct: 2, fact: "Plants use carbon dioxide, water, and sunlight to make food." },
      { question: "What force keeps us on the ground?", answers: ["Magnetism", "Gravity", "Friction", "Electricity"], correct: 1, fact: "Gravity pulls objects with mass toward one another—and keeps us on Earth." },
      { question: "What is the largest organ in the human body?", answers: ["Heart", "Liver", "Skin", "Lungs"], correct: 2, fact: "Skin is the body's largest organ, protecting us from the outside world." },
      { question: "At what temperature does water freeze in Celsius?", answers: ["0°C", "10°C", "32°C", "100°C"], correct: 0, fact: "Water freezes at 0°C (which is 32°F)." },
      { question: "How many legs does an insect have?", answers: ["4", "6", "8", "10"], correct: 1, fact: "All adult insects have six legs." },
      { question: "What is the closest star to Earth?", answers: ["Sirius", "The Sun", "Polaris", "Proxima Centauri"], correct: 1, fact: "Our Sun is the closest star to Earth—about 150 million km away." }
    ]
  }
};

const countryFlags = {
  japan: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 80" role="img" aria-label="Flag of Japan"><rect width="120" height="80" fill="#fff"/><circle cx="60" cy="40" r="23" fill="#bc002d"/></svg>',
  canada: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 80" role="img" aria-label="Flag of Canada"><rect width="120" height="80" fill="#fff"/><path fill="#d80621" d="M0 0h30v80H0zM90 0h30v80H90z"/><path fill="#d80621" d="m60 13 5 13 10-5-3 12 11 2-9 8 7 8-14-2-2 17h-10l-2-17-14 2 7-8-9-8 11-2-3-12 10 5z"/></svg>',
  brazil: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 80" role="img" aria-label="Flag of Brazil"><rect width="120" height="80" fill="#009b3a"/><path fill="#ffdf00" d="M60 8 112 40 60 72 8 40z"/><circle cx="60" cy="40" r="19" fill="#002776"/><path d="M42 37c12-5 25-3 36 4" fill="none" stroke="#fff" stroke-width="2.5"/><circle cx="51" cy="34" r="1.5" fill="#fff"/><circle cx="63" cy="31" r="1.5" fill="#fff"/><circle cx="70" cy="45" r="1.5" fill="#fff"/></svg>',
  greece: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 80" role="img" aria-label="Flag of Greece"><rect width="120" height="80" fill="#0d5eaf"/><path fill="#fff" d="M0 8.89h120v8.89H0zM0 26.67h120v8.89H0zM0 44.44h120v8.89H0zM0 62.22h120v8.89H0z"/><path fill="#0d5eaf" d="M0 0h48v44.44H0z"/><path fill="#fff" d="M19.2 0h9.6v44.44h-9.6zM0 17.42h48v9.6H0z"/></svg>',
  india: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 80" role="img" aria-label="Flag of India"><path fill="#ff9933" d="M0 0h120v26.67H0z"/><path fill="#fff" d="M0 26.67h120v26.66H0z"/><path fill="#138808" d="M0 53.33h120V80H0z"/><g fill="none" stroke="#000080" stroke-width="1.5"><circle cx="60" cy="40" r="9"/><path d="M60 30v20M50 40h20M52.93 32.93l14.14 14.14M67.07 32.93 52.93 47.07M56.17 30.91l7.66 18.18M69.09 36.17l-18.18 7.66M69.09 43.83l-18.18-7.66M63.83 49.09l-7.66-18.18"/></g></svg>',
  france: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 80" role="img" aria-label="Flag of France"><path fill="#002395" d="M0 0h40v80H0z"/><path fill="#fff" d="M40 0h40v80H40z"/><path fill="#ed2939" d="M80 0h40v80H80z"/></svg>',
  unitedStates: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 80" role="img" aria-label="Flag of the United States"><rect width="120" height="80" fill="#b22234"/><path fill="#fff" d="M0 6.15h120v6.15H0zM0 18.46h120v6.15H0zM0 30.77h120v6.15H0zM0 43.08h120v6.15H0zM0 55.38h120v6.15H0zM0 67.69h120v6.15H0z"/><rect width="50" height="43.08" fill="#3c3b6e"/><g fill="#fff"><circle cx="7" cy="6" r="1.5"/><circle cx="17" cy="6" r="1.5"/><circle cx="27" cy="6" r="1.5"/><circle cx="37" cy="6" r="1.5"/><circle cx="12" cy="14" r="1.5"/><circle cx="22" cy="14" r="1.5"/><circle cx="32" cy="14" r="1.5"/><circle cx="42" cy="14" r="1.5"/><circle cx="7" cy="22" r="1.5"/><circle cx="17" cy="22" r="1.5"/><circle cx="27" cy="22" r="1.5"/><circle cx="37" cy="22" r="1.5"/><circle cx="12" cy="30" r="1.5"/><circle cx="22" cy="30" r="1.5"/><circle cx="32" cy="30" r="1.5"/><circle cx="42" cy="30" r="1.5"/></g></svg>',
  unitedKingdom: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 80" role="img" aria-label="Flag of the United Kingdom"><defs><clipPath id="uk-flag-clip"><path d="M0 0h120v80H0z"/></clipPath></defs><path fill="#012169" d="M0 0h120v80H0z"/><g clip-path="url(#uk-flag-clip)"><path stroke="#fff" stroke-width="18" d="m0 0 120 80M120 0 0 80"/><path stroke="#c8102e" stroke-width="7" d="m0 0 120 80M120 0 0 80"/></g><path fill="#fff" d="M0 29h120v22H0zM49 0h22v80H49z"/><path fill="#c8102e" d="M0 34h120v12H0zM54 0h12v80H54z"/></svg>',
  germany: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 80" role="img" aria-label="Flag of Germany"><path fill="#000" d="M0 0h120v26.67H0z"/><path fill="#dd0000" d="M0 26.67h120v26.66H0z"/><path fill="#ffce00" d="M0 53.33h120V80H0z"/></svg>',
  italy: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 80" role="img" aria-label="Flag of Italy"><path fill="#009246" d="M0 0h40v80H0z"/><path fill="#fff" d="M40 0h40v80H40z"/><path fill="#ce2b37" d="M80 0h40v80H80z"/></svg>',
  spain: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 80" role="img" aria-label="Flag of Spain"><path fill="#aa151b" d="M0 0h120v20H0zM0 60h120v20H0z"/><path fill="#f1bf00" d="M0 20h120v40H0z"/><path fill="#aa151b" d="M35 28h12v24H35z"/><path fill="#f1bf00" d="M38 31h6v18h-6z"/></svg>',
  sweden: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 80" role="img" aria-label="Flag of Sweden"><rect width="120" height="80" fill="#006aa7"/><path fill="#fecc00" d="M34 0h12v80H34zM0 34h120v12H0z"/></svg>',
  southKorea: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 80" role="img" aria-label="Flag of South Korea"><rect width="120" height="80" fill="#fff"/><path fill="#cd2e3a" d="M60 24a16 16 0 0 1 0 32 8 8 0 0 0 0-16 8 8 0 0 1 0-16z"/><path fill="#0047a0" d="M60 56a16 16 0 0 1 0-32 8 8 0 0 0 0 16 8 8 0 0 1 0 16z"/><g stroke="#000" stroke-width="3"><path d="m24 19 13 7m-13-2 13 7m-13-2 13 7M83 47l13 7m-13-2 13 7m-13-2 13 7M83 20l13 7m-13 1 13 7m-13 1 13 7M24 47l13 7m-13 1 13 7m-13 1 13 7"/></g></svg>',
  turkey: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 80" role="img" aria-label="Flag of Turkey"><rect width="120" height="80" fill="#e30a17"/><circle cx="48" cy="40" r="20" fill="#fff"/><circle cx="56" cy="35" r="16" fill="#e30a17"/><path fill="#fff" d="m76 29 3.5 8.1 8.8.8-6.7 5.8 2 8.5-7.6-4.5-7.6 4.5 2-8.5-6.7-5.8 8.8-.8z"/></svg>',
  argentina: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 80" role="img" aria-label="Flag of Argentina"><path fill="#74acdf" d="M0 0h120v26.67H0zM0 53.33h120V80H0z"/><path fill="#fff" d="M0 26.67h120v26.66H0z"/><circle cx="60" cy="40" r="9" fill="#f6b40e"/><circle cx="60" cy="40" r="5" fill="#f6b40e"/><path stroke="#f6b40e" stroke-width="2" d="M60 27v4m0 18v4M47 40h4m18 0h4m-22-9 3 3m12 12 3 3m0-18-3 3m-12 12-3 3"/></svg>'
};

const subjectGames = {
  math: {
    icon: "🔢",
    title: "Number Dash",
    subtitle: "Quick number puzzles!",
    instructions: "Solve each quick-fire number puzzle.",
    questions: [
      { prompt: "QUICK MATH", question: "What is 9 × 6?", visual: "✖️", answers: ["45", "54", "56", "63"], correct: 1, fact: "9 × 6 = 54." },
      { prompt: "QUICK MATH", question: "What is half of 86?", visual: "➗", answers: ["42", "43", "46", "48"], correct: 1, fact: "Half of 86 is 43." },
      { prompt: "QUICK MATH", question: "What is 125 + 75?", visual: "➕", answers: ["175", "190", "200", "210"], correct: 2, fact: "125 + 75 = 200." },
      { prompt: "QUICK MATH", question: "Which number is a multiple of 8?", visual: "🔢", answers: ["42", "48", "54", "62"], correct: 1, fact: "8 × 6 = 48." },
      { prompt: "QUICK MATH", question: "What is 100 − 37?", visual: "➖", answers: ["53", "63", "67", "73"], correct: 1, fact: "100 − 37 = 63." }
    ]
  },
  english: {
    icon: "🔤",
    title: "Word Scramble",
    subtitle: "Unscramble the words!",
    instructions: "Put the mixed-up letters back in the right order.",
    questions: [
      { prompt: "UNSCRAMBLE THE WORD", question: "Which word do these letters spell?", visual: "LEPPA", answers: ["PAPER", "APPLE", "PLACE", "APPLY"], correct: 1, fact: "LEPPA unscrambles to APPLE." },
      { prompt: "UNSCRAMBLE THE WORD", question: "Which word do these letters spell?", visual: "NARIB", answers: ["BRAIN", "BRING", "BRAND", "GRAIN"], correct: 0, fact: "NARIB unscrambles to BRAIN." },
      { prompt: "UNSCRAMBLE THE WORD", question: "Which word do these letters spell?", visual: "ELBTA", answers: ["BLEAT", "TABLE", "CABLE", "LABEL"], correct: 1, fact: "ELBTA unscrambles to TABLE." },
      { prompt: "UNSCRAMBLE THE WORD", question: "Which word do these letters spell?", visual: "THGIRB", answers: ["BRIGHT", "BIRTH", "RIGHT", "GIRTH"], correct: 0, fact: "THGIRB unscrambles to BRIGHT." },
      { prompt: "UNSCRAMBLE THE WORD", question: "Which word do these letters spell?", visual: "RBAE", answers: ["BEAR", "BARE", "BEER", "BARK"], correct: 0, fact: "RBAE unscrambles to BEAR." }
    ]
  },
  history: {
    icon: "🚩",
    title: "Guess the Flag",
    subtitle: "Can you name the country?",
    instructions: "Look at the flag and choose its country.",
    questions: [
      { prompt: "GUESS THE FLAG", question: "Which country does this flag represent?", visual: "japan", answers: ["China", "Japan", "South Korea", "Thailand"], correct: 1, fact: "The red circle on Japan's flag represents the Sun." },
      { prompt: "GUESS THE FLAG", question: "Which country does this flag represent?", visual: "canada", answers: ["United States", "Canada", "Australia", "United Kingdom"], correct: 1, fact: "Canada's flag features a red maple leaf." },
      { prompt: "GUESS THE FLAG", question: "Which country does this flag represent?", visual: "brazil", answers: ["Portugal", "Mexico", "Brazil", "Argentina"], correct: 2, fact: "Brazil's flag has a blue globe inside a yellow diamond." },
      { prompt: "GUESS THE FLAG", question: "Which country does this flag represent?", visual: "greece", answers: ["Greece", "Finland", "Israel", "Uruguay"], correct: 0, fact: "Greece's flag has blue and white stripes and a white cross." },
      { prompt: "GUESS THE FLAG", question: "Which country does this flag represent?", visual: "india", answers: ["India", "Ireland", "Niger", "Italy"], correct: 0, fact: "India's flag has saffron, white, and green stripes with a blue wheel." },
      { prompt: "GUESS THE FLAG", question: "Which country does this flag represent?", visual: "france", answers: ["France", "Netherlands", "Russia", "Luxembourg"], correct: 0, fact: "France's flag is blue, white, and red in vertical stripes." },
      { prompt: "GUESS THE FLAG", question: "Which country does this flag represent?", visual: "unitedStates", answers: ["Australia", "United States", "United Kingdom", "New Zealand"], correct: 1, fact: "The United States flag has 50 stars and 13 stripes." },
      { prompt: "GUESS THE FLAG", question: "Which country does this flag represent?", visual: "unitedKingdom", answers: ["France", "United Kingdom", "Australia", "United States"], correct: 1, fact: "The Union Flag combines crosses associated with England, Scotland, and Ireland." },
      { prompt: "GUESS THE FLAG", question: "Which country does this flag represent?", visual: "germany", answers: ["Germany", "Belgium", "Netherlands", "Austria"], correct: 0, fact: "Germany's flag has black, red, and gold horizontal bands." },
      { prompt: "GUESS THE FLAG", question: "Which country does this flag represent?", visual: "italy", answers: ["France", "Italy", "Ireland", "Mexico"], correct: 1, fact: "Italy's flag has green, white, and red vertical bands." },
      { prompt: "GUESS THE FLAG", question: "Which country does this flag represent?", visual: "spain", answers: ["Portugal", "Spain", "Colombia", "Germany"], correct: 1, fact: "Spain's flag has red bands above and below a wider yellow band." },
      { prompt: "GUESS THE FLAG", question: "Which country does this flag represent?", visual: "sweden", answers: ["Norway", "Sweden", "Denmark", "Finland"], correct: 1, fact: "Sweden's flag has a yellow Nordic cross on a blue field." },
      { prompt: "GUESS THE FLAG", question: "Which country does this flag represent?", visual: "southKorea", answers: ["Japan", "China", "South Korea", "Thailand"], correct: 2, fact: "South Korea's flag features a red-and-blue taegeuk and four black trigrams." },
      { prompt: "GUESS THE FLAG", question: "Which country does this flag represent?", visual: "turkey", answers: ["Tunisia", "Turkey", "Pakistan", "Malaysia"], correct: 1, fact: "Turkey's flag features a white crescent and star on a red field." },
      { prompt: "GUESS THE FLAG", question: "Which country does this flag represent?", visual: "argentina", answers: ["Uruguay", "Argentina", "Honduras", "El Salvador"], correct: 1, fact: "Argentina's light-blue and white flag features a golden Sun of May." }
    ]
  },
  computer: {
    icon: "💾",
    title: "Binary Blitz",
    subtitle: "Crack the computer code!",
    instructions: "Convert each binary number into an ordinary number.",
    questions: [
      { prompt: "BINARY BLITZ", question: "What number is 101 in binary?", visual: "101", answers: ["3", "4", "5", "6"], correct: 2, fact: "Binary 101 is 4 + 1, which equals 5." },
      { prompt: "BINARY BLITZ", question: "What number is 100 in binary?", visual: "100", answers: ["2", "3", "4", "5"], correct: 2, fact: "Binary 100 is 1 group of four, so it equals 4." },
      { prompt: "BINARY BLITZ", question: "What number is 1110 in binary?", visual: "1110", answers: ["12", "14", "15", "16"], correct: 1, fact: "Binary 1110 is 8 + 4 + 2, which equals 14." },
      { prompt: "BINARY BLITZ", question: "What number is 1101 in binary?", visual: "1101", answers: ["11", "12", "13", "14"], correct: 2, fact: "Binary 1101 is 8 + 4 + 1, which equals 13." },
      { prompt: "BINARY BLITZ", question: "What number is 10000 in binary?", visual: "10000", answers: ["8", "12", "16", "32"], correct: 2, fact: "Binary 10000 is 16." }
    ]
  },
  arts: {
    icon: "🖌️",
    title: "Art Mix-Up",
    subtitle: "A colorful creative quiz!",
    instructions: "Mix colors and brush up on the arts.",
    questions: [
      { prompt: "COLOR MIXER", question: "What color do red and blue make?", visual: "🎨", answers: ["Green", "Orange", "Purple", "Yellow"], correct: 2, fact: "Red and blue mix together to make purple." },
      { prompt: "MUSIC CORNER", question: "Which instrument has black and white keys?", visual: "🎹", answers: ["Flute", "Piano", "Drum", "Trumpet"], correct: 1, fact: "A piano uses its keyboard to play musical notes." },
      { prompt: "COLOR MIXER", question: "What color do blue and yellow make?", visual: "🖍️", answers: ["Green", "Purple", "Red", "Orange"], correct: 0, fact: "Blue and yellow mix together to make green." },
      { prompt: "ART TOOLBOX", question: "Which tool is commonly used to paint a picture?", visual: "🖼️", answers: ["Paintbrush", "Screwdriver", "Whisk", "Compass"], correct: 0, fact: "A paintbrush helps artists apply paint to a surface." },
      { prompt: "MUSIC CORNER", question: "How many strings does a standard violin have?", visual: "🎻", answers: ["3", "4", "5", "6"], correct: 1, fact: "A standard violin has four strings." }
    ]
  },
  stem: {
    icon: "🔬",
    title: "Science Lab",
    subtitle: "Run a quick science test!",
    instructions: "Use your science smarts to solve each lab question.",
    questions: [
      { prompt: "SCIENCE LAB", question: "What is H₂O better known as?", visual: "💧", answers: ["Oxygen", "Salt", "Water", "Hydrogen"], correct: 2, fact: "H₂O is the chemical formula for water." },
      { prompt: "SCIENCE LAB", question: "Which planet is closest to the Sun?", visual: "☀️", answers: ["Venus", "Mercury", "Earth", "Mars"], correct: 1, fact: "Mercury is the closest planet to the Sun." },
      { prompt: "SCIENCE LAB", question: "Which tool measures temperature?", visual: "🌡️", answers: ["Ruler", "Thermometer", "Compass", "Scale"], correct: 1, fact: "A thermometer measures how hot or cold something is." },
      { prompt: "SCIENCE LAB", question: "Which part of a plant absorbs water from soil?", visual: "🌱", answers: ["Leaves", "Flower", "Roots", "Stem"], correct: 2, fact: "Roots take in water and nutrients from the soil." },
      { prompt: "SCIENCE LAB", question: "Which state of matter keeps its own shape?", visual: "🧊", answers: ["Gas", "Liquid", "Solid", "Vapor"], correct: 2, fact: "A solid keeps its shape unless a force changes it." }
    ]
  }
};

const subjectTabs = [...document.querySelectorAll(".subject-tab")];
const gameOptions = [...document.querySelectorAll(".game-option")];
const quizContent = document.querySelector("#quiz-content");
const quizSubjectPill = document.querySelector("#quiz-subject-pill");
const questionCount = document.querySelector("#question-count");
const progressFill = document.querySelector("#progress-fill");
const totalCorrectElement = document.querySelector("#total-correct");
const letters = ["A", "B", "C", "D"];
const battleCharacters = {
  math: [
    { id: "stick", name: "Stick Figure", icon: "🧍", color: "mint" },
    { id: "mouse", name: "Mouse", icon: "🐭", color: "peach" },
    { id: "horse", name: "Horse", icon: "🐴", color: "blue" },
    { id: "rabbit", name: "Rabbit", icon: "🐰", color: "pink" }
  ],
  english: [
    { id: "owl", name: "Book Owl", icon: "🦉", color: "mint" },
    { id: "fox", name: "Clever Fox", icon: "🦊", color: "peach" },
    { id: "cat", name: "Story Cat", icon: "🐱", color: "blue" },
    { id: "frog", name: "Poetry Frog", icon: "🐸", color: "pink" }
  ],
  history: [
    { id: "lion", name: "Lion", icon: "🦁", color: "mint" },
    { id: "elephant", name: "Elephant", icon: "🐘", color: "peach" },
    { id: "turtle", name: "Turtle", icon: "🐢", color: "blue" },
    { id: "dinosaur", name: "Dinosaur", icon: "🦖", color: "pink" }
  ],
  computer: [
    { id: "panda", name: "Panda", icon: "🐼", color: "mint" },
    { id: "raccoon", name: "Raccoon", icon: "🦝", color: "peach" },
    { id: "penguin", name: "Penguin", icon: "🐧", color: "blue" },
    { id: "shark", name: "Shark", icon: "🦈", color: "pink" }
  ],
  arts: [
    { id: "peacock", name: "Peacock", icon: "🦚", color: "mint" },
    { id: "octopus", name: "Octopus", icon: "🐙", color: "peach" },
    { id: "flamingo", name: "Flamingo", icon: "🦩", color: "blue" },
    { id: "butterfly", name: "Butterfly", icon: "🦋", color: "pink" }
  ],
  stem: [
    { id: "bee", name: "Bee", icon: "🐝", color: "mint" },
    { id: "chameleon", name: "Chameleon", icon: "🦎", color: "peach" },
    { id: "dolphin", name: "Dolphin", icon: "🐬", color: "blue" },
    { id: "seal", name: "Seal", icon: "🦭", color: "pink" }
  ]
};

let subject = "math";
let mode = "classic";
let questionOrder = [];
let currentIndex = 0;
let score = 0;
let totalCorrect = 0;
let answered = false;
let flipped = false;
let secondsLeft = 60;
let timerId = null;
let answerTransitionId = null;
let battleCharacter = null;
let battleStarted = false;
let monsterHealth = 100;
let heroHearts = 3;
let battleCoins = 0;
let battleSecondsLeft = 12;
let battleQuestionStartedAt = 0;
let battleTimerId = null;
let battleTransitionId = null;

function shuffle(items) {
  const shuffled = [...items];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

function clearTimer() {
  if (timerId !== null) {
    window.clearInterval(timerId);
    timerId = null;
  }
  if (answerTransitionId !== null) {
    window.clearTimeout(answerTransitionId);
    answerTransitionId = null;
  }
  if (battleTimerId !== null) {
    window.clearInterval(battleTimerId);
    battleTimerId = null;
  }
  if (battleTransitionId !== null) {
    window.clearTimeout(battleTransitionId);
    battleTransitionId = null;
  }
}

function updateHeader() {
  const data = quizData[subject];
  quizSubjectPill.textContent = `${data.icon} ${data.label}`;
  questionCount.textContent = "READY WHEN YOU ARE";
  progressFill.style.width = "0%";
}

function updateChallengeOption() {
  const option = document.querySelector('[data-mode="challenge"]');
  const game = subjectGames[subject];
  option.querySelector(".game-icon").textContent = game.icon;
  option.querySelector(".game-option-copy strong").textContent = game.title;
  option.querySelector(".game-option-copy small").textContent = game.subtitle;
}

function showWelcome() {
  clearTimer();
  updateHeader();
  updateChallengeOption();
  if (mode === "battle") {
    if (battleStarted) {
      battleStarted = false;
      battleCharacter = null;
    }
    showCharacterPicker();
    return;
  }
  if (mode === "challenge") {
    const game = subjectGames[subject];
    quizContent.innerHTML = `
      <div class="welcome-emoji">${game.icon}</div>
      <h3>${game.title}</h3>
      <p class="subcopy">${game.instructions}</p>
      <button class="primary-button" id="start-button">Start challenge <span aria-hidden="true">→</span></button>
    `;
    document.querySelector("#start-button").addEventListener("click", startGame);
    return;
  }
  const introductions = {
    classic: ["🎯", "Ready for a quick brain boost?", "Five questions, one subject, and absolutely no pressure."],
    sprint: ["⏱️", "Can you beat the clock?", "Answer as many as you can before your 60 seconds are up."],
    flashcards: ["🃏", "Flip your way to a fresh fact.", "Take a peek at each card, then see what stuck."]
  };
  const [emoji, title, copy] = introductions[mode];
  quizContent.innerHTML = `
    <div class="welcome-emoji">${emoji}</div>
    <h3>${title}</h3>
    <p class="subcopy">${copy}</p>
    <button class="primary-button" id="start-button">${mode === "flashcards" ? "Start flipping" : "Let’s play"} <span aria-hidden="true">→</span></button>
  `;
  document.querySelector("#start-button").addEventListener("click", startGame);
}

function showCharacterPicker() {
  updateHeader();
  const characters = battleCharacters[subject];
  const pickerCopy = {
    english: ["Choose your word-warrior!", "Pick an animal friend to tackle English questions and take on the monster."],
    history: ["Choose your history hero!", "Pick an animal friend to travel through history and take on the monster."],
    computer: ["Choose your tech buddy!", "Pick an animal friend to crack questions and take on the monster."],
    arts: ["Choose your creative critter!", "Pick an animal friend to tackle art questions and take on the monster."],
    stem: ["Choose your science sidekick!", "Pick an animal friend to solve science questions and take on the monster."]
  };
  const [title, description] = pickerCopy[subject] || ["Choose your brave hero!", "Pick a character to take into the monster battle."];
  quizContent.innerHTML = `
    <div class="welcome-emoji">🛡️</div>
    <h3>${title}</h3>
    <p class="subcopy">${description}</p>
    <div class="character-grid">
      ${characters.map(character => `
        <button class="character-option ${battleCharacter === character.id ? "selected" : ""}" data-character="${character.id}" aria-pressed="${battleCharacter === character.id}">
          <span class="character-avatar ${character.color}">${character.icon}</span>
          <strong>${character.name}</strong>
        </button>
      `).join("")}
    </div>
    <button class="primary-button battle-start-button" id="start-battle" ${battleCharacter ? "" : "disabled"}>Enter the arena <span aria-hidden="true">⚔️</span></button>
  `;
  quizContent.querySelectorAll(".character-option").forEach(button => {
    button.addEventListener("click", () => {
      battleCharacter = button.dataset.character;
      showCharacterPicker();
    });
  });
  document.querySelector("#start-battle").addEventListener("click", startBattle);
}

function startGame() {
  clearTimer();
  if (mode === "battle") {
    startBattle();
    return;
  }
  questionOrder = shuffle(mode === "challenge" ? subjectGames[subject].questions : quizData[subject].questions);
  currentIndex = 0;
  score = 0;
  secondsLeft = 60;
  answered = false;
  flipped = false;
  if (mode === "sprint") startSprintTimer();
  renderQuestion();
}

function startSprintTimer() {
  timerId = window.setInterval(() => {
    secondsLeft -= 1;
    const timerLabel = document.querySelector("#timer-label");
    const timerFill = document.querySelector("#timer-fill");
    const timerWrap = document.querySelector("#timer-wrap");
    if (timerLabel) timerLabel.textContent = `${secondsLeft}s`;
    if (timerFill) timerFill.style.width = `${Math.max(0, secondsLeft / 60 * 100)}%`;
    if (timerWrap) timerWrap.classList.toggle("urgent", secondsLeft <= 10);
    if (secondsLeft <= 0) finishGame();
  }, 1000);
}

function renderQuestion() {
  if (mode === "battle") {
    renderBattleQuestion();
    return;
  }
  if (mode === "classic" && currentIndex >= 5) {
    finishGame();
    return;
  }
  if (mode === "flashcards" && currentIndex >= questionOrder.length) {
    finishGame();
    return;
  }
  if (mode === "challenge" && currentIndex >= questionOrder.length) {
    finishGame();
    return;
  }
  if (mode === "sprint" && currentIndex >= questionOrder.length) {
    questionOrder = shuffle(quizData[subject].questions);
    currentIndex = 0;
  }

  answered = false;
  flipped = false;
  const item = questionOrder[currentIndex];
  const displayedNumber = mode === "classic" ? `${currentIndex + 1} OF 5` :
    mode === "flashcards" || mode === "challenge" ? `${currentIndex + 1} OF ${questionOrder.length}` : `QUESTION ${score + 1}`;
  questionCount.textContent = displayedNumber;
  const progress = mode === "classic" ? currentIndex / 5 * 100 :
    mode === "flashcards" || mode === "challenge" ? currentIndex / questionOrder.length * 100 : Math.min(score / 10 * 100, 100);
  progressFill.style.width = `${progress}%`;

  if (mode === "flashcards") {
    quizContent.innerHTML = `
      <div class="question-label">CARD ${currentIndex + 1}</div>
      <button class="flashcard" id="flashcard" aria-label="Flashcard. Tap to reveal the answer.">
        <span class="flashcard-label">QUESTION</span>
        <strong>${item.question}</strong>
        <span class="flashcard-hint">Tap to reveal the answer ✨</span>
      </button>
      <div class="flashcard-controls">
        <button class="secondary-button" id="skip-card">Skip</button>
        <button class="primary-button" id="next-card" disabled>Next card →</button>
      </div>
    `;
    document.querySelector("#flashcard").addEventListener("click", () => revealCard(item));
    document.querySelector("#skip-card").addEventListener("click", nextQuestion);
    document.querySelector("#next-card").addEventListener("click", nextQuestion);
    return;
  }

  const timer = mode === "sprint" ? `
    <div class="timer-wrap" id="timer-wrap"><span>⏱</span><span id="timer-label">${secondsLeft}s</span>
      <div class="timer-track"><span id="timer-fill" style="width:${secondsLeft / 60 * 100}%"></span></div>
    </div>` : "";
  const challengeVisual = subject === "history" ? countryFlags[item.visual] : item.visual;
  const challengeStage = mode === "challenge" ? `
    <div class="challenge-stage ${subject}" aria-label="${subjectGames[subject].title}">
      <span class="challenge-visual">${challengeVisual}</span>
    </div>
    <div class="question-label">${item.prompt}</div>
  ` : "";
  quizContent.innerHTML = `
    ${timer}
    ${challengeStage}
    ${mode === "challenge" ? "" : `<div class="question-label">${mode === "classic" ? `QUESTION ${currentIndex + 1}` : "YOUR QUESTION"}</div>`}
    <h3 class="question-text">${item.question}</h3>
    <div class="answer-grid">
      ${item.answers.map((answer, index) => `
        <button class="answer-button" data-answer="${index}">
          <span class="answer-key">${letters[index]}</span><span>${answer}</span>
        </button>
      `).join("")}
    </div>
    <p class="feedback" id="feedback" aria-live="polite"></p>
    <div class="question-actions">
      ${mode === "classic" ? '<button class="primary-button" id="next-question" hidden>Next question →</button>' : ""}
    </div>
  `;
  quizContent.querySelectorAll(".answer-button").forEach(button => {
    button.addEventListener("click", () => chooseAnswer(Number(button.dataset.answer), item));
  });
  if (mode === "classic") {
    document.querySelector("#next-question").addEventListener("click", nextQuestion);
  }
}

function chooseAnswer(choice, item) {
  if (mode === "battle") {
    resolveBattleAnswer(choice, item);
    return;
  }
  if (answered) return;
  answered = true;
  const correct = choice === item.correct;
  const buttons = [...quizContent.querySelectorAll(".answer-button")];
  buttons.forEach((button, index) => {
    button.disabled = true;
    if (index === item.correct) button.classList.add("correct");
    else if (index === choice) button.classList.add("incorrect");
  });
  const feedback = document.querySelector("#feedback");
  if (correct) {
    score += 1;
    totalCorrect += 1;
    totalCorrectElement.textContent = totalCorrect;
    feedback.textContent = `That’s right! ${item.fact}`;
    feedback.classList.add("good");
  } else {
    feedback.textContent = `Not quite! ${item.fact}`;
    feedback.classList.add("bad");
  }
  if (mode === "classic") {
    const nextButton = document.querySelector("#next-question");
    nextButton.hidden = false;
    nextButton.textContent = currentIndex === 4 ? "See my score →" : "Next question →";
  } else {
    answerTransitionId = window.setTimeout(() => {
      answerTransitionId = null;
      if ((mode === "sprint" || mode === "challenge") && secondsLeft > 0) nextQuestion();
    }, 850);
  }
}

function revealCard(item) {
  if (flipped) return;
  flipped = true;
  const card = document.querySelector("#flashcard");
  card.classList.add("flipped");
  card.innerHTML = `
    <span class="flashcard-label">THE ANSWER</span>
    <strong>${item.answers[item.correct]}</strong>
    <span class="flashcard-hint">${item.fact}</span>
  `;
  document.querySelector("#next-card").disabled = false;
}

function nextQuestion() {
  currentIndex += 1;
  renderQuestion();
}

function finishGame() {
  clearTimer();
  progressFill.style.width = "100%";
  questionCount.textContent = "NICE WORK!";
  const total = mode === "classic" ? 5 :
    mode === "flashcards" || mode === "challenge" ? questionOrder.length : "?";
  const message = mode === "challenge"
    ? score === total
      ? `A perfect ${subjectGames[subject].title.toLowerCase()} round! Amazing work.`
      : `You got ${score} out of ${total}. Play again and see what else you can learn!`
    : mode === "sprint"
    ? `You got ${score} ${score === 1 ? "answer" : "answers"} right. Fancy another round?`
    : mode === "flashcards"
      ? "Every card is a little fact you can take with you."
      : score === 5
        ? "A perfect round! Your brain is on fire."
        : score >= 3
          ? "Look at you go! You’re learning as you play."
          : "Every great learner starts with a curious question.";
  quizContent.innerHTML = `
    <div class="welcome-emoji">${mode === "challenge" ? subjectGames[subject].icon : mode === "sprint" ? "⚡" : mode === "flashcards" ? "🌟" : score === 5 ? "🏆" : "🎉"}</div>
    <h3>${mode === "challenge" ? `${subjectGames[subject].title} complete!` : mode === "flashcards" ? "Deck complete!" : mode === "sprint" ? "Time’s up!" : "Round complete!"}</h3>
    ${mode === "flashcards" ? "" : `<div class="end-score">${score}<small> / ${total} correct</small></div>`}
    <p class="subcopy">${message}</p>
    <button class="primary-button" id="play-again">Play again <span aria-hidden="true">↻</span></button>
  `;
  document.querySelector("#play-again").addEventListener("click", startGame);
}

function startBattle() {
  if (!battleCharacter) return;
  clearTimer();
  battleStarted = true;
  questionOrder = shuffle(quizData[subject].questions);
  currentIndex = 0;
  score = 0;
  monsterHealth = 100;
  heroHearts = 3;
  battleCoins = 0;
  renderBattleQuestion();
}

function renderBattleQuestion() {
  if (currentIndex >= questionOrder.length) {
    questionOrder = shuffle(quizData[subject].questions);
    currentIndex = 0;
  }
  answered = false;
  const item = questionOrder[currentIndex];
  battleSecondsLeft = 12;
  battleQuestionStartedAt = performance.now();
  questionCount.textContent = `BATTLE · QUESTION ${score + 1}`;
  progressFill.style.width = `${100 - monsterHealth}%`;
  const hero = battleCharacters[subject].find(character => character.id === battleCharacter);
  quizContent.innerHTML = `
    <div class="battle-stats">
      <span class="battle-lives" aria-label="${heroHearts} lives">${"❤️".repeat(heroHearts)}${"🖤".repeat(3 - heroHearts)}</span>
      <span class="battle-coins">🪙 <strong id="battle-coins">${battleCoins}</strong> coins</span>
    </div>
    <div class="battle-arena">
      <div class="battle-fighter ${hero.color}">
        <span class="fighter-avatar">${hero.icon}</span><strong>${hero.name}</strong>
      </div>
      <div class="arena-center"><span class="versus">VS</span><span class="arena-spark">✦</span></div>
      <div class="monster-wrap">
        <div class="monster-health-label"><span>MONSTER</span><strong id="monster-health-label">${monsterHealth} HP</strong></div>
        <div class="monster-health-track"><span id="monster-health-bar" style="width:${monsterHealth}%"></span></div>
        <span class="monster-art" id="monster-art" aria-label="Monster">👾</span>
      </div>
    </div>
    <div class="battle-timer-wrap" id="battle-timer-wrap">
      <span>⏱️ Answer fast for a bigger hit!</span>
      <strong id="battle-timer">${battleSecondsLeft}s</strong>
      <div class="battle-timer-track"><span id="battle-timer-bar"></span></div>
    </div>
    <div class="question-label">${quizData[subject].label} CHALLENGE ${score + 1}</div>
    <h3 class="question-text">${item.question}</h3>
    <div class="answer-grid">
      ${item.answers.map((answer, index) => `
        <button class="answer-button" data-answer="${index}">
          <span class="answer-key">${letters[index]}</span><span>${answer}</span>
        </button>
      `).join("")}
    </div>
    <p class="feedback" id="feedback" aria-live="polite"></p>
  `;
  quizContent.querySelectorAll(".answer-button").forEach(button => {
    button.addEventListener("click", () => chooseAnswer(Number(button.dataset.answer), item));
  });
  battleTimerId = window.setInterval(() => {
    battleSecondsLeft = Math.max(0, battleSecondsLeft - 0.1);
    const timerLabel = document.querySelector("#battle-timer");
    const timerBar = document.querySelector("#battle-timer-bar");
    const timerWrap = document.querySelector("#battle-timer-wrap");
    if (timerLabel) timerLabel.textContent = `${battleSecondsLeft.toFixed(1)}s`;
    if (timerBar) timerBar.style.width = `${battleSecondsLeft / 12 * 100}%`;
    if (timerWrap) timerWrap.classList.toggle("urgent", battleSecondsLeft <= 4);
    if (battleSecondsLeft <= 0) resolveBattleAnswer(-1, item);
  }, 100);
}

function resolveBattleAnswer(choice, item) {
  if (answered) return;
  answered = true;
  clearTimer();
  const correct = choice === item.correct;
  const buttons = [...quizContent.querySelectorAll(".answer-button")];
  buttons.forEach((button, index) => {
    button.disabled = true;
    if (index === item.correct) button.classList.add("correct");
    else if (index === choice) button.classList.add("incorrect");
  });

  const feedback = document.querySelector("#feedback");
  const monster = document.querySelector("#monster-art");
  if (correct) {
    const elapsed = Math.min(12, (performance.now() - battleQuestionStartedAt) / 1000);
    const speedBonus = Math.max(0, 1 - elapsed / 12);
    const damage = Math.round(10 + speedBonus * 20);
    const coins = Math.round(2 + speedBonus * 8);
    monsterHealth = Math.max(0, monsterHealth - damage);
    battleCoins += coins;
    score += 1;
    totalCorrect += 1;
    totalCorrectElement.textContent = totalCorrect;
    document.querySelector("#battle-coins").textContent = battleCoins;
    document.querySelector("#monster-health-label").textContent = `${monsterHealth} HP`;
    document.querySelector("#monster-health-bar").style.width = `${monsterHealth}%`;
    monster.classList.add("hit");
    feedback.textContent = `Direct hit! −${damage} HP · +${coins} coins ${speedBonus > 0.65 ? "⚡ Lightning fast!" : ""}`;
    feedback.classList.add("good");
    progressFill.style.width = `${100 - monsterHealth}%`;
    battleTransitionId = window.setTimeout(() => {
      if (monsterHealth <= 0) finishBattle(true);
      else {
        currentIndex += 1;
        renderBattleQuestion();
      }
    }, 850);
    return;
  }

  heroHearts -= 1;
  document.querySelector(".battle-lives").textContent = `${"❤️".repeat(heroHearts)}${"🖤".repeat(3 - heroHearts)}`;
  document.querySelector(".battle-fighter").classList.add("hurt");
  feedback.textContent = choice === -1
    ? "Time’s up! The monster got a hit in. Keep going!"
    : `Not quite! ${item.fact} The monster got a hit in!`;
  feedback.classList.add("bad");
  battleTransitionId = window.setTimeout(() => {
    if (heroHearts <= 0) finishBattle(false);
    else {
      currentIndex += 1;
      renderBattleQuestion();
    }
  }, 1050);
}

function finishBattle(won) {
  clearTimer();
  battleStarted = false;
  questionCount.textContent = won ? "MONSTER DEFEATED!" : "BATTLE OVER";
  progressFill.style.width = won ? "100%" : `${100 - monsterHealth}%`;
  quizContent.innerHTML = `
    <div class="welcome-emoji">${won ? "🏆" : "💪"}</div>
    <h3>${won ? "You saved the day!" : "So close, brave hero!"}</h3>
    <div class="battle-result-stats">
      <span>👾 <strong>${won ? "Monster defeated" : `${monsterHealth} monster HP left`}</strong></span>
      <span>🪙 <strong>${battleCoins} coins earned</strong></span>
      <span>⚡ <strong>${score} correct answers</strong></span>
    </div>
    <p class="subcopy">${won ? "Quick thinking and quick answers make a legendary team." : "Choose your hero and give that monster another go!"}</p>
    <button class="primary-button" id="battle-again">Battle again <span aria-hidden="true">↻</span></button>
  `;
  document.querySelector("#battle-again").addEventListener("click", () => {
    battleCharacter = null;
    showCharacterPicker();
  });
}

subjectTabs.forEach(tab => {
  tab.addEventListener("click", () => {
    subject = tab.dataset.subject;
    battleCharacter = null;
    battleStarted = false;
    if (mode === "battle" && !battleCharacters[subject]) {
      mode = "classic";
      gameOptions.forEach(item => item.classList.toggle("active", item.dataset.mode === mode));
    }
    subjectTabs.forEach(item => {
      const active = item === tab;
      item.classList.toggle("active", active);
      item.setAttribute("aria-selected", String(active));
    });
    showWelcome();
  });
});

gameOptions.forEach(option => {
  option.addEventListener("click", () => {
    mode = option.dataset.mode;
    if (mode === "battle" && !battleCharacters[subject]) {
      subject = "math";
      subjectTabs.forEach(tab => {
        const active = tab.dataset.subject === subject;
        tab.classList.toggle("active", active);
        tab.setAttribute("aria-selected", String(active));
      });
    }
    gameOptions.forEach(item => item.classList.toggle("active", item === option));
    battleCharacter = null;
    battleStarted = false;
    showWelcome();
  });
});

showWelcome();
