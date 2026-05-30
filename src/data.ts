import { Game, ParentGuideArticle } from './types';

export const SAMPLE_GAMES: Game[] = [
  {
    id: 'minecraft-edu',
    title: 'Minecraft Education',
    tagline: 'Build, explore, and learn together in a blocky virtual world!',
    ageRating: '6-8',
    platform: ['PC', 'Nintendo Switch', 'Mobile', 'PlayStation', 'Xbox'],
    genre: 'Creative',
    multiplayer: 'Both',
    educationalValue: 'High',
    difficulty: 'Medium',
    rating: 4.8,
    description: 'A game-based learning platform that promotes creativity, collaboration, and problem-solving in an immersive digital environment.',
    longDescription: 'Minecraft Education is an open-world game that uses the massive popularity of Minecraft to engage students and teach key subjects. From learning how to code, exploring historic landmarks, understanding chemistry, to building sustainable cities, it provides hundreds of standards-aligned lessons and a safe environment for collaborative building and critical thinking.',
    skillsLearned: ['Basic Coding (Python & Block)', 'Spatial Reasoning', 'Collaboration', 'Resource Management', 'Chemistry & Physics Basics'],
    safetyInfo: 'Comes with robust parental controls and school/home multiplayer configurations that restrict sessions to designated join codes. No public lobbies or unmoderated chat allowed.',
    parentNotes: 'This is one of the most beneficial games ever made. Encourage your child to join specific classroom projects or play with siblings. Check out the pre-made coding tutorials in the computer science section of the library!',
    learningBenefits: [
      'Visualizes 3D mathematics and geometry',
      'Teaches logic loops and algorithmic thinking through Redstone circuits and coding blocks',
      'Encourages empathy and team coordination in multiplayer challenges'
    ],
    pros: [
      'Virtually endless educational content and maps',
      'Extremely engaging and encourages self-led exploration',
      'Fantastic introduction to block-based and Python programming'
    ],
    cons: [
      'Can be highly engrossing; children might struggle to log off',
      'Controls can be slightly complex for younger kids on touch screen devices'
    ],
    image: 'https://images.unsplash.com/photo-1627856013091-fed6e4e30025?w=600&auto=format&fit=crop&q=80',
    screenshots: [
      'https://images.unsplash.com/photo-1605899435973-ca2d1a8861cf?w=600&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=600&auto=format&fit=crop&q=80'
    ],
    trending: true,
    educationalCategory: 'Creative Building',
    reviews: [
      {
        id: 'rev-mc-1',
        author: 'Sarah M.',
        role: 'parent',
        rating: 5,
        date: '2026-05-12',
        comment: 'My 7-year-old learns python through the block coding lessons inside the game. Incredible tool!'
      },
      {
        id: 'rev-mc-2',
        author: 'Dr. Evelyn Carter',
        role: 'expert',
        rating: 5,
        date: '2026-04-20',
        comment: 'Outstanding educational design. It blends play and inquiry in a way that standard educational software fails to achieve.'
      }
    ]
  },
  {
    id: 'animal-crossing',
    title: 'Animal Crossing: New Horizons',
    tagline: 'Create your own island paradise, make animal friends, and relax!',
    ageRating: '6-8',
    platform: ['Nintendo Switch'],
    genre: 'Adventure',
    multiplayer: 'Both',
    educationalValue: 'Medium',
    difficulty: 'Easy',
    rating: 4.7,
    description: 'Escape to a deserted island and write your own story of expansion, nature preservation, and cute creature friendships.',
    longDescription: 'In Animal Crossing: New Horizons, players start with a small tent on a beautiful island and slowly build it into a fully customized community. Along the way, they collect specimens of insects, fish, and fossils, donate them to an interactive local museum presided by a highly descriptive owl, manage an in-game economy, design beautiful patterns, and celebrate the change of seasons in real-time.',
    skillsLearned: ['Biological Categorization', 'Financial Planning & Loans', 'Creative Design', 'Reading Comprehension', 'Social Etiquette'],
    safetyInfo: 'Interaction on public servers is fully password gated and requires friend approvals. Standard text chatting is heavily filtered, and there is no generic matching with strangers.',
    parentNotes: 'A highly peaceful, slow-paced game with absolutely no violence. It uses a real-time system matching the seasons and time of day, making it perfect for setting healthy, short daily play habits.',
    learningBenefits: [
      'Introduces fish, dinosaur fossils, and insect species with real-life educational trivia',
      'Teaches financial trade, supply/demand, and interest concepts through interest on housing loans and the Turnip market',
      'Encourages reading as conversations with characters are textual'
    ],
    pros: [
      'Wonderfully relaxing and wholesome atmosphere',
      'Teaches patience (game events happen over literal calendar days)',
      'Rich museum section is incredibly educational'
    ],
    cons: [
      'Strongly tied to real-time, which might encourage checking in late at night if not monitored',
      'Heavy reliance on text reading can make it slightly slow for non-fluent readers'
    ],
    image: 'https://images.unsplash.com/photo-1594136979435-86518171d9ce?w=600&auto=format&fit=crop&q=80',
    screenshots: [
      'https://images.unsplash.com/photo-1511512578047-dfb367046420?w=600&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=600&auto=format&fit=crop&q=80'
    ],
    trending: true,
    educationalCategory: 'Creative Building',
    reviews: [
      {
        id: 'rev-ac-1',
        author: 'Tom R.',
        role: 'parent',
        rating: 5,
        date: '2026-05-18',
        comment: 'My daughter spent some time visiting her virtual museum and now identifies real insect species in our backyard!'
      }
    ]
  },
  {
    id: 'mario-kart-8',
    title: 'Mario Kart 8 Deluxe',
    tagline: 'Supercharge motor skills and coordinate with the entire family!',
    ageRating: '3-5',
    platform: ['Nintendo Switch'],
    genre: 'Racing',
    multiplayer: 'Both',
    educationalValue: 'Low',
    difficulty: 'Easy',
    rating: 4.9,
    description: 'The ultimate kart racing game featuring iconic characters, anti-gravity tracks, and customizable assistance for tiny players.',
    longDescription: 'Mario Kart 8 Deluxe is a fast-paced, action-packed kart racer suitable for all levels. For toddlers and preschool children, the game features Smart Steering and Auto-Acceleration modes which keep karts safely on the track, eliminating frustration and building initial dynamic hand-eye coordination.',
    skillsLearned: ['Spatial Awareness', 'Reflexes & Hand-Eye Coordination', 'Strategy Selection', 'Friendly Competition'],
    safetyInfo: 'Multiplayer is completely restricted to localized splitscreen play, or friend-code connected online lobbies. No open voice or text communication exists with general online competitors.',
    parentNotes: 'Turn on "Smart Steering" and "Auto-Accelerate" in the pause menu or kart selection screen if your child is very young. This ensures they can finish races with you without falling off boundaries.',
    learningBenefits: [
      'Aids spatial tracking and physical reflex modulation',
      'Teaches rapid decision-making in choosing routes or firing helpful items'
    ],
    pros: [
      'Incredibly high fun factor and premium graphical polish',
      'Auto-steering options make it fully accessible to ages as low as 3 years',
      'Great multiplayer mode to bridge gaps between parents, older kids, and younger kids'
    ],
    cons: [
      'High-energy racing might over-stimulate sensitive children right before bedtime',
      'Some item events can feel frustratingly unfair'
    ],
    image: 'https://images.unsplash.com/photo-1566577134770-3d85bb3a9cc4?w=600&auto=format&fit=crop&q=80',
    screenshots: [
      'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?w=600&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1538481199705-c710c4e965fc?w=600&auto=format&fit=crop&q=80'
    ],
    trending: true,
    reviews: [
      {
        id: 'rev-mk-1',
        author: 'Derrick S.',
        role: 'parent',
        rating: 5,
        date: '2026-03-30',
        comment: 'We play four-player split screen as a family every Sunday. Smart steering enables my 4-year-old to race properly alongside us!'
      }
    ]
  },
  {
    id: 'scratch',
    title: 'Scratch Coding Platform',
    tagline: 'Code your own games, animations, and interactive stories!',
    ageRating: '9-12',
    platform: ['PC', 'Mobile'],
    genre: 'Educational',
    multiplayer: 'Singleplayer',
    educationalValue: 'High',
    difficulty: 'Medium',
    rating: 4.6,
    description: 'An interactive, visual block-coding sandbox designed by the MIT Media Lab that makes computer science accessible to everyone.',
    longDescription: 'Scratch is a free programming language and online community where children can program their own interactive stories, games, and animations. By snapping colorful coding command puzzle blocks together, children understand logical flow charts, nested variables, event listeners, and sprite dynamics while instantly seeing their code run on-screen.',
    skillsLearned: ['Algorithmic Logic', 'Debugging', 'Sprite Designing & Animation', 'Mathematical Coordinates', 'Sequence Loops'],
    safetyInfo: 'Scratch is heavily moderated. While users can share projects online, standard commenting is strongly filtered. You can also download the desktop client to use it completely offline and localized.',
    parentNotes: 'Extremely good entry point to STEM. If you have younger kids (ages 5-7), try starting with "ScratchJr" on tablets, which uses simpler symbols instead of text coding command lines.',
    learningBenefits: [
      'Converts abstract math coordinates (X and Y axis) into visible active sprites moving on screen',
      'Builds systemic debugging and persistence when a logic chain behaves unexpectedly',
      'Introduces boolean checks, parameters, and variable states'
    ],
    pros: [
      '100% free and open-source project from MIT researchers',
      'Transforms consumers of games into creators of games',
      'Vast library of starter micro-lessons'
    ],
    cons: [
      'Interface can look slightly complex without initial parental or tutorial guidance',
      'Shared community projects online are of variable quality'
    ],
    image: 'https://images.unsplash.com/photo-1607799279861-4dd421887fb3?w=600&auto=format&fit=crop&q=80',
    screenshots: [
      'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=600&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1587620962725-abab7fe55159?w=600&auto=format&fit=crop&q=80'
    ],
    trending: true,
    educationalCategory: 'Coding',
    reviews: [
      {
        id: 'rev-sc-1',
        author: 'Prof. Miller',
        role: 'expert',
        rating: 5,
        date: '2026-05-01',
        comment: 'Scratch does not just teach programming; it teaches critical core reasoning. It is the gold standard of modern coding pedagogy.'
      }
    ]
  },
  {
    id: 'pbs-kids',
    title: 'PBS Kids Games',
    tagline: 'Learning and fun with favorite preschool television characters!',
    ageRating: '3-5',
    platform: ['Mobile', 'PC'],
    genre: 'Educational',
    multiplayer: 'Singleplayer',
    educationalValue: 'High',
    difficulty: 'Easy',
    rating: 4.5,
    description: 'A stellar collections of mini-games teaching social-emotional patterns, early math, vocabulary, and basic logic with household characters.',
    longDescription: 'PBS Kids Games compiles dozens of safe web and mobile mini-games featuring characters from Daniel Tiger’s Neighborhood, Wild Kratts, Sesame Street, and Curious George. It centers on early childhood development milestones, including emotional self-awareness, alphabet building, pattern recognition, and counting exercises.',
    skillsLearned: ['Alphabet & Early Reading', 'Early Math Concepts', 'Emotional Regulation & Empathy', 'Basic Sorting & Shapes'],
    safetyInfo: 'Zero in-app purchases, zero advertisements, and no chat or internet exposure whatsoever. An completely enclosed single-player app designated purely for early childhood security.',
    parentNotes: 'Fantastic for preschoolers. The Daniel Tiger games are specifically useful for reinforcing real-world routine behaviors like brushing teeth, going to bed, or managing feelings like anger.',
    learningBenefits: [
      'Reinforces counting and basic addition using visual food sorting guides',
      'Illustrates biological diversity and habitat systems (Wild Kratts mini-games)',
      'Offers vocal roleplays for coping with social conflicts or separation anxiety'
    ],
    pros: [
      'Absolutely free, zero ads, no subscription popups',
      'Highly intuitive voice guidance for toddlers who cannot read yet',
      'Deeply trusted characters make learning reassuring'
    ],
    cons: [
      'Can be outgrown rapidly by children once they cross 6 years old',
      'Gameplay is visually simple and structured around short mini sessions'
    ],
    image: 'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=600&auto=format&fit=crop&q=80',
    screenshots: [
      'https://images.unsplash.com/photo-1515488042361-404e9250afef?w=600&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1502086223501-7ea6ecd79368?w=600&auto=format&fit=crop&q=80'
    ],
    trending: false,
    educationalCategory: 'Reading',
    reviews: [
      {
        id: 'rev-pbs-1',
        author: 'Emily K.',
        role: 'parent',
        rating: 5,
        date: '2026-04-14',
        comment: 'Safe, educational, free. Daniel Tiger games have actually helped teach my toddler emotional regulation during transitions!'
      }
    ]
  },
  {
    id: 'lego-star-wars',
    title: 'LEGO Star Wars: The Skywalker Saga',
    tagline: 'Team up for funny, puzzle-filled brick adventures across galaxies!',
    ageRating: '9-12',
    platform: ['PlayStation', 'Xbox', 'Nintendo Switch', 'PC'],
    genre: 'Adventure',
    multiplayer: 'Both',
    educationalValue: 'Medium',
    difficulty: 'Medium',
    rating: 4.8,
    description: 'The massive modern compilation of all nine Star Wars films repackaged with the signature LEGO lighthearted humor and physical block puzzles.',
    longDescription: 'LEGO Star Wars: The Skywalker Saga takes players on a comical tour of the Star Wars universe. Players controls block configurations of their favorite heroes, solve environment spatial puzzles (like stackable blocks or password relays), destroy and re-assemble items to construct bridge utilities, and coordinate close cooperation in split-screen co-op mode.',
    skillsLearned: ['Dual-coordination puzzle solving', 'Teamwork', 'Spatial Block Assembly', 'Pattern Recognition'],
    safetyInfo: 'Cartoonized, harmless LEGO violence where enemies fall apart into building pieces on defeat. Strictly localized co-op options ensure safety from online toxic interactions.',
    parentNotes: 'A classic game for cooperative parent-child play. The second player can drop in or join instantly at any point during exploration, allowing you to easily guide your child through difficult levels together.',
    learningBenefits: [
      'Promotes creative construction concepts and geometric fits',
      'Teaches cooperative sharing of responsibilities (e.g., active switches and platform timing)'
    ],
    pros: [
      'Very high re-playability and beautiful visuals with a cute sense of humor',
      'Incredible physical puzzles requiring collaborative placement',
      'Perfect for classic, cozy couch-cooperative gaming sessions'
    ],
    cons: [
      'Split-screen camera can sometimes make navigation disorienting',
      'Vast number of collectibles can trigger obsessive search routines'
    ],
    image: 'https://images.unsplash.com/photo-1560169897-fc0cdbdfa4d5?w=600&auto=format&fit=crop&q=80',
    screenshots: [
      'https://images.unsplash.com/photo-1593305841991-05c297ba4575?w=600&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1551103782-8ab07afd45c1?w=600&auto=format&fit=crop&q=80'
    ],
    trending: true,
    reviews: [
      {
        id: 'rev-ls-1',
        author: 'Marcus Vance',
        role: 'parent',
        rating: 5,
        date: '2026-02-10',
        comment: 'My 9-year-old and I play together. The cooperative puzzles are balanced, and the humor cracks both of us up.'
      }
    ]
  },
  {
    id: 'prodigy-math',
    title: 'Prodigy Math Game',
    tagline: 'Conquer fantasy arenas and wizard battles using math skills!',
    ageRating: '6-8',
    platform: ['PC', 'Mobile'],
    genre: 'Educational',
    multiplayer: 'Both',
    educationalValue: 'High',
    difficulty: 'Medium',
    rating: 4.6,
    description: 'A fantastical adventure RPG where kids engage in turn-based wizard fights, utilizing solve-math-to-cast-spell strategies.',
    longDescription: 'In Prodigy Math, players design their own customized wizards and explore vast colorful fantasy lands while collecting pets. To win arena battles and unlock treasures, they must answer curriculum-aligned mathematics questions ranging from basic counting and geometries to fractions and graphs. The difficulty adjusts dynamically to match the child’s learning speed.',
    skillsLearned: ['Arithmetic Calculation', 'Geometry Basics', 'Fractions & Percentages', 'Problem Solving', 'Graphs & Statistics'],
    safetyInfo: 'While other wizard players are visible in the in-game world, communications are restricted entirely to safe canned-text chat buttons. No typed text or voice chat allowed.',
    parentNotes: 'Sign up for a free Parent Account on their web portal. It gives you detailed dashboards highlighting math concepts your kid excels at or needs help with.',
    learningBenefits: [
      'Gamifies math equations into engaging spells and visual combat effects',
      'Provides instant scaffolding and visual models when a student gets a question wrong',
      'Reports detailed learning analytics directly to parents or school teachers'
    ],
    pros: [
      'Deeply engaging fantasy setting that makes kids request to do math',
      'Parental dashboard tracks school curriculums flawlessly',
      'Dynamic, adaptive difficulty prevents burnout or early boredom'
    ],
    cons: [
      'The game pushes somewhat aggressively for an optional Paid Membership upgrade',
      'Certain graphics can look retro and slightly dated'
    ],
    image: 'https://images.unsplash.com/photo-1614064641938-3bbee52942c7?w=600&auto=format&fit=crop&q=80',
    screenshots: [
      'https://images.unsplash.com/photo-1518173946687-a4c8a383392e?w=600&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1509228468518-180dd4864904?w=600&auto=format&fit=crop&q=80'
    ],
    educationalCategory: 'Math',
    reviews: [
      {
        id: 'rev-pr-1',
        author: 'Brenda J.',
        role: 'parent',
        rating: 4,
        date: '2026-05-23',
        comment: 'He actually plays math games voluntarily now. Deducting a star because of the constant ads to buy premium items.'
      }
    ]
  },
  {
    id: 'alba-wildlife',
    title: 'Alba: A Wildlife Adventure',
    tagline: 'Embark on a cozy Mediterranean adventure to catalog wildlife and save an island!',
    ageRating: '6-8',
    platform: ['Nintendo Switch', 'PC', 'PlayStation', 'Xbox', 'Mobile'],
    genre: 'Adventure',
    multiplayer: 'Singleplayer',
    educationalValue: 'High',
    difficulty: 'Easy',
    rating: 4.8,
    description: 'A heartwarming, beautifully-drawn adventure game about clean activism, local wildlife photography, and environmental preservation.',
    longDescription: 'Alba visits her grandparents on a sunny Mediterranean island, only to find the local nature reserve threatened by a luxury resort development. Guided by a helpful journal, players clean up garbage, photograph and catalog real-world species of birds and mammals, heal injured animals, and spark a community-led environmental petition to balance progress and ecology.',
    skillsLearned: ['Wildlife Cataloging', 'Ecological Interdependence', 'Social Activism Values', 'Rubbish/Recycle Management'],
    safetyInfo: 'Completely offline primary single-player game. Zero online features, zero ads, zero safety concerns whatsoever.',
    parentNotes: 'An absolutely outstanding game for general science education and mindfulness. It provides beautiful visuals, slow gameplay, and real animal vocal recordings (perfect for birdwatchers!).',
    learningBenefits: [
      'Teaches biodiversity, animal rehabilitation, and nature preservation values',
      'Introduces kids to civic engagement and how petitions or small community acts make shifts',
      'Encourages exploration and patient observation'
    ],
    pros: [
      'Incredibly gorgeous coastal visual design and peaceful soundtrack',
      'Empowering moral message (even small kids can change the world)',
      'Highly educational catalog details birds, crabs, and squirrels'
    ],
    cons: [
      'A relatively short gameplay experience (roughly 3 to 4 hours of content)',
      'Mainly textual dialogue requires reading'
    ],
    image: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=600&auto=format&fit=crop&q=80',
    screenshots: [
      'https://images.unsplash.com/photo-1473448912268-2022ce9509d8?w=600&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=600&auto=format&fit=crop&q=80'
    ],
    educationalCategory: 'Science',
    reviews: [
      {
        id: 'rev-al-1',
        author: 'Dr. Aaron Wood',
        role: 'expert',
        rating: 5,
        date: '2026-04-05',
        comment: 'A lovely, gentle introduction to conservation. Highly recommended for young minds interested in ecology and botany.'
      }
    ]
  },
  {
    id: 'kerbal-space',
    title: 'Kerbal Space Program',
    tagline: 'Master astrophysics, build spacecraft, and map the solar system!',
    ageRating: '13+',
    platform: ['PC', 'PlayStation', 'Xbox'],
    genre: 'Educational',
    multiplayer: 'Singleplayer',
    educationalValue: 'High',
    difficulty: 'Challenging',
    rating: 4.7,
    description: 'An advanced physics simulation sandbox where players command a funny alien space program and build actual orbital spaceships.',
    longDescription: 'In Kerbal Space Program, players must build worthy space-faring vessels capable of flying crew members safely into orbit and landing on alien moons. With highly accurate orbital biomechanics and rocket-fuel staging physics, players study real-world aerodynamic balances, drag coordinates, fuel-weight payload constraints, and solar system orbits.',
    skillsLearned: ['Aeronautics & Fuel Hydrodynamics', 'Astrodynamics & Gravity Assists', 'Engineering Prototyping', 'Telemetry Analytics'],
    safetyInfo: 'Singleplayer offline physics engine. Harmless science simulation with no violence except for funny rocket explosions.',
    parentNotes: 'This game has a steep learning curve! Recommended for teenagers or tech-minded youth. Start in Sandbox or Science mode rather than Career mode to avoid running out of funds during early rocket crashes.',
    learningBenefits: [
      'Teaches orbital mathematics, delta-V propulsion calculations, and orbital trajectory changes',
      'Builds resilience and diagnostic engineering methods through iterative prototyping and failed launches'
    ],
    pros: [
      'So realistic that NASA scientists actually play it and praised its accuracy',
      'Virtually infinite creative engineering solutions and rocket components',
      'Highly satisfying when missions are successful'
    ],
    cons: [
      'Extremely high difficulty curve can cause quick frustration',
      'Requires substantial patience and reading tutorials to launch initial orbits successfully'
    ],
    image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=600&auto=format&fit=crop&q=80',
    screenshots: [
      'https://images.unsplash.com/photo-1447433589675-4adf56d3c09b?w=600&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1506703719100-a0f3a48c0f86?w=600&auto=format&fit=crop&q=80'
    ],
    educationalCategory: 'Science',
    reviews: [
      {
        id: 'rev-ksp-1',
        author: 'Nate P.',
        role: 'parent',
        rating: 5,
        date: '2026-05-15',
        comment: 'My 14-year-old can explain orbital escape velocity better than most college students now. Worth every dollar.'
      }
    ]
  }
];

