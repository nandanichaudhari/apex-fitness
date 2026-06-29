import { Program, Trainer, PricingPlan, ScheduleBlock, Transformation, Testimonial, BlogPost } from './types';

export const programs: Program[] = [
  {
    id: 'iron-pump',
    name: 'IRON PUMP',
    category: 'Strength Training',
    duration: 60,
    intensity: 5,
    image: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&q=80&w=800',
    description: 'Hypertrophy focused lifting program engineered for peak muscular growth, power, and bone density.',
    fullDescription: 'Our signature hypertrophy program. Built around fundamental multi-joint compound barbell lifts combined with intense volume-based accessory sets. Perfect for anyone looking to build hard lean muscle tissue, increase metabolic rate, and build ultimate athletic symmetry. Features custom drop sets, supersets, and absolute mechanical failure thresholds.',
    trainerName: 'Alex "The Beast" Chen',
    trainerPhoto: 'https://images.unsplash.com/photo-1567013127542-490d757e51fc?auto=format&fit=crop&q=80&w=800',
    scheduleTime: 'Mon, Wed, Fri • 08:00 AM & 06:00 PM',
    spotsLeft: 4
  },
  {
    id: 'hellfire-hiit',
    name: 'HELLFIRE HIIT',
    category: 'High Intensity',
    duration: 45,
    intensity: 5,
    image: 'https://images.unsplash.com/photo-1517963879433-6ad2b056d712?auto=format&fit=crop&q=80&w=800',
    description: 'Maximum calorie incineration, explosive cardio capacity, and lactic-threshold conditioning.',
    fullDescription: 'Hellfire HIIT is a high-octane metabolic conditioning session designed to push your aerobic and anaerobic cardiovascular limits. Combining rowers, assault bikes, kettlebell complexes, and plyometrics into an intense, state-of-the-art heart-rate monitored rotation. Burn up to 800 calories in a single session and trigger the "afterburn" effect for 36 hours.',
    trainerName: 'Elena Rodriguez',
    trainerPhoto: 'https://images.unsplash.com/photo-1548690312-e3b507d8c110?auto=format&fit=crop&q=80&w=800',
    scheduleTime: 'Tue, Thu • 07:00 AM & 05:30 PM',
    spotsLeft: 8
  },
  {
    id: 'combat-elite',
    name: 'COMBAT ELITE',
    category: 'Boxing/MMA',
    duration: 60,
    intensity: 4,
    image: 'https://images.unsplash.com/photo-1549719386-74dfcbf7dbed?auto=format&fit=crop&q=80&w=800',
    description: 'Professional-grade striking mechanics, bag work, defensive slips, and dynamic core routines.',
    fullDescription: 'Channel your inner competitor. Learn authentic boxing, Muay Thai, and kickboxing striking patterns from professional ring veterans. Develop devastating footwork, head movement, defensive slips, and rapid multi-strike combinations. Includes intense focus mitt drills, heavy bag conditioning, and fighter-grade core strength routines.',
    trainerName: 'James "Knockout" Park',
    trainerPhoto: 'https://images.unsplash.com/photo-1599058917212-d750089bc07e?auto=format&fit=crop&q=80&w=800',
    scheduleTime: 'Mon, Wed • 07:00 PM | Sat • 10:00 AM',
    spotsLeft: 6
  },
  {
    id: 'zen-flow',
    name: 'ZEN FLOW',
    category: 'Yoga & Mobility',
    duration: 75,
    intensity: 2,
    image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&q=80&w=800',
    description: 'Vinyasa sequence combined with functional range conditioning to optimize athletic alignment.',
    fullDescription: 'The perfect restorative contrast to heavy lifting. Zen Flow blends deep core alignment, active standard Vinyasa postures, and advanced Joint Mobility protocols. Focuses deeply on opening locked hips, lengthening tight hamstrings, expanding chest flexibility, and aligning the nervous system to prevent athletic injury and accelerate neural recovery.',
    trainerName: 'Sariah Johnson',
    trainerPhoto: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&q=80&w=800',
    scheduleTime: 'Tue, Thu • 08:30 AM | Sun • 09:00 AM',
    spotsLeft: 12
  },
  {
    id: 'power-lift',
    name: 'POWER LIFT',
    category: 'Powerlifting',
    duration: 90,
    intensity: 5,
    image: 'https://images.unsplash.com/photo-1574680096145-d05b474e2155?auto=format&fit=crop&q=80&w=800',
    description: 'The science of absolute strength. Master the Squat, Bench Press, and Deadlift at maximum load.',
    fullDescription: 'For those who worship the barbell. Under the watchful eye of elite powerlifters, you will breakdown, reconstruct, and optimize your Squat, Bench Press, and Deadlift biomechanics. This class utilizes Westside conjugate method concepts, dynamic effort days, and heavy compound training. Learn how to generate maximum torque, handle absolute spinal bracing, and break through lifetime lifting plateaus.',
    trainerName: 'Marcus "Iron" Williams',
    trainerPhoto: 'https://images.unsplash.com/photo-1507398941214-572c25f4b1dc?auto=format&fit=crop&q=80&w=800',
    scheduleTime: 'Tue, Thu, Sat • 04:00 PM',
    spotsLeft: 3
  },
  {
    id: 'metcon-rush',
    name: 'METCON RUSH',
    category: 'CrossFit',
    duration: 60,
    intensity: 5,
    image: 'https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?auto=format&fit=crop&q=80&w=800',
    description: 'Functional fitness combinations tracking your WOD (Workout of the Day) on the community board.',
    fullDescription: 'High-intensity functional movements designed to build complete operational readiness. Metcon Rush challenges every aspect of fitness: cardiovascular endurance, stamina, strength, flexibility, power, speed, coordination, agility, balance, and accuracy. Expect gymnastics, Olympic lifting reps, rowing intervals, and competitive chalk-dusted workouts that push you to your absolute boundaries.',
    trainerName: 'Alex "The Beast" Chen',
    trainerPhoto: 'https://images.unsplash.com/photo-1567013127542-490d757e51fc?auto=format&fit=crop&q=80&w=800',
    scheduleTime: 'Mon, Fri • 05:00 PM | Sat • 08:30 AM',
    spotsLeft: 5
  },
  {
    id: 'spin-thunder',
    name: 'SPIN THUNDER',
    category: 'Indoor Cycling',
    duration: 45,
    intensity: 4,
    image: 'https://images.unsplash.com/photo-1518310383802-640c2de311b2?auto=format&fit=crop&q=80&w=800',
    description: 'High-RPM cadence drills, steep mountain climbs, and full-throttle sprints styled to dynamic beats.',
    fullDescription: 'A sensory-driven cardiovascular experience. Ride through simulated intense terrains, heavy mountain gear resistances, and rapid flat-road speed sprints. Synced perfectly to an immersive, thunderous bass-heavy sound system and flashing dynamic stage lighting. Track your performance, watt output, and caloric burn in real time.',
    trainerName: 'Elena Rodriguez',
    trainerPhoto: 'https://images.unsplash.com/photo-1548690312-e3b507d8c110?auto=format&fit=crop&q=80&w=800',
    scheduleTime: 'Wed • 06:00 AM & 05:30 PM',
    spotsLeft: 10
  },
  {
    id: 'mobility-pro',
    name: 'MOBILITY PRO',
    category: 'Recovery',
    duration: 60,
    intensity: 1,
    image: 'https://images.unsplash.com/photo-1600881333168-2ef49b341f30?auto=format&fit=crop&q=80&w=800',
    description: 'Dedicated active recovery, tissue decompression, foam rolling, and joint flossing sessions.',
    fullDescription: 'Recovery is where muscle is built. Mobility Pro is an injury-prevention class focused on myofascial release, trigger point therapy, band-assisted joint flossing, and passive static stretching. Highly recommended for heavy lifters, combat athletes, and corporate workers suffering from tight lower backs, shoulder impingements, or stiff ankles.',
    trainerName: 'Sariah Johnson',
    trainerPhoto: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&q=80&w=800',
    scheduleTime: 'Fri • 04:00 PM | Sat • 11:30 AM',
    spotsLeft: 15
  }
];

