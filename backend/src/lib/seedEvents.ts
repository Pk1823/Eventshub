import Event from '../models/Event';

export const seedEventData = [
  {
    title: 'Smart India Hackathon 2026',
    description:
      'Government of India flagship hackathon solving real-world problems across agriculture, healthcare, smart cities, and education. Teams of 6 compete for national recognition and incubation support.',
    platform: 'Unstop' as const,
    type: 'hackathon' as const,
    domain: 'Social Impact',
    startDate: new Date('2026-08-15'),
    endDate: new Date('2026-08-17'),
    registrationDeadline: new Date('2026-07-30'),
    url: 'https://unstop.com/hackathons/smart-india-hackathon-2026',
    imageUrl: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=800',
    tags: ['government', 'social-impact', 'innovation', 'fullstack', 'iot'],
  },
  {
    title: 'ETHIndia 2026',
    description:
      "Asia's largest Ethereum hackathon. Build decentralized applications, DeFi protocols, and Web3 infrastructure with mentorship from leading blockchain developers.",
    platform: 'Devfolio' as const,
    type: 'hackathon' as const,
    domain: 'Web3',
    startDate: new Date('2026-12-05'),
    endDate: new Date('2026-12-07'),
    registrationDeadline: new Date('2026-11-20'),
    url: 'https://ethindia.devfolio.co',
    imageUrl: 'https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=800',
    tags: ['blockchain', 'ethereum', 'web3', 'solidity', 'defi'],
  },
  {
    title: 'Google Solution Challenge 2026',
    description:
      'Build solutions aligned with UN Sustainable Development Goals using Google technologies. Open to university students worldwide with prizes and Google mentorship.',
    platform: 'Devpost' as const,
    type: 'competition' as const,
    domain: 'Sustainability',
    startDate: new Date('2026-01-15'),
    endDate: new Date('2026-03-31'),
    registrationDeadline: new Date('2026-03-15'),
    url: 'https://goo.gle/solutionchallenge',
    imageUrl: 'https://images.unsplash.com/photo-1611273426858-450d8e3c9fce?w=800',
    tags: ['google-cloud', 'android', 'firebase', 'sustainability', 'mobile'],
  },
  {
    title: 'Hack2Skill AI Innovation Challenge',
    description:
      'Build production-ready AI applications using LLMs, computer vision, and NLP. Focus on enterprise use cases with deployment on cloud infrastructure.',
    platform: 'Hack2Skill' as const,
    type: 'hackathon' as const,
    domain: 'Artificial Intelligence',
    startDate: new Date('2026-04-10'),
    endDate: new Date('2026-04-12'),
    registrationDeadline: new Date('2026-04-05'),
    url: 'https://hack2skill.com/hackathon/ai-innovation-2026',
    imageUrl: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800',
    tags: ['ai', 'machine-learning', 'llm', 'nlp', 'python', 'cloud'],
  },
  {
    title: 'Kaggle LLM Science Exam',
    description:
      'Competition to build models that answer science questions. Fine-tune large language models and compete on the leaderboard for cash prizes.',
    platform: 'Kaggle' as const,
    type: 'competition' as const,
    domain: 'Machine Learning',
    startDate: new Date('2026-02-01'),
    endDate: new Date('2026-05-01'),
    registrationDeadline: new Date('2026-04-25'),
    url: 'https://www.kaggle.com/competitions/llm-science-exam',
    imageUrl: 'https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=800',
    tags: ['kaggle', 'llm', 'nlp', 'python', 'data-science', 'transformers'],
  },
  {
    title: 'HackMIT 2026',
    description:
      "MIT's premier hackathon bringing 1000+ hackers to Cambridge. 36 hours of building with sponsors including Meta, Google, and Stripe.",
    platform: 'Devpost' as const,
    type: 'hackathon' as const,
    domain: 'General',
    startDate: new Date('2026-09-19'),
    endDate: new Date('2026-09-21'),
    registrationDeadline: new Date('2026-09-01'),
    url: 'https://hackmit2026.devpost.com',
    imageUrl: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=800',
    tags: ['general', 'fullstack', 'hardware', 'mobile', 'beginner-friendly'],
  },
  {
    title: 'Flipkart GRiD 6.0 - Software Engineering Challenge',
    description:
      "Flipkart's flagship engineering challenge for students. Solve real e-commerce problems in software development, data science, and robotics tracks.",
    platform: 'Unstop' as const,
    type: 'competition' as const,
    domain: 'E-Commerce',
    startDate: new Date('2026-03-01'),
    endDate: new Date('2026-06-30'),
    registrationDeadline: new Date('2026-02-28'),
    url: 'https://unstop.com/competitions/flipkart-grid-6',
    imageUrl: 'https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=800',
    tags: ['java', 'system-design', 'data-science', 'robotics', 'e-commerce'],
  },
  {
    title: 'Devfolio Hack This Fall 2026',
    description:
      'Seasonal online hackathon by Devfolio. Build anything you want over a weekend with workshops, office hours, and swag for all participants.',
    platform: 'Devfolio' as const,
    type: 'hackathon' as const,
    domain: 'General',
    startDate: new Date('2026-10-24'),
    endDate: new Date('2026-10-26'),
    registrationDeadline: new Date('2026-10-20'),
    url: 'https://hackthisfall.devfolio.co',
    imageUrl: 'https://images.unsplash.com/photo-1531489877589-439af7949614?w=800',
    tags: ['beginner-friendly', 'web', 'mobile', 'open-theme'],
  },
  {
    title: 'NASA Space Apps Challenge 2026',
    description:
      'International hackathon using NASA open data to solve challenges on Earth and in space. Local and global judging with NASA scientist mentorship.',
    platform: 'Devpost' as const,
    type: 'hackathon' as const,
    domain: 'Space & Science',
    startDate: new Date('2026-10-03'),
    endDate: new Date('2026-10-05'),
    registrationDeadline: new Date('2026-09-25'),
    url: 'https://www.spaceappschallenge.org/2026',
    imageUrl: 'https://images.unsplash.com/photo-1446776653960-20c1d3a81b06?w=800',
    tags: ['nasa', 'data-science', 'earth-science', 'space', 'python'],
  },
  {
    title: 'Kaggle Predict Future Sales',
    description:
      'Forecast daily sales for Russian grocery stores using time series and machine learning. Classic competition for learning retail analytics.',
    platform: 'Kaggle' as const,
    type: 'competition' as const,
    domain: 'Retail Analytics',
    startDate: new Date('2026-01-10'),
    endDate: new Date('2026-04-10'),
    registrationDeadline: new Date('2026-04-01'),
    url: 'https://www.kaggle.com/competitions/competitive-data-science-predict-future-sales',
    imageUrl: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800',
    tags: ['time-series', 'forecasting', 'python', 'pandas', 'xgboost'],
  },
  {
    title: 'Microsoft Imagine Cup 2026',
    description:
      'Global student technology competition. Build AI-powered solutions for social good with Azure credits, mentorship, and $100K grand prize.',
    platform: 'Devpost' as const,
    type: 'competition' as const,
    domain: 'Social Impact',
    startDate: new Date('2026-02-15'),
    endDate: new Date('2026-05-15'),
    registrationDeadline: new Date('2026-05-01'),
    url: 'https://imaginecup.microsoft.com/2026',
    imageUrl: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800',
    tags: ['azure', 'ai', 'csharp', 'social-impact', 'cloud'],
  },
  {
    title: 'Hack2Skill Cloud Native Hackathon',
    description:
      'Build cloud-native microservices on Kubernetes, Docker, and serverless platforms. DevOps and SRE challenges with industry mentors.',
    platform: 'Hack2Skill' as const,
    type: 'hackathon' as const,
    domain: 'Cloud & DevOps',
    startDate: new Date('2026-06-20'),
    endDate: new Date('2026-06-22'),
    registrationDeadline: new Date('2026-06-15'),
    url: 'https://hack2skill.com/hackathon/cloud-native-2026',
    imageUrl: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800',
    tags: ['kubernetes', 'docker', 'devops', 'aws', 'microservices'],
  },
  {
    title: 'Unstop TechMojo Hackathon',
    description:
      'Corporate hackathon by Tech Mahindra focusing on 5G, IoT, and digital transformation solutions for telecom and enterprise clients.',
    platform: 'Unstop' as const,
    type: 'hackathon' as const,
    domain: 'Telecom & IoT',
    startDate: new Date('2026-05-08'),
    endDate: new Date('2026-05-10'),
    registrationDeadline: new Date('2026-05-01'),
    url: 'https://unstop.com/hackathons/techmojo-2026',
    imageUrl: 'https://images.unsplash.com/photo-1518770660439-463619abaf20?w=800',
    tags: ['iot', '5g', 'telecom', 'embedded', 'fullstack'],
  },
  {
    title: 'Devfolio BUIDL for Web3',
    description:
      'Multi-chain Web3 hackathon supporting Ethereum, Polygon, and Solana. Build dApps, NFT platforms, and DAO tooling with grant opportunities.',
    platform: 'Devfolio' as const,
    type: 'hackathon' as const,
    domain: 'Web3',
    startDate: new Date('2026-07-18'),
    endDate: new Date('2026-07-20'),
    registrationDeadline: new Date('2026-07-10'),
    url: 'https://buidl.devfolio.co',
    imageUrl: 'https://images.unsplash.com/photo-1621761197628-d4d5e339db98?w=800',
    tags: ['web3', 'solidity', 'rust', 'nft', 'defi', 'polygon'],
  },
  {
    title: 'Kaggle RSNA Pneumonia Detection',
    description:
      'Medical imaging competition to detect pneumonia from chest X-rays using deep learning. Contribute to healthcare AI research.',
    platform: 'Kaggle' as const,
    type: 'competition' as const,
    domain: 'Healthcare AI',
    startDate: new Date('2026-03-15'),
    endDate: new Date('2026-06-15'),
    registrationDeadline: new Date('2026-06-01'),
    url: 'https://www.kaggle.com/competitions/rsna-pneumonia-detection',
    imageUrl: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800',
    tags: ['computer-vision', 'healthcare', 'pytorch', 'medical-imaging', 'cnn'],
  },
  {
    title: 'Hack2Skill Cybersecurity CTF',
    description:
      'Capture The Flag competition covering web exploitation, cryptography, reverse engineering, and forensics. Beginner and advanced tracks.',
    platform: 'Hack2Skill' as const,
    type: 'competition' as const,
    domain: 'Cybersecurity',
    startDate: new Date('2026-08-01'),
    endDate: new Date('2026-08-03'),
    registrationDeadline: new Date('2026-07-25'),
    url: 'https://hack2skill.com/hackathon/cyber-ctf-2026',
    imageUrl: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=800',
    tags: ['cybersecurity', 'ctf', 'cryptography', 'penetration-testing'],
  },
  {
    title: 'Unstop CodeAgon 2026',
    description:
      "Amazon's annual coding competition for students. Algorithmic challenges, system design rounds, and direct interview opportunities.",
    platform: 'Unstop' as const,
    type: 'competition' as const,
    domain: 'Algorithms',
    startDate: new Date('2026-09-01'),
    endDate: new Date('2026-10-15'),
    registrationDeadline: new Date('2026-08-25'),
    url: 'https://unstop.com/competitions/codeagon-2026',
    imageUrl: 'https://images.unsplash.com/photo-1516116216624-53e697fedbea?w=800',
    tags: ['algorithms', 'data-structures', 'competitive-programming', 'java', 'cpp'],
  },
  {
    title: 'Devpost Global Game Jam 2026',
    description:
      '48-hour game development jam. Create games around a secret theme with teams worldwide. Unity, Godot, and web game tracks.',
    platform: 'Devpost' as const,
    type: 'hackathon' as const,
    domain: 'Game Development',
    startDate: new Date('2026-01-24'),
    endDate: new Date('2026-01-26'),
    registrationDeadline: new Date('2026-01-20'),
    url: 'https://globalgamejam2026.devpost.com',
    imageUrl: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?w=800',
    tags: ['game-dev', 'unity', 'godot', 'csharp', 'creative'],
  },
];

export async function seedEvents(reset = false): Promise<number> {
  if (reset) {
    await Event.deleteMany({});
  }

  const count = await Event.countDocuments();
  if (count > 0) {
    return count;
  }

  const created = await Event.insertMany(seedEventData);
  return created.length;
}
