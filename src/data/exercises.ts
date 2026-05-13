import type { Exercise } from '../types'

export const EXERCISES: Exercise[] = [
  // ─── PULL ─────────────────────────────────────────────────────────────────
  {
    id: 'assisted-pullup',
    name: 'Pull-Ups / Assisted Pull-Ups',
    workoutType: 'pull',
    muscleGroup: 'Lats, Biceps, Rear Delts',
    animationType: 'pullup',
    hasPlanetFitness: true,
    planetFitnessNote:
      'Available via the Assisted Pull-Up/Dip machine. No free-hanging pull-up bar at most locations — use the machine with counterweight set to your bodyweight minus target resistance.',
    instructions: [
      'Grip the bar just outside shoulder width, palms facing away (overhand).',
      'Hang with arms fully extended and shoulders slightly engaged — don\'t shrug.',
      'Pull your elbows down toward your hips, driving your chest up to the bar.',
      'Lower with control over 2-3 seconds. Do not let the weight crash down.',
      'For assisted: set the counterweight so the last rep is genuinely hard.',
    ],
    formCues: [
      'Chest to bar, not chin over bar',
      'Elbows to your back pockets',
      'Shoulders down and back at the top',
      'Full dead hang at the bottom',
    ],
  },
  {
    id: 'lat-pulldown',
    name: 'Lat Pulldown',
    workoutType: 'pull',
    muscleGroup: 'Lats, Biceps, Teres Major',
    animationType: 'latPulldown',
    hasPlanetFitness: true,
    planetFitnessNote:
      'Available at all Planet Fitness locations — dedicated lat pulldown machine in the cable section.',
    instructions: [
      'Grip the bar wider than shoulder width, thumbs wrapped around the bar.',
      'Lean back slightly (about 15 degrees) and brace your core.',
      'Pull the bar to your upper chest by driving elbows straight down.',
      'Squeeze your lats hard at the bottom, then let the bar rise under control.',
      'Full stretch at the top — let your shoulder blades elevate slightly.',
    ],
    formCues: [
      'Drive elbows to hips, not just bend arms',
      'Keep chest tall throughout the rep',
      'Slight lean back — not a full lay-back',
      'Bar to upper chest, not behind neck',
    ],
  },
  {
    id: 'seated-cable-row',
    name: 'Wide Grip Seated Cable Row',
    workoutType: 'pull',
    muscleGroup: 'Mid Back, Lats, Rear Delts, Biceps',
    animationType: 'seatedRow',
    hasPlanetFitness: true,
    planetFitnessNote:
      'Available at all Planet Fitness locations. Use the low cable row station with a wide grip bar attachment. The wide grip shifts emphasis from mid-back to the outer lats and rear delts.',
    instructions: [
      'Sit with feet braced on the platform and a slight bend in the knees.',
      'Hold the wide bar with an overhand grip, arms fully extended.',
      'Initiate by retracting your shoulder blades — row from the back, not the arms.',
      'Pull the bar to your lower sternum while keeping your torso upright.',
      'Pause and squeeze, then extend arms with control. Keep the cable taut.',
    ],
    formCues: [
      'Shoulder blades go back and together',
      'Torso stays upright — no swinging',
      'Elbows flare slightly wider on wide grip',
      'Full arm extension at the end of each rep',
    ],
  },
  {
    id: 'face-pull',
    name: 'Face Pull',
    workoutType: 'pull',
    muscleGroup: 'Rear Delts, Rotator Cuff, Upper Traps',
    animationType: 'facePull',
    hasPlanetFitness: true,
    planetFitnessNote:
      'Available at all Planet Fitness locations. Use the cable machine set to upper chest height with the rope attachment. This is one of the best shoulder health exercises you can do.',
    instructions: [
      'Set the cable to slightly above head height. Attach the rope.',
      'Grab the rope with thumbs facing you, step back to create tension.',
      'Pull the rope toward your face by leading with your elbows outward and up.',
      'Finish with hands near your ears, palms facing forward, elbows high.',
      'Slowly return with control. Keep the weight lighter — this is a health exercise.',
    ],
    formCues: [
      'Elbows high and flared out — above shoulder height',
      'External rotation at the top, thumbs back',
      'Go lighter than you think: 15-20 rep range',
      'Never let your head jut forward to meet the rope',
    ],
  },
  {
    id: 'hammer-curl',
    name: 'Standing Hammer Curl',
    workoutType: 'pull',
    muscleGroup: 'Brachialis, Biceps, Brachioradialis',
    animationType: 'curl',
    hasPlanetFitness: true,
    planetFitnessNote:
      'Available at all Planet Fitness locations. Grab dumbbells from the dumbbell rack — the neutral grip of hammer curls hits the brachialis under the bicep, adding thickness to the upper arm.',
    instructions: [
      'Stand with dumbbells at your sides, palms facing your thighs (neutral grip).',
      'Without rotating your wrist, curl both dumbbells up toward your shoulders.',
      'Keep your elbows pinned at your sides throughout the movement.',
      'Squeeze at the top for a full second, then lower with control over 2-3 seconds.',
      'Alternate arms or do both together — both work well.',
    ],
    formCues: [
      'Wrists stay neutral the entire rep — no supination',
      'Elbows stay at your sides, not swinging forward',
      'Squeeze hard at the top before lowering',
      'Slow on the way down — most growth happens here',
    ],
  },
  {
    id: 'wrist-curl',
    name: 'Seated DB Wrist Curl + Reverse Wrist Curl',
    workoutType: 'pull',
    muscleGroup: 'Forearm Flexors, Forearm Extensors',
    animationType: 'wristCurl',
    hasPlanetFitness: true,
    planetFitnessNote:
      'Available at all Planet Fitness locations. Sit on a bench and use light dumbbells — forearms are often undertrained and respond well to high reps. Do wrist curls first, then reverse wrist curls as a superset.',
    instructions: [
      'Sit on a bench, forearms resting on thighs with wrists over the knees.',
      'Wrist curl: palms up, lower dumbbells by opening your fingers, then curl up.',
      'Reverse wrist curl: palms down, lift the back of your hand toward your forearm.',
      'Use a full range of motion — let the dumbbell roll to your fingertips on wrist curls.',
      'These are isolation movements: use light weight, high reps (15-20+).',
    ],
    formCues: [
      'Forearms stay flat on thighs throughout',
      'Only your wrists move — no elbow or shoulder involvement',
      'Full ROM: open fingers at the bottom on wrist curls',
      'Go light enough to feel the forearm working, not just gripping',
    ],
  },
  // ─── LEGS ─────────────────────────────────────────────────────────────────
  {
    id: 'leg-press',
    name: 'Leg Press',
    workoutType: 'legs',
    muscleGroup: 'Quads, Glutes, Hamstrings',
    animationType: 'legPress',
    hasPlanetFitness: true,
    planetFitnessNote:
      'Available at all Planet Fitness locations. The leg press machine is typically in the selectorized strength section — one of the heavier machines they carry.',
    instructions: [
      'Set the seat so your knees form a 90-degree angle with feet on the platform.',
      'Place feet shoulder-width apart, slightly above the center of the platform.',
      'Release the safety handles and lower the sled until knees reach 90 degrees.',
      'Press through your heels to full extension — do not lock out completely.',
      'Keep your lower back pressed into the seat; do not let it round at the bottom.',
    ],
    formCues: [
      'Feet slightly higher = more glutes. Lower = more quads',
      'Push through your heels, not your toes',
      'Do not let your lower back peel off the seat',
      'A slight knee flare outward is fine — do not let knees cave in',
    ],
  },
  {
    id: 'leg-extension',
    name: 'Leg Extension',
    workoutType: 'legs',
    muscleGroup: 'Quadriceps',
    animationType: 'legExtension',
    hasPlanetFitness: true,
    planetFitnessNote:
      'Available at all Planet Fitness locations. The leg extension machine isolates the quads and is typically near the leg press. Adjust the back pad so your knees align with the machine\'s pivot point.',
    instructions: [
      'Adjust the pad so it sits just above your ankles, not on your shins.',
      'Sit with your back flat against the pad and knees aligned with the pivot.',
      'Extend your legs to near-full extension, squeezing quads hard at the top.',
      'Hold the peak contraction for 1-2 seconds before lowering slowly.',
      'Lower with control over 3 seconds — the eccentric is where quads grow.',
    ],
    formCues: [
      'Toes slightly pointed up at the top for better quad squeeze',
      'Do not swing momentum — let the quads do the work',
      'Hold the top contraction — don\'t just bounce through the range',
      'Lower slowly: 3-second descent on every rep',
    ],
  },
  {
    id: 'calf-raise',
    name: 'Calf Raise',
    workoutType: 'legs',
    muscleGroup: 'Gastrocnemius, Soleus',
    animationType: 'calfRaise',
    hasPlanetFitness: true,
    planetFitnessNote:
      'Available at most Planet Fitness locations — seated calf raise machine is standard equipment. Some locations also have a standing calf raise station. The seated version hits the soleus more; standing hits the gastrocnemius more.',
    instructions: [
      'Sit in the calf raise machine with pads resting on your lower thighs.',
      'Place the balls of your feet on the foot platform, heels hanging off.',
      'Lower heels as far as possible to get a full stretch at the bottom.',
      'Drive up onto your toes as high as possible, squeezing hard at the top.',
      'Pause at the top, then lower slowly. Calves respond to full ROM and high reps.',
    ],
    formCues: [
      'Full stretch at the bottom on every rep — no half reps',
      'Hold the peak squeeze at the top for 1-2 seconds',
      'Calves are notoriously stubborn: high reps (15-20+) and slow tempo',
      'Do not bounce out of the bottom — feel the stretch',
    ],
  },
  {
    id: 'ab-machine',
    name: 'Ab Machine',
    workoutType: 'legs',
    muscleGroup: 'Rectus Abdominis, Obliques',
    animationType: 'abMachine',
    hasPlanetFitness: true,
    planetFitnessNote:
      'Available at all Planet Fitness locations. The ab crunch machine is usually in the selectorized section. It provides resistance through the crunch and is excellent for progressive overload on the core.',
    instructions: [
      'Adjust the seat height so the handles align with your shoulders.',
      'Hold the handles or grip the pads across your chest depending on the machine.',
      'Exhale and contract your abs, crunching your ribcage toward your hips.',
      'Do not pull with your arms — the movement comes entirely from your core.',
      'Slow return to the start — resist the weight, don\'t let it pull you back.',
    ],
    formCues: [
      'Breathe out hard on the way down, breathe in on the way back',
      'Think of pulling your ribcage toward your pelvis — not your head to your knees',
      'Arms are just handles — no pulling',
      'Control the negative as much as the positive',
    ],
  },
  {
    id: 'hanging-knee-raise',
    name: 'Hanging Knee Raise',
    workoutType: 'legs',
    muscleGroup: 'Lower Abs, Hip Flexors, Core',
    animationType: 'hangingKneeRaise',
    hasPlanetFitness: false,
    planetFitnessNote:
      'Not reliably available at Planet Fitness — most locations lack a captain\'s chair or free-hanging pull-up bar. Substitute with: lying knee raises on a flat bench, or the ab crunch machine with a twist.',
    instructions: [
      'Hang from a bar with arms fully extended and shoulders slightly engaged.',
      'Tuck your pelvis slightly — this pre-activates the lower abs.',
      'Raise your knees toward your chest by contracting your abs, not swinging.',
      'Hold at the top for 1-2 seconds, then lower with control.',
      'For more difficulty: straighten legs to a full hanging leg raise.',
    ],
    formCues: [
      'No swinging — the movement should come from your abs',
      'Tuck your pelvis at the bottom before you raise',
      'Pause at the top and squeeze',
      'If gripping fails, use straps so your abs can keep going',
    ],
  },
  // ─── PUSH ─────────────────────────────────────────────────────────────────
  {
    id: 'smith-incline',
    name: 'Smith Machine Incline Press',
    workoutType: 'push',
    muscleGroup: 'Upper Chest, Front Delts, Triceps',
    animationType: 'inclinePress',
    hasPlanetFitness: true,
    planetFitnessNote:
      'Available at all Planet Fitness locations. PF does not carry free-weight barbell benches — the Smith machine is the primary pressing option. Set an adjustable bench to 30-45 degrees inside the Smith. The fixed bar path actually makes incline pressing safer to do alone.',
    instructions: [
      'Set the bench to 30-45 degrees inside the Smith machine.',
      'Sit with the bar over your upper chest, hands slightly wider than shoulders.',
      'Unrack, lower the bar to your upper chest with elbows at 45-75 degrees.',
      'Press up and slightly back to the start, full extension but no lockout.',
      'Arch your upper back slightly — this is healthy and increases chest engagement.',
    ],
    formCues: [
      'Bar lands on upper chest (just below collarbone), not mid-chest',
      'Elbows at 45-75 degrees from torso — not flared out 90 degrees',
      'Squeeze your chest at the top, don\'t just lock out your arms',
      'Retract shoulder blades before you unrack',
    ],
  },
  {
    id: 'db-shoulder-press',
    name: 'Dumbbell Shoulder Press',
    workoutType: 'push',
    muscleGroup: 'Front Delts, Side Delts, Triceps',
    animationType: 'shoulderPress',
    hasPlanetFitness: true,
    planetFitnessNote:
      'Available at all Planet Fitness locations. Use an adjustable bench set to 90 degrees. Dumbbells allow a more natural pressing arc than a barbell, reducing shoulder stress.',
    instructions: [
      'Sit upright with back pressed against a 90-degree bench.',
      'Hold dumbbells at ear height, elbows slightly in front of the shoulder plane.',
      'Press the dumbbells up and slightly together — they can touch lightly at the top.',
      'Lower with control until elbows are slightly below shoulder height.',
      'Keep your core tight and avoid excessive arching of your lower back.',
    ],
    formCues: [
      'Elbows slightly forward of your ears — not directly out to the sides',
      'Press in a slight arc inward toward each other at the top',
      'Do not shrug your traps at the top',
      'Lower below parallel to get a full shoulder stretch',
    ],
  },
  {
    id: 'dips',
    name: 'Dips',
    workoutType: 'push',
    muscleGroup: 'Chest, Triceps, Front Delts',
    animationType: 'dips',
    hasPlanetFitness: true,
    planetFitnessNote:
      'Available via the Assisted Pull-Up/Dip machine. Planet Fitness does not have standalone dip bars — use the machine with counterweight assistance. Set a lighter counterweight for more difficulty.',
    instructions: [
      'On the machine: kneel on the pad, grip the handles with arms extended.',
      'Lower your body by bending elbows until your upper arms are parallel to the floor.',
      'Lean slightly forward to engage chest more; stay upright for more triceps.',
      'Press back up to full arm extension, squeezing chest/triceps at the top.',
      'Adjust counterweight: more counterweight = easier. Aim for 8-12 clean reps.',
    ],
    formCues: [
      'Lean forward for chest dips, stay upright for tricep dips',
      'Elbows track slightly back — not flaring out wide',
      'Full lockout at the top',
      'Do not go deeper than parallel — shoulder safety',
    ],
  },
  {
    id: 'lateral-raise',
    name: 'Dumbbell Lateral Raise',
    workoutType: 'push',
    muscleGroup: 'Medial Delts',
    animationType: 'lateralRaise',
    hasPlanetFitness: true,
    planetFitnessNote:
      'Available at all Planet Fitness locations. Use the lightest dumbbells you can — most people go too heavy and trap-shrug the weight up rather than using their medial delt. 10-20 reps with strict form builds more shoulder width than heavy, ugly reps.',
    instructions: [
      'Stand with dumbbells at your sides, slight bend at the elbow.',
      'Raise your arms laterally, leading with your elbows — not your wrists.',
      'Tilt the front of the dumbbell slightly down (like pouring a glass of water).',
      'Stop at shoulder height — going higher shifts load to traps, not delts.',
      'Lower slowly with 3-second descent. This is a light-weight, slow-rep exercise.',
    ],
    formCues: [
      'Lead with your elbows, not your pinkies',
      'Pinky slightly higher than thumb at the top (internal rotation)',
      'Stop at shoulder height — that\'s where the lateral delt loses tension',
      'Slow and controlled beats heavy and sloppy every time',
    ],
  },
  {
    id: 'tricep-pushdown',
    name: 'Tricep Pushdown',
    workoutType: 'push',
    muscleGroup: 'Triceps (all heads)',
    animationType: 'tricepPushdown',
    hasPlanetFitness: true,
    planetFitnessNote:
      'Available at all Planet Fitness locations. Use the cable machine set to the highest position with either a straight bar or rope attachment. The rope allows a slight pronation at the bottom that hits the lateral head harder.',
    instructions: [
      'Set cable to the top, attach rope or straight bar. Stand close to the machine.',
      'Grip with elbows at your sides, forearms parallel to the floor to start.',
      'Push down until arms are fully extended, squeezing triceps hard at the bottom.',
      'With the rope: spread the handles apart at the bottom for a better contraction.',
      'Let the weight rise only to forearms parallel — keeping elbows fixed at sides.',
    ],
    formCues: [
      'Elbows stay pinned at your sides throughout — they do not move',
      'Full lockout at the bottom on every rep',
      'Spread the rope apart at the bottom if using rope attachment',
      'Lean slightly forward — this keeps elbows in and maximizes tricep stretch',
    ],
  },
  // ─── SHARED (AB CRUNCH — appears on all days) ────────────────────────────
  {
    id: 'ab-crunch',
    name: 'Ab Crunch',
    workoutType: 'pull',
    muscleGroup: 'Rectus Abdominis',
    animationType: 'crunch',
    hasPlanetFitness: true,
    planetFitnessNote:
      'Available at all Planet Fitness locations — both as a machine and as a mat exercise. The ab crunch machine adds resistance; bodyweight floor crunches are always available on the stretching mats.',
    instructions: [
      'Lie on your back with knees bent at 90 degrees, feet flat on the floor.',
      'Place fingertips lightly behind your ears — do not pull on your neck.',
      'Exhale and curl your ribcage toward your pelvis — not your head to your knees.',
      'Pause at the top for 1-2 seconds squeezing your abs hard.',
      'Lower slowly under control — do not just drop back to the floor.',
    ],
    formCues: [
      'The movement is your ribcage to your pelvis — a short range of motion',
      'Chin stays tucked — space between chin and chest',
      'Exhale forcefully at the top to increase ab activation',
      'Quality reps beat quantity: 15-20 controlled reps > 50 fast ones',
    ],
  },
]