export const trainers: Trainer[] = [
  {
    id: 'alex-chen',
    name: 'Alex "The Beast" Chen',
    nickname: 'THE BEAST',
    specialty: 'Strength & Conditioning',
    experience: 12,
    certifications: ['NSCA-CSCS (Certified Strength & Conditioning Specialist)', 'CrossFit Level 3 Coach', 'USAW Olympic Weightlifting Coach'],
    photo: 'https://images.unsplash.com/photo-1567013127542-490d757e51fc?auto=format&fit=crop&q=80&w=800',
    bio: 'Former competitive decathlete and weightlifter with 12+ years of body redesign experience. Alex specialized in functional hypertrophy, fat mobilization, and explosive performance coaching. Known for high energy, intense motivational methods, and scientific training parameters.',
    socialLinks: {
      instagram: 'https://instagram.com/alex_thebeast_chen',
      youtube: 'https://youtube.com/alexchen_fitness',
      tiktok: 'https://tiktok.com/@beast_chen_training'
    },
    availability: ['Mon: 07:00 AM - 12:00 PM, 04:00 PM - 08:00 PM', 'Wed: 07:00 AM - 12:00 PM, 04:00 PM - 08:00 PM', 'Fri: 07:00 AM - 12:00 PM, 04:00 PM - 08:00 PM']
  },
  {
    id: 'sariah-johnson',
    name: 'Sariah Johnson',
    nickname: 'THE FLOW ALCHEMIST',
    specialty: 'Yoga & Mobility',
    experience: 8,
    certifications: ['E-RYT 500 (Experienced Registered Yoga Teacher)', 'FRCms (Functional Range Conditioning Specialist)', 'Precision Nutrition L1'],
    photo: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&q=80&w=800',
    bio: 'Sariah blends functional anatomy, joint capsule health, and traditional Vinyasa systems into a mobility practice that restores body flow. She has worked with professional sports players, bodybuilders, and desk-bound workers to restore natural posture, improve active flexibility, and calm the stress response.',
    socialLinks: {
      instagram: 'https://instagram.com/sariah_flow',
      youtube: 'https://youtube.com/sariah_yoga_mobility'
    },
    availability: ['Tue: 08:00 AM - 02:00 PM', 'Thu: 08:00 AM - 02:00 PM', 'Sat: 09:00 AM - 01:00 PM']
  },
  {
    id: 'marcus-williams',
    name: 'Marcus "Iron" Williams',
    nickname: 'THE POWER ARCHITECT',
    specialty: 'Powerlifting',
    experience: 15,
    certifications: ['USAW L2 Weightlifting Coach', 'USAPL National Coach', 'FMS (Functional Movement Screen) L1'],
    photo: 'https://images.unsplash.com/photo-1507398941214-572c25f4b1dc?auto=format&fit=crop&q=80&w=800',
    bio: 'With an 850 lb raw deadlift and 15 years as an active powerlifting competitor, Marcus knows the true physics of steel. He works on nervous system priming, barbell kinematics, bracing, and specific power blocks. If your goal is to set a raw PR, Marcus is the master developer.',
    socialLinks: {
      instagram: 'https://instagram.com/marcus_iron_williams',
      youtube: 'https://youtube.com/iron_archives'
    },
    availability: ['Tue: 02:00 PM - 08:00 PM', 'Thu: 02:00 PM - 08:00 PM', 'Sat: 10:00 AM - 04:00 PM']
  },
  {
    id: 'elena-rodriguez',
    name: 'Elena Rodriguez',
    nickname: 'THE METABOLIC ENGINER',
    specialty: 'HIIT & Cardio',
    experience: 6,
    certifications: ['NASM-PES (Performance Enhancement Specialist)', 'ACE Certified Personal Trainer', 'Schwinn Spin Instructor Certification'],
    photo: 'https://images.unsplash.com/photo-1548690312-e3b507d8c110?auto=format&fit=crop&q=80&w=800',
    bio: 'Elena specializes in rapid body recombination and cardio conditioning. Her background in track-and-field informs her high-velocity training style. She blends circuit design, interval parameters, and active breathing loops to strip fat while preserving hard-earned muscular tissue.',
    socialLinks: {
      instagram: 'https://instagram.com/elena_fast_fit',
      tiktok: 'https://tiktok.com/@elena_rodriguez_hiit'
    },
    availability: ['Mon: 06:00 AM - 11:00 AM', 'Wed: 06:00 AM - 11:00 AM', 'Thu: 04:00 PM - 08:00 PM', 'Fri: 06:00 AM - 11:00 AM']
  },
  {
    id: 'james-park',
    name: 'James "Knockout" Park',
    nickname: 'KNOCKOUT',
    specialty: 'Boxing & MMA',
    experience: 10,
    certifications: ['USA Boxing Coach Certification', 'Brazilian Jiu-Jitsu Black Belt', 'NASM Certified Personal Trainer'],
    photo: 'https://images.unsplash.com/photo-1599058917212-d750089bc07e?auto=format&fit=crop&q=80&w=800',
    bio: 'James is a former professional MMA fighter with 18 pro fights under his belt. He teaches boxing geometry, striking velocities, and self-defense concepts. He bridges fighter-grade core structures, dynamic agility, and mental toughness into a training program for civilians and pros alike.',
    socialLinks: {
      instagram: 'https://instagram.com/james_knockout_park',
      youtube: 'https://youtube.com/knockout_mma_academy'
    },
    availability: ['Mon: 04:00 PM - 09:00 PM', 'Wed: 04:00 PM - 09:00 PM', 'Fri: 04:00 PM - 09:00 PM', 'Sat: 08:00 AM - 12:00 PM']
  },
  {
    id: 'nia-thompson',
    name: 'Nia Thompson',
    nickname: 'THE BIO-CHEMIST',
    specialty: 'Nutrition & Wellness',
    experience: 9,
    certifications: ['RD (Registered Dietitian)', 'CISSN (Certified Sports Nutritionist)', 'NASM Certified Personal Trainer'],
    photo: 'https://images.unsplash.com/photo-1594381898411-846e7d193883?auto=format&fit=crop&q=80&w=800',
    bio: 'Nia understands that a masterpiece is carved in the kitchen. She combines evidence-based sports dietetics, gut-microbiome optimization, and custom macronutrient calculations to fuel energy, balance hormones, and maximize fat depletion without starving the athlete.',
    socialLinks: {
      instagram: 'https://instagram.com/nia_thompson_rd',
      youtube: 'https://youtube.com/nutrition_by_nia'
    },
    availability: ['Tue: 09:00 AM - 05:00 PM', 'Wed: 09:00 AM - 05:00 PM', 'Thu: 09:00 AM - 05:00 PM']
  }
];

