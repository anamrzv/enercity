export const mockUser = {
  name: 'Ava',
  tier: 'Eco Pro',
  xp: 2450,
  nextLevelXp: 3000,
  badges: [
    { id: 'streak7', label: '7-Day Saver' },
    { id: 'green100', label: '100% Green' },
  ],
  smartMeterBonuses: [
    { label: 'Off-Peak Ninja', value: '+120 XP' },
    { label: 'Standby Slayer', value: '+80 XP' },
    { label: 'Room Temp Master', value: '+60 XP' },
  ],
  levelTitle: 'Level 3 Saver',
  levelProgressPct: 68,
}

export const whyEnercity = [
  { title: '100% Green Energy', desc: 'Certified renewable electricity for a cleaner future.' },
  { title: 'Cancel Monthly', desc: 'Stay flexible — no long contracts.' },
  { title: 'Student Discounts', desc: 'Exclusive rates for students and trainees.' },
]

export const smartMeter = {
  currentLoadKw: [0.9, 1.1, 1.0, 1.3, 1.6, 1.4, 1.2, 1.1, 0.8, 0.9, 1.0, 1.2],
  devices: [
    { id: 'laptop', name: 'Laptop', bonus: '+15 Credits', icon: 'ComputerDesktopIcon' },
    { id: 'gaming-pc', name: 'Gaming PC', bonus: '+40 Credits', icon: 'CpuChipIcon' },
    { id: 'washing', name: 'Washing Machine', bonus: '+25 Credits', icon: 'SparklesIcon' },
    { id: 'heater', name: 'Smart Heater', bonus: '+30 Credits', icon: 'FireIcon' },
  ],
}

export const lootRewards = [
  {
    id: 'data-5gb',
    name: '5 GB Mobile Data',
    category: 'Mobile',
    price: 250,
    icon: 'SignalIcon',
    desc: 'Extra data volume for your mobile plan.',
  },
  {
    id: 'data-10gb',
    name: '10 GB Mobile Data',
    category: 'Mobile',
    price: 450,
    icon: 'SignalIcon',
    desc: 'Boost your data for streaming and gaming.',
  },
  {
    id: 'uber-10',
    name: '€10 UberEats Voucher',
    category: 'Food',
    price: 200,
    icon: 'ShoppingBagIcon',
    desc: 'Treat yourself to a meal on us.',
  },
  {
    id: 'lieferando-15',
    name: '€15 Lieferando Voucher',
    category: 'Food',
    price: 300,
    icon: 'ShoppingBagIcon',
    desc: 'Order your favorite food with this voucher.',
  },
  {
    id: 'fortnite-1000',
    name: '1000 V-Bucks (Fortnite)',
    category: 'Gaming',
    price: 500,
    icon: 'TrophyIcon',
    desc: 'Get exclusive skins and battle passes.',
  },
  {
    id: 'lol-rp',
    name: '1380 RP (League of Legends)',
    category: 'Gaming',
    price: 450,
    icon: 'TrophyIcon',
    desc: 'Unlock champions and skins in LoL.',
  },
]

export const leaderboardSquads = [
  { id: 1, name: 'Solar Surfers', score: 15420, trend: 'up', isUser: false },
  { id: 2, name: 'Berlin Rebels', score: 14890, trend: 'up', isUser: true },
  { id: 3, name: 'Eco Warriors', score: 13750, trend: 'down', isUser: false },
  { id: 4, name: 'Green Machines', score: 12100, trend: 'up', isUser: false },
  { id: 5, name: 'Watt Wizards', score: 11350, trend: 'down', isUser: false },
]