export const AB_CRUNCH_EXERCISE: Exercise = {
  id: 'ab-crunch-end',
  name: 'Ab Crunch',
  workoutType: 'pull',
  muscleGroup: 'Rectus Abdominis',
  animationType: 'crunch',
  hasPlanetFitness: true,
  planetFitnessNote:
    'Available at all Planet Fitness locations — both as a machine and as a mat exercise. The ab crunch machine adds resistance; bodyweight floor crunches are always available on the stretching mats.',
  instructions: [
    'Lie on your back with knees bent at 90 degrees, feet flat on the floor.',
    'Place fingertips lightly behind your ears — do not pull on your neck.',
    'Exhale and curl your ribcage toward your pelvis — not your head to your knees.',
    'Pause at the top for 1-2 seconds squeezing your abs hard.',
    'Lower slowly under control — do not just drop back to the floor.',
  ],
  formCues: [
    'The movement is your ribcage to your pelvis — a short range of motion',
    'Chin stays tucked — space between chin and chest',
    'Exhale forcefully at the top to increase ab activation',
    'Quality reps beat quantity: 15-20 controlled reps > 50 fast ones',
  ],
}

export const WORKOUT_EXERCISES: Record<string, Exercise[]> = {
  pull: [
    ...EXERCISES.filter((e) => e.workoutType === 'pull' && e.id !== 'ab-crunch'),
    { ...AB_CRUNCH_EXERCISE, id: 'ab-crunch-pull', workoutType: 'pull' },
  ],
  legs: [
    ...EXERCISES.filter((e) => e.workoutType === 'legs'),
    { ...AB_CRUNCH_EXERCISE, id: 'ab-crunch-legs', workoutType: 'legs' },
  ],
  push: [
    ...EXERCISES.filter((e) => e.workoutType === 'push'),
    { ...AB_CRUNCH_EXERCISE, id: 'ab-crunch-push', workoutType: 'push' },
  ],
}

export const WORKOUT_LABELS: Record<string, string> = {
  pull: 'Pull',
  legs: 'Legs',
  push: 'Push',
}

export const ALL_EXERCISE_NAMES: string[] = [
  ...new Set(EXERCISES.map((e) => e.name).concat(['Ab Crunch'])),
]