export const pricingPlans: PricingPlan[] = [
  {
    id: 'starter',
    name: 'STARTER',
    priceMonthly: 29,
    priceYearly: 279,
    accent: '#00E5FF',
    accentClass: 'text-brand-cyan border-brand-cyan bg-brand-cyan/10 hover:bg-brand-cyan/20',
    features: [
      'Full gym access during operating hours (5AM - 11PM)',
      '2 premium group classes per week of your choice',
      'Locker room, hot shower, and steam access',
      'Basic APEX mobile app tracking features',
      'Standard email and community support'
    ]
  },
  {
    id: 'warrior',
    name: 'WARRIOR',
    priceMonthly: 59,
    priceYearly: 567,
    accent: '#FFC107',
    accentClass: 'text-brand-gold border-brand-gold bg-brand-gold/10 hover:bg-brand-gold/20',
    features: [
      'Everything in the STARTER plan',
      'Unlimited group classes (All 8 core styles)',
      '2 personal training session blocks per month',
      'Monthly bio-impedance nutrition consultation',
      'Sauna, recovery ice bath, and zone access',
      'Priority 48-hour advanced class booking',
      '2 complimentary guest passes per month'
    ],
    isFeatured: true,
    badgeText: 'MOST POPULAR'
  },
  {
    id: 'legend',
    name: 'LEGEND',
    priceMonthly: 99,
    priceYearly: 950,
    accent: '#FF5722',
    accentClass: 'text-brand-orange border-brand-orange bg-brand-orange/10 hover:bg-brand-orange/20',
    features: [
      'Everything in the WARRIOR plan',
      'Unlimited personal coaching with any architect',
      '24/7 keycard facility access',
      'Private reserved premium wood locker with built-in charger',
      'Complimentary APEX elite sports apparel pack (yearly)',
      '4 complimentary guest passes per month',
      'VIP lounge access & private networking events',
      '24/7 dedicated app support chat line'
    ]
  }
];

export const scheduleBlocks: ScheduleBlock[] = [
  // Mon
  { id: 's1', className: 'SPIN THUNDER', category: 'Cardio', trainerName: 'Elena Rodriguez', day: 'Mon', startTime: '06:00', endTime: '06:45', spotsRemaining: 4, intensity: 4, color: '#FF5722' },
  { id: 's2', className: 'IRON PUMP', category: 'Strength', trainerName: 'Alex "The Beast" Chen', day: 'Mon', startTime: '08:00', endTime: '09:00', spotsRemaining: 2, intensity: 5, color: '#00E5FF' },
  { id: 's3', className: 'METCON RUSH', category: 'CrossFit', trainerName: 'Alex "The Beast" Chen', day: 'Mon', startTime: '17:00', endTime: '18:00', spotsRemaining: 5, intensity: 5, color: '#9C27B0' },
  { id: 's4', className: 'COMBAT ELITE', category: 'Combat', trainerName: 'James "Knockout" Park', day: 'Mon', startTime: '19:00', endTime: '20:00', spotsRemaining: 6, intensity: 4, color: '#FF1744' },

  // Tue
  { id: 's5', className: 'HELLFIRE HIIT', category: 'Cardio', trainerName: 'Elena Rodriguez', day: 'Tue', startTime: '07:00', endTime: '07:45', spotsRemaining: 7, intensity: 5, color: '#FF5722' },
  { id: 's6', className: 'ZEN FLOW', category: 'Yoga', trainerName: 'Sariah Johnson', day: 'Tue', startTime: '08:30', endTime: '09:45', spotsRemaining: 12, intensity: 2, color: '#00E676' },
  { id: 's7', className: 'POWER LIFT', category: 'Strength', trainerName: 'Marcus "Iron" Williams', day: 'Tue', startTime: '16:00', endTime: '17:30', spotsRemaining: 3, intensity: 5, color: '#00E5FF' },

  // Wed
  { id: 's8', className: 'SPIN THUNDER', category: 'Cardio', trainerName: 'Elena Rodriguez', day: 'Wed', startTime: '06:00', endTime: '06:45', spotsRemaining: 10, intensity: 4, color: '#FF5722' },
  { id: 's9', className: 'IRON PUMP', category: 'Strength', trainerName: 'Alex "The Beast" Chen', day: 'Wed', startTime: '08:00', endTime: '09:00', spotsRemaining: 5, intensity: 5, color: '#00E5FF' },
  { id: 's10', className: 'SPIN THUNDER', category: 'Cardio', trainerName: 'Elena Rodriguez', day: 'Wed', startTime: '17:30', endTime: '18:15', spotsRemaining: 8, intensity: 4, color: '#FF5722' },
  { id: 's11', className: 'COMBAT ELITE', category: 'Combat', trainerName: 'James "Knockout" Park', day: 'Wed', startTime: '19:00', endTime: '20:00', spotsRemaining: 3, intensity: 4, color: '#FF1744' },

  // Thu
  { id: 's12', className: 'HELLFIRE HIIT', category: 'Cardio', trainerName: 'Elena Rodriguez', day: 'Thu', startTime: '07:00', endTime: '07:45', spotsRemaining: 8, intensity: 5, color: '#FF5722' },
  { id: 's13', className: 'ZEN FLOW', category: 'Yoga', trainerName: 'Sariah Johnson', day: 'Thu', startTime: '08:30', endTime: '09:45', spotsRemaining: 11, intensity: 2, color: '#00E676' },
  { id: 's14', className: 'POWER LIFT', category: 'Strength', trainerName: 'Marcus "Iron" Williams', day: 'Thu', startTime: '16:00', endTime: '17:30', spotsRemaining: 1, intensity: 5, color: '#00E5FF' },

  // Fri
  { id: 's15', className: 'IRON PUMP', category: 'Strength', trainerName: 'Alex "The Beast" Chen', day: 'Fri', startTime: '08:00', endTime: '09:00', spotsRemaining: 4, intensity: 5, color: '#00E5FF' },
  { id: 's16', className: 'MOBILITY PRO', category: 'Recovery', trainerName: 'Sariah Johnson', day: 'Fri', startTime: '16:00', endTime: '17:00', spotsRemaining: 15, intensity: 1, color: '#9C27B0' },
  { id: 's17', className: 'METCON RUSH', category: 'CrossFit', trainerName: 'Alex "The Beast" Chen', day: 'Fri', startTime: '17:00', endTime: '18:00', spotsRemaining: 4, intensity: 5, color: '#9C27B0' },

  // Sat
  { id: 's18', className: 'METCON RUSH', category: 'CrossFit', trainerName: 'Alex "The Beast" Chen', day: 'Sat', startTime: '08:30', endTime: '09:30', spotsRemaining: 6, intensity: 5, color: '#9C27B0' },
  { id: 's19', className: 'COMBAT ELITE', category: 'Combat', trainerName: 'James "Knockout" Park', day: 'Sat', startTime: '10:00', endTime: '11:00', spotsRemaining: 8, intensity: 4, color: '#FF1744' },
  { id: 's20', className: 'MOBILITY PRO', category: 'Recovery', trainerName: 'Sariah Johnson', day: 'Sat', startTime: '11:30', endTime: '12:30', spotsRemaining: 14, intensity: 1, color: '#9C27B0' },
  { id: 's21', className: 'POWER LIFT', category: 'Strength', trainerName: 'Marcus "Iron" Williams', day: 'Sat', startTime: '16:00', endTime: '17:30', spotsRemaining: 3, intensity: 5, color: '#00E5FF' },

  // Sun
  { id: 's22', className: 'ZEN FLOW', category: 'Yoga', trainerName: 'Sariah Johnson', day: 'Sun', startTime: '09:00', endTime: '10:15', spotsRemaining: 14, intensity: 2, color: '#00E676' }
];

export const transformations: Transformation[] = [
  {
    id: 't1',
    name: 'David Vance',
    age: 34,
    program: 'IRON PUMP & POWER LIFT',
    beforeImage: 'https://images.unsplash.com/photo-1505230833353-c97a7a18f2fc?auto=format&fit=crop&q=80&w=400',
    afterImage: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&q=80&w=400',
    stat: 'Lost 32 lbs',
    statLabel: 'Gain 18 lbs muscle, Lift total +240 lbs',
    quote: '"APEX is a sanctuary of focus. The structure of Iron Pump rebuilt my physique, and the heavy coaching under Marcus gave me a 500 lbs deadlift. Best team in the country, period."',
    storyTimeline: {
      start: 'Sedentary, suffering from systemic joint fatigue and high cholesterol, weighing 215 lbs with a bench press of only 135 lbs.',
      milestone: 'Month 3: Rebuilt fundamental hinge movements, dropped 15 lbs of visceral fat, and bench press increased to 225 lbs.',
      current: 'After 12 months: Transformed to 183 lbs lean, benching 275 lbs, deadlifting 505 lbs, and blood metrics at absolute optimal athlete levels.'
    }
  },
  {
    id: 't2',
    name: 'Sarah Jenkins',
    age: 28,
    program: 'HELLFIRE HIIT & NUTRITION HUB',
    beforeImage: 'https://images.unsplash.com/photo-1517963879433-6ad2b056d712?auto=format&fit=crop&q=80&w=400',
    afterImage: 'https://images.unsplash.com/photo-1574680096145-d05b474e2155?auto=format&fit=crop&q=80&w=400',
    stat: 'Lost 41 lbs',
    statLabel: 'Body fat 34% to 19%, Resting HR -15bpm',
    quote: '"The combination of Elena’s metabolic conditioning and Nia’s biochemistry nutrition maps changed my chemistry completely. I did not just lose weight; I became an engine."',
    storyTimeline: {
      start: 'Weighing 180 lbs, struggling with severe metabolic deceleration, brain fog, and unable to run a single mile without stopping.',
      milestone: 'Month 2: Dropped 18 lbs, running 3 miles effortlessly, metabolic afterburn in full effect with balanced hormonal feedback.',
      current: 'After 8 months: Weighing 139 lbs, body fat down by 15%, resting heart rate at a highly efficient 52 bpm, and soaring daily energy.'
    }
  }
];

