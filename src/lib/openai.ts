import OpenAI from 'openai';

const openai = new OpenAI({
  apiKey: process.env.NEXT_PUBLIC_OPENAI_API_KEY || 'demo-key',
  dangerouslyAllowBrowser: true, // Only for demo purposes
});

export const generateFitnessPlan = async (profile: any) => {
  const prompt = `Generate a personalized fitness plan for:
Name: ${profile.name}
Age: ${profile.age}
Gender: ${profile.gender}
Height: ${profile.height}cm
Weight: ${profile.weight}kg
Goal: ${profile.goal}
Fitness Level: ${profile.fitnessLevel}
Location: ${profile.location}
Dietary Preferences: ${profile.dietaryPreferences.join(', ')}
Medical History: ${profile.medicalHistory}
Stress Level: ${profile.stressLevel}/10

Please provide:
1. A 7-day workout plan with exercises, sets, reps, and rest times
2. A daily diet plan with breakfast, lunch, dinner, and snacks
3. Lifestyle tips and posture advice
4. A motivational quote

Format the response as JSON with keys: workout, diet, tips, motivation`;

  const response = await openai.chat.completions.create({
    model: 'gpt-3.5-turbo',
    messages: [{ role: 'user', content: prompt }],
    max_tokens: 1000,
  });

  const content = response.choices[0].message.content;
  if (!content) throw new Error('No response from OpenAI');

  try {
    return JSON.parse(content);
  } catch {
    // Fallback parsing if not valid JSON
    const lines = content.split('\n');
    return {
      workout: lines.filter(l => l.includes('Day') || l.includes('exercise')).join('\n'),
      diet: lines.filter(l => l.includes('Breakfast') || l.includes('Lunch') || l.includes('Dinner')).join('\n'),
      tips: lines.filter(l => l.includes('tip') || l.includes('advice')).join('\n'),
      motivation: lines.find(l => l.includes('motivation') || l.includes('quote')) || 'Keep pushing forward!',
    };
  }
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
  const response = await openai.images.generate({
    model: 'dall-e-3',
    prompt: `Realistic image of ${prompt} in a fitness context`,
    n: 1,
    size: '1024x1024',
  });

  return response.data?.[0]?.url || '';
};