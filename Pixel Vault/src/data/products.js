export const products = [
  {
    id: 'mario-kart-64', name: 'Mario Kart 64', platform: 'Nintendo 64', type: 'Games',
    price: 54.99, image: '/images/mk64.jpg', condition: 'Good', stock: 5,
    year: 1996, genre: 'Racing', art: 'racing', colors: ['#ed5a9b', '#652f9e'], featured: true,
    description: 'Race against your friends in this classic Nintendo 64 game!',
  },
  {
    id: 'crash-bandicoot', name: 'Crash Bandicoot', platform: 'PlayStation', type: 'Games',
    price: 39.99, condition: 'Very good', stock: 8,
    year: 1996, genre: 'Platformer', image: '/images/cb.jpg', art: 'platform', colors: ['#2952cb', '#21124e'], featured: true,
    description: 'Spin, jump, and dodge obstacles across the Wumpa Islands in the original PlayStation platforming adventure.',
  },
  {
    id: 'zelda-wind-waker', name: 'The Legend of Zelda: The Wind Waker', platform: 'GameCube', type: 'Games',
    price: 49.99, condition: 'Complete in box', stock: 4,
    year: 2003, genre: 'Action adventure', image: '/images/zww.jpg', art: 'fantasy', colors: ['#8a6ee8', '#42328e'], featured: true,
    description: 'Explore the Great Sea as Link, sail between islands, solve puzzles, and uncover the secrets of Hyrule in the original GameCube adventure.',
  },
  {
    id: 'pokemon-yellow', name: 'Pokémon Yellow', platform: 'Game Boy', type: 'Games',
    price: 44.99, condition: 'Good', stock: 12,
    year: 1999, genre: 'Role-playing', image: '/images/py.jpg', art: 'monster', colors: ['#e3c869', '#91bd66'], featured: true,
    description: 'Travel through Kanto with Pikachu, catch Pokémon, and challenge Gym Leaders in this Game Boy classic.',
  },
  {
    id: 'kingdom-hearts', name: 'Kingdom Hearts', platform: 'PlayStation 2', type: 'Games',
    price: 29.99, condition: 'Very good', stock: 7,
    year: 2002, genre: 'Action RPG', image: '/images/kh.jpg', art: 'fantasy', colors: ['#4ad4dc', '#3b6caf'],
    description: 'Join Sora, Donald, and Goofy on an action RPG journey through Disney worlds to fight the Heartless.',
  },
  {
    id: 'resident-evil-2', name: 'Resident Evil 2', platform: 'PlayStation', type: 'Games',
    price: 24.99, condition: 'Very good', stock: 3,
    year: 1998, genre: 'Survival horror', image: '/images/re2.jpg', art: 'horror', colors: ['#6d4ea6', '#20142c'],
    description: 'Fight to survive the Raccoon City outbreak as Leon S. Kennedy or Claire Redfield in the original PlayStation survival horror classic.',
  },
  {
    id: "super-mario-world", name: "Super Mario World", platform: "SNES", type: "Games",
    price: 39.99, condition: "Good", stock: 9,
    year: 1991, genre: "Platformer", image: "/images/smw.jpg", art: "platform", colors: ["#e9a449", "#cb546f"],
    description: "Help Mario and Yoshi explore Dinosaur Land, discover secret exits, and rescue Princess Toadstool in this SNES classic.",
  },
  {
    id: "street-fighter-ii-special-champion-edition", name: "Street Fighter II: Special Champion Edition", platform: "Sega Genesis", type: "Games",
    price: 34.99, condition: "Very good", stock: 5,
    year: 1993, genre: "Fighting", image: "/images/sf2.jpg", art: "fighter", colors: ["#e56b4b", "#902c5d"],
    description: "Choose your fighter, master special moves, and battle rivals in the Sega Genesis version of the legendary arcade fighting game.",
  },
  {
    id: "kirbys-dream-land", name: "Kirby's Dream Land", platform: "Game Boy", type: "Games",
    price: 21.99, condition: "Good", stock: 11,
    year: 1992, genre: "Platformer", image: "/images/kdl.jpg", art: "puzzle", colors: ["#86b964", "#42693a"],
    description: "Float, inhale enemies, and journey through Dream Land as Kirby in his original Game Boy adventure.",
  },
  {
    id: "spider-man-dreamcast", name: "Spider-Man (Dreamcast)", platform: "Dreamcast", type: "Games",
    price: 52, condition: "Complete in box", stock: 4,
    year: 2001, genre: "Action adventure", image: "/images/s-m.jpg", art: "robot", colors: ["#72c8df", "#3666ac"],
    description: "Swing across New York City, fight familiar villains, and uncover a conspiracy in the Dreamcast edition of Spider-Man.",
  },
  {
    id: "tony-hawks-underground", name: "Tony Hawk's Underground", platform: "PlayStation 2", type: "Games",
    price: 27.99, condition: "Very good", stock: 7,
    year: 2003, genre: "Skateboarding",image: "/images/thu.jpg", art: "skate", colors: ["#e7c94f", "#e47356"],
    description: "Create a custom skater, explore city levels, complete challenges, and work your way up from amateur to skateboarding star.",
  },
  {
    id: "duck-hunt", name: "Duck Hunt", platform: "NES", type: "Games",
    price: 32.99, condition: "Good", stock: 8,
    year: 1985, genre: "Light gun shooter", image: "/images/dh.jpg", art: "space", colors: ["#7363b3", "#2b2557"],
    description: "Aim for flying ducks in Nintendo’s classic NES light-gun game. An original NES Zapper and compatible display setup are required to play traditionally.",
  },
  {
    id: "donkey-kong-64", name: "Donkey Kong 64", platform: "Nintendo 64", type: "Games",
    price: 59.99, condition: "Complete in box", stock: 2,
    year: 1999, genre: "3D platformer", image: "/images/dk64.jpg", art: "fantasy", colors: ["#fc9372", "#8c3b85"],
    description: "Explore DK Isle, collect golden bananas, and switch between five playable Kongs in this Nintendo 64 adventure.",
  },
  {
    id: "a-bugs-life", name: "A Bug's Life", platform: "PlayStation", type: "Games",
    price: 44, condition: "Very good", stock: 6,
    year: 1998, genre: "Platformer", image: "/images/abl.jpg", art: "fighter", colors: ["#68d1bc", "#365c94"],
    description: "Play as Flik and venture through colorful bug-sized environments in the PlayStation adaptation of the Pixar film.",
  },
  {
    id: "final-fantasy-iii", name: "Final Fantasy III", platform: "SNES", type: "Games",
    price: 36.99, condition: "Very good", stock: 10,
    year: 1994, genre: "Role-playing", image: "/images/ff3.jpg", art: "puzzle", colors: ["#f06bb5", "#6846b8"],
    description: "Join Terra, Locke, and a memorable cast in the SNES role-playing adventure released in North America as Final Fantasy III (also known as Final Fantasy VI).",
  },
  {
    id: "luigis-mansion", name: "Luigi's Mansion", platform: "GameCube", type: "Games",
    price: 57.99, condition: "Complete in box", stock: 0,
    year: 2001, genre: "Action adventure", image: "/images/lm.jpg", art: "horror", colors: ["#86b4d2", "#293c6d"],
    description: "Explore a haunted mansion as Luigi, capture ghosts with the Poltergust 3000, and search for Mario in this GameCube launch title.",
  },
  {
    id: 'playstation-1-bundle', name: 'Playstation 1 Console Bundle', platform: 'PlayStation', type: 'Consoles',
    price: 149.99, condition: 'Refurbished', stock: 3,
    year: 1995, genre: 'Console', image: '/images/ps1.jpg', art: 'console', colors: ['#5e82bb', '#27325a'],
    description: 'A tested retro console bundle with a compatible controller, power cable, and AV cable. Ready for game night.',
  },
  {
    id: "nintendo-64-bundle", name: "Nintendo 64 Console Bundle", platform: "Nintendo 64", type: "Consoles",
    price: 149.99, condition: "Refurbished", stock: 3,
    year: 1996, genre: "Home console", image: "/images/n64.jpg", art: "console", colors: ["#5e82bb", "#27325a"],
    description: "The classic Nintendo 64 home console with its distinctive three-pronged controller, ready for a generation of 3D adventures.",
  },
  {
    id: 'game-boy', name: 'Game Boy', platform: 'Game Boy', type: 'Consoles',
    price: 89.99, condition: 'Very good', stock: 4,
    year: 1989, genre: 'Handheld console', image: '/images/gb.jpg', art: 'handheld', colors: ['#a9c59a', '#6c9985'],
    description: 'Take your favorite portable adventures anywhere with this iconic gray handheld-style gaming system.',
  },
  {
    id: 'sega-genesis-bundle', name: 'Sega Genesis Console Bundle', platform: 'Sega Genesis', type: 'Consoles',
    price: 124.99, condition: 'Refurbished', stock: 3,
    year: 1989, genre: 'Console', image: '/images/sg.jpg', art: 'console', colors: ['#a7a7bc', '#414260'],
    description: 'A sleek 16-bit-era system kit featuring the console, one controller, and essential cables.',
  },
  {
    id: 'ps1-memory-card', name: 'Playstation 1 Memory Card', platform: 'PlayStation', type: 'Accessories',
    price: 14.99, condition: 'Very good', stock: 15,
    year: 1995, genre: 'Memory card', image: '/images/memory.jpg', art: 'memory', colors: ['#a6a7ea', '#6766bb'],
    description: 'Save your progress in compatible original PlayStation games using this classic memory card.',
  },
  {
    id: 'gamecube-controller', name: 'GameCube Controller', platform: 'GameCube', type: 'Accessories',
    price: 39.99, condition: 'Very good', stock: 6,
    year: 2001, genre: 'Controller', image: '/images/controller.jpg', art: 'controller', colors: ['#da9bf2', '#7455a5'],
    description: 'A classic purple GameCube controller with colorful buttons, analog stick, C-stick, and a comfortable grip.',
  },
  {
    id: 'av-cable', name: 'Nintendo Composite AV Cable', platform: 'Multi-platform', type: 'Accessories',
    price: 12.99, condition: 'New', stock: 20,
    year: 2001, genre: 'Accessory', image: '/images/cable.jpg', art: 'cable', colors: ['#e5bd86', '#b77368'],
    description: 'A composite video cable with yellow, white, and red RCA plugs for compatible Nintendo Multi Out consoles.',
  },
  {
    id: 'retro-game-storage', name: 'Retro Game Storage', platform: 'Multi-platform', type: 'Accessories',
    price: 22.99, condition: 'New', stock: 8,
    year: 2000, genre: 'Accessory', image: '/images/storage.jpg', art: 'case', colors: ['#66c9d0', '#438291'],
    description: 'A versatile storage rack for organizing retro game cartridges, cases, and discs.',
  },
];

export const platforms = [
  'All platforms', 'Nintendo 64', 'PlayStation', 'PlayStation 2',
  'GameCube', 'Game Boy', 'SNES', 'NES', 'Sega Genesis', 'Dreamcast', 'Multi-platform',
];

export const popularPlatforms = [
  { name: 'Nintendo 64', short: 'N64', era: 'THE 3D REVOLUTION', color: '#f7ca52', symbol: 'cube' },
  { name: 'PlayStation', short: 'PS1', era: 'DISC ERA LEGENDS', color: '#f29bbf', symbol: 'disc' },
  { name: 'GameCube', short: 'GC', era: 'COUCH CO-OP ICON', color: '#9eb3ef', symbol: 'cube' },
  { name: 'Game Boy', short: 'GB', era: 'POCKET-SIZED FUN', color: '#b8dc9c', symbol: 'handheld' },
];

export const findProduct = (id) => products.find((product) => product.id === id);
export const formatPrice = (price) => `$${price.toFixed(2)}`;