export const testimonials: Testimonial[] = [
  {
    id: 'test1',
    name: 'Damien Mercer',
    quote: 'The environment here is unlike any corporate gym. It has a high-energy intensity that demands your absolute best. The trainers are highly elite and have massive competitive experience.',
    rating: 5,
    photo: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=200',
    transformation: 'Gained 22 lbs of muscle'
  },
  {
    id: 'test2',
    name: 'Michelle Alvarez',
    quote: 'Zen Flow combined with heavy squatting under Marcus has completely resolved my chronic lower back issues. I have active joint ranges I did not even possess in my early twenties.',
    rating: 5,
    photo: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200',
    transformation: 'Healed chronic lower back pain'
  },
  {
    id: 'test3',
    name: 'Jonathan Reynolds',
    quote: 'Combat Elite classes gave me boxing footwork and endurance patterns that completely changed my active cardiovascular limits. James Park is a master teacher with incredible fight detail.',
    rating: 5,
    photo: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200',
    transformation: 'Improved cardio limits'
  },
  {
    id: 'test4',
    name: 'Rebecca Taylor',
    quote: 'Nia Thompson’s sports sports dietetics programs took my performance to another level. I am eating more food than before, sleeping 10 times better, and my body fat continues to decline.',
    rating: 5,
    photo: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=200',
    transformation: 'Lost 25 lbs of fat'
  },
  {
    id: 'test5',
    name: 'Lucas Kincaid',
    quote: 'Metcon Rush is an absolute war, and the whiteboard tracking keeps me completely accountable. I am cleaner, faster, and stronger than I have ever been in my life.',
    rating: 5,
    photo: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=200',
    transformation: 'Completed first competitive CF open'
  }
];

