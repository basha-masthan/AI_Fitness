import OpenAI from 'openai';

const openai = new OpenAI({
  apiKey: process.env.NEXT_PUBLIC_OPENAI_API_KEY || 'demo-key',
  dangerouslyAllowBrowser: true, // Only for demo purposes
});

export const generateFitnessPlan = async (profile: any) => {
  // Always use mock data for demo purposes to avoid API quota issues
  return generateMockPlan(profile);
};

const generateMockPlan = (profile: any) => {
  const { goal, fitnessLevel, location, dietaryPreferences, stressLevel } = profile;

  // Base workout plans by fitness level
  const workoutPlans = {
    beginner: {
      home: "Day 1: Push-ups 3x8, Squats 3x10, Plank 3x20s\nDay 2: Rest\nDay 3: Wall push-ups 3x10, Chair squats 3x12, Knee plank 3x25s\nDay 4: Rest\nDay 5: Push-ups 3x10, Squats 3x12, Plank 3x30s\nDay 6: Light walking 20 minutes\nDay 7: Rest",
      gym: "Day 1: Leg press 3x10, Chest press machine 3x10, Lat pulldown 3x10\nDay 2: Rest\nDay 3: Leg curl 3x12, Shoulder press machine 3x10, Seated row 3x10\nDay 4: Rest\nDay 5: Leg extension 3x12, Chest fly machine 3x10, Cable row 3x10\nDay 6: Light cardio 20 minutes\nDay 7: Rest",
      outdoor: "Day 1: Bodyweight squats 3x10, Push-ups 3x8, Walking lunges 3x10 each leg\nDay 2: Rest\nDay 3: Step-ups 3x10 each leg, Diamond push-ups 3x8, Plank 3x25s\nDay 4: Rest\nDay 5: Squats 3x12, Push-ups 3x10, Reverse lunges 3x10 each leg\nDay 6: Brisk walking 25 minutes\nDay 7: Rest"
    },
    intermediate: {
      home: "Day 1: Push-ups 4x12, Squats 4x15, Plank 4x45s, Mountain climbers 4x20\nDay 2: Rest\nDay 3: Pull-ups (assisted) 3x8, Lunges 4x12 each leg, Russian twists 4x20\nDay 4: Rest\nDay 5: Push-ups 4x15, Squats 4x20, Plank 4x60s\nDay 6: HIIT: 30s work/30s rest x 10 rounds\nDay 7: Rest",
      gym: "Day 1: Squats 4x10, Bench press 4x10, Deadlifts 3x8, Pull-ups 3x8\nDay 2: Rest\nDay 3: Leg press 4x12, Shoulder press 4x10, Rows 4x10, Dips 3x10\nDay 4: Rest\nDay 5: Lunges 4x12, Incline press 4x10, Pull-ups 4x8\nDay 6: Cardio intervals 30 minutes\nDay 7: Rest",
      outdoor: "Day 1: Burpees 4x10, Squats 4x15, Push-ups 4x12, Sprint intervals 8x30s\nDay 2: Rest\nDay 3: Pull-ups on bar 3x8, Walking lunges 4x20, Plank variations 4x45s\nDay 4: Rest\nDay 5: Squat jumps 4x12, Push-ups 4x15, Mountain climbers 4x30\nDay 6: Running intervals 30 minutes\nDay 7: Rest"
    },
    advanced: {
      home: "Day 1: One-arm push-ups 4x8, Pistol squats 4x6 each leg, Plank 5x90s, Handstand hold 4x30s\nDay 2: Rest\nDay 3: Muscle-ups 3x5, Bulgarian split squats 4x10 each leg, Dragon flags 3x8\nDay 4: Rest\nDay 5: Planche attempts 4x20s, Shrimp squats 4x8 each leg, Front lever 3x15s\nDay 6: HIIT: 45s work/15s rest x 15 rounds\nDay 7: Rest",
      gym: "Day 1: Squats 5x5, Bench press 5x5, Deadlifts 4x5, Pull-ups 4x8\nDay 2: Rest\nDay 3: Front squats 4x8, Overhead press 4x8, Pendlay rows 4x8, Dips 4x10\nDay 4: Rest\nDay 5: Romanian deadlifts 4x8, Incline press 4x8, Pull-ups 5x6\nDay 6: Heavy cardio 45 minutes\nDay 7: Rest",
      outdoor: "Day 1: Burpee box jumps 5x10, Squats 5x15, Push-ups 5x20, Hill sprints 10x30s\nDay 2: Rest\nDay 3: Pull-ups 5x8, Pistol squats 4x8 each leg, Muscle-ups 3x3\nDay 4: Rest\nDay 5: Squat jumps 5x12, Diamond push-ups 5x15, Dragon flags 4x6\nDay 6: Long distance running 60 minutes\nDay 7: Rest"
    }
  };

  // Diet plans based on preferences
  const getDietPlan = () => {
    const hasVeg = dietaryPreferences.includes('Veg');
    const hasNonVeg = dietaryPreferences.includes('Non-Veg');
    const hasVegan = dietaryPreferences.includes('Vegan');
    const hasKeto = dietaryPreferences.includes('Keto');

    if (hasVegan) {
      return "Breakfast: Overnight oats with almond milk, chia seeds, berries, and nuts\nLunch: Quinoa salad with chickpeas, avocado, cucumber, tomatoes, and tahini dressing\nDinner: Stir-fried tofu with broccoli, bell peppers, brown rice, and soy sauce\nSnacks: Apple with almond butter, carrot sticks with hummus";
    } else if (hasVeg && !hasNonVeg) {
      return "Breakfast: Greek yogurt with honey, granola, and mixed berries\nLunch: Vegetable stir-fry with paneer, brown rice, and yogurt raita\nDinner: Vegetable biryani with raita and boiled eggs\nSnacks: Cheese sandwich on whole grain bread, fruit salad with yogurt";
    } else if (hasKeto) {
      return "Breakfast: Avocado and eggs with bacon, coffee with heavy cream\nLunch: Grilled chicken salad with olive oil dressing, cheese\nDinner: Salmon with asparagus and cauliflower rice\nSnacks: Cheese sticks, almonds, pork rinds";
    } else {
      // Default mixed diet
      return "Breakfast: Oatmeal with fruits and nuts\nLunch: Grilled chicken salad with mixed vegetables\nDinner: Fish with quinoa and steamed vegetables\nSnacks: Greek yogurt with berries, mixed nuts";
    }
  };

  const workout = workoutPlans[fitnessLevel as keyof typeof workoutPlans]?.[location as keyof typeof workoutPlans.beginner] || workoutPlans.beginner.home;
  const diet = getDietPlan();

  const tips = `Stay hydrated, get 7-8 hours sleep, maintain proper form during exercises. ${
    stressLevel > 7 ? 'Incorporate meditation or deep breathing to manage stress.' :
    stressLevel > 5 ? 'Consider light stretching or yoga for stress relief.' :
    'Keep a consistent routine for best results.'
  } Focus on progressive overload and listen to your body.`;

  const motivation = goal === 'weight-loss' ? 'Every step counts on your journey to a healthier you!' :
                    goal === 'muscle-gain' ? 'Consistency builds champions!' :
                    goal === 'endurance' ? 'Push through the burn, greatness awaits!' :
                    'Your body can do it, believe in yourself!';

  return { workout, diet, tips, motivation };
};