export const PARENT_GUIDE_ARTICLES: ParentGuideArticle[] = [
  {
    id: 'art-screen-time',
    title: 'Healthy Screen Time Guidelines for Every Age Group',
    category: 'Screen Time',
    readTime: '5 min read',
    summary: 'Discover pediatric-approved guidelines to balance active gaming playtime, physical exercise, and family interactions seamlessly.',
    icon: 'Clock',
    content: [
      'While video games can stimulate learning and cognitive motor skills, managing the sheer volume of screen time is crucial to maintain visual hygiene, physical fitness, and balanced psychological growth.',
      'American Academy of Pediatrics (AAP) suggests: Under 2 years, avoid digital screens entirely except for occasional video chats. Ages 3-5, restrict screens to 1 hour per day of high-quality educational programs. Ages 6 and above, set consistent daily parameters on duration that ensure adequate sleep, exercise, and school focus.',
      'Active Gaming vs. Passive Scrolling: Note that playing active puzzles or design sandboxes, such as Minecraft or Scratch coding, triggers analytical synapses. It should be favored over passive TikTok scroll loops or algorithm-driven video viewing.',
      'Actionable Tips for Balance:',
      '• Establish Screen-free zones: Prohibit gaming devices inside bedrooms after 8 PM to preserve sleep cycle melatonins.',
      '• Use physical timers: Use visual desk sand timers rather than sudden verbal cues to manage session terminations neutrally.',
      '• Game together: Whenever possible, transform gaming into a family split-screen activity to foster interactive context.'
    ]
  },
  {
    id: 'art-online-safety',
    title: 'A Guide to Protecting Kids on Online Gaming Platforms',
    category: 'Safety',
    readTime: '6 min read',
    summary: 'Master key router setups, console locks, speech chat moderations, and teach your kids safe cyber behaviors.',
    icon: 'Shield',
    content: [
      'Online connectivity has unlocked fantastic collaborative building opportunities, but it exposes children to unmoderated vocal comments, user generated advertising, or friendly matches with total strangers.',
      'Understanding Console Safety Profiles: Every modern device (Nintendo Switch, Xbox, PlayStation, Steam) features rigorous, password-gated parental controls. Before handing over a console, turn on safety profiles to manage in-game transactions, friend-adding mechanisms, and multiplayer voice lobby interactions.',
      'Crucial Dialogues to Have With Your Children:',
      '• The "Secret Code" rule: Instruct children to treat personal names, school coordinates, birthdays, and city locations as top-secret military details. They must never disclose them to a server player.',
      '• Report and Block buttons: Walk them through active UI screens and point out exactly how to mute abusive voices or block users. Explain that their peace of mind is always their ultimate power.',
      '• Recognize toxic manipulation: Teach them that items presented by web strangers with demands for login coordinates or password validation details is a scam.'
    ]
  },
  {
    id: 'art-edu-benefits',
    title: 'The Surprising Neurological Benefits of Educational Gaming',
    category: 'Benefits',
    readTime: '4 min read',
    summary: 'How puzzle mechanics, spatial sandboxes, and coding templates improve spatial reasoning, critical logic, and systemic memory.',
    icon: 'Lightbulb',
    content: [
      'Is video gaming always just empty brain noise? Modern MRI neurological scans suggest the exact opposite: specialized, active gaming builds substantial systemic synapses.',
      'Enhancing Spatial Reasoning: Sandbox structural games, like Minecraft or LEGO building simulators, challenge children to convert conceptual objects into functional 3D block vectors. This promotes sophisticated spatial thinking, which is a powerful predictor of future STEM performance.',
      'Promoting Resilience Through Failure: Unlike standard scholastic tests where failure carries emotional shame, video games normalize early failures. In Scratch coding or structural puzzles, crashing, debugging, and instantly restarting builds an incredibly useful cognitive pattern: viewing failures as raw diagnostic data.',
      'Active Math Logic: Real-world fractions or mathematical statistics can seem dry on cardboard paper. But when mapped to casting wizard spells, calculating critical projectile velocities, or tracking in-game resources, children master arithmetic organically without feeling forced.'
    ]
  }
];