export const blogPosts: BlogPost[] = [
  {
    id: 'b1',
    title: 'THE CHRONIC ADAPTATION: UNDERSTANDING PROGRESSIVE OVERLOAD MECHANICS',
    excerpt: 'Deep dive into the neural and mechanical pathways of muscle fibers under strategic compound tension.',
    content: 'Muscle hypertrophy is not merely a product of sweat — it is a biological reaction to targeted mechanical tension, muscle damage, and metabolic fatigue. To trigger chronic muscular adaptations, your nervous system must experience mechanical stressors beyond its comfortable limits. This article unpacks the precise rate of weekly load progression, neuromuscular recruitment, satellite cell activation, and how to program dynamic deload weeks to bypass stagnation.',
    category: 'Training',
    readTime: 6,
    image: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&q=80&w=800',
    date: 'June 18, 2026',
    author: 'Alex Chen'
  },
  {
    id: 'b2',
    title: 'THE MACRONUTRIENT RATIO FOR ATHLETIC GLYCOGEN RE-SYNTHESIS',
    excerpt: 'How to calculate your insulin sensitivity and carb-load thresholds to fuel maximum mitochondrial power.',
    content: 'Many athletes severely sabotage their workout recovery by restricting critical clean carbohydrates out of fat-loss paranoia. We explain the complete biochemistry of muscle glycogen re-synthesis, insulin-mediated amino acid cellular uptake, and how to structure strategic pre/post workout meals. Learn how to calculate your individual carbohydrate tolerance coefficient to sustain peak ATP output during heavy high-volume multi-joint lifting sessions.',
    category: 'Nutrition',
    readTime: 5,
    image: 'https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&q=80&w=800',
    date: 'June 22, 2026',
    author: 'Nia Thompson'
  },
  {
    id: 'b3',
    title: 'NEURAL SYSTEM RESET: DECOMPRESSING THE SYMPATHETIC DRIVE',
    excerpt: 'The science of myofascial release, hot/cold contrast loops, and deep-breathing restorative mechanics.',
    content: 'Overtraining is almost always neural rather than muscular. In our ultra-stressed society, athletes remain stuck in a chronic sympathetic ("fight-or-flight") neurological state, which elevates toxic cortisol levels, inhibits deep protein synthesis, and breaks down high-quality sleep cycles. By combining active trigger point compression, foam rolling, and specific joint flossing, you can reset your nervous system into restorative parasympathetic dominance.',
    category: 'Recovery',
    readTime: 7,
    image: 'https://images.unsplash.com/photo-1600881333168-2ef49b341f30?auto=format&fit=crop&q=80&w=800',
    date: 'June 24, 2026',
    author: 'Sariah Johnson'
  },
  {
    id: 'b4',
    title: 'THE COGNITIVE BRACE: MENTAL TOUGHNESS ON THE PLATFORM',
    excerpt: 'How elite lifters utilize mental mapping, visual feedback, and intentional adrenaline triggers.',
    content: 'Before a single muscle fiber contracts to lift a heavy load, the battle is won or lost in the motor cortex. High-level lifting requires intense cognitive focus, dynamic body bracing, and intentional mental mapping. Learn how to channel controlled anger, quiet the self-doubt pathways in the prefrontal cortex, and use visual anchoring to stabilize your body under maximum barbell pressure.',
    category: 'Mindset',
    readTime: 5,
    image: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&q=80&w=800',
    date: 'June 20, 2026',
    author: 'Marcus Williams'
  }
];