export const generateMotivationQuote = async () => {
  const response = await openai.chat.completions.create({
    model: 'gpt-3.5-turbo',
    messages: [{ role: 'user', content: 'Generate a short motivational quote for fitness' }],
    max_tokens: 50,
  });

  return response.choices[0].message.content || 'Stay strong!';
};

export const generateImage = async (prompt: string) => {
  // Check if API key is available
  const apiKey = process.env.NEXT_PUBLIC_OPENAI_API_KEY;
  if (!apiKey || apiKey === 'demo-key') {
    // Return a placeholder image URL for demo purposes
    const demoImages: {[key: string]: string} = {
      'Push-ups': 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=300&fit=crop',
      'Grilled chicken salad': 'https://images.unsplash.com/photo-1546793665-c74683f339c1?w=400&h=300&fit=crop',
      'Squats': 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=300&fit=crop',
      'Plank': 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=300&fit=crop',
      'Pull-ups': 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=300&fit=crop',
      'Lunges': 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=300&fit=crop',
      'Mountain climbers': 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=300&fit=crop',
      'Oatmeal with fruits': 'https://images.unsplash.com/photo-1497888329096-51c27beff665?w=400&h=300&fit=crop',
      'Fish with vegetables': 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=400&h=300&fit=crop',
      'Nuts and yogurt': 'https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=400&h=300&fit=crop',
    };

    // Find a matching demo image or return a default fitness image
    const matchingImage = Object.keys(demoImages).find(key =>
      prompt.toLowerCase().includes(key.toLowerCase())
    );

    return matchingImage ? demoImages[matchingImage] :
           'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=300&fit=crop';
  }

  try {
    const response = await openai.images.generate({
      model: 'dall-e-3',
      prompt: `Realistic, high-quality image of ${prompt} in a fitness or healthy eating context, professional photography, well-lit, clear details`,
      n: 1,
      size: '1024x1024',
    });

    return response.data?.[0]?.url || '';
  } catch (error) {
    console.error('Error generating image with OpenAI:', error);
    // Fallback to demo image
    return 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=300&fit=crop';
  }
};