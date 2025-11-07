"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Slider } from "@/components/ui/slider";
import { Switch } from "@/components/ui/switch";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Dumbbell, Utensils, Mic, Image as ImageIcon, Download, Save, RotateCcw, Quote } from "lucide-react";
import { generateFitnessPlan, generateMotivationQuote, generateImage } from "@/lib/openai";
import { speakText } from "@/lib/elevenlabs";
import { exportToPDF } from "@/lib/pdf";

interface UserProfile {
  name: string;
  age: number;
  gender: string;
  height: number;
  weight: number;
  goal: string;
  fitnessLevel: string;
  location: string;
  dietaryPreferences: string[];
  medicalHistory: string;
  stressLevel: number;
}

interface Plan {
  workout: string;
  diet: string;
  tips: string;
  motivation: string;
}

export default function Home() {
  const [profile, setProfile] = useState<UserProfile>({
    name: "",
    age: 25,
    gender: "",
    height: 170,
    weight: 70,
    goal: "",
    fitnessLevel: "",
    location: "",
    dietaryPreferences: [],
    medicalHistory: "",
    stressLevel: 5,
  });

  const [plan, setPlan] = useState<Plan | null>(null);
  const [loading, setLoading] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  const [savedPlans, setSavedPlans] = useState<Plan[]>([]);
  const [generatedImages, setGeneratedImages] = useState<{[key: string]: string}>({});
  const [dailyQuote, setDailyQuote] = useState<string>("");

  useEffect(() => {
    // Load saved plans from localStorage
    const saved = localStorage.getItem("fitnessPlans");
    if (saved) {
      setSavedPlans(JSON.parse(saved));
    }

    // Generate daily motivation quote
    generateMotivationQuote().then(setDailyQuote).catch(() => setDailyQuote("Stay strong and keep pushing!"));
  }, []);

  const generatePlan = async () => {
    setLoading(true);
    try {
      if (process.env.NEXT_PUBLIC_OPENAI_API_KEY && process.env.NEXT_PUBLIC_OPENAI_API_KEY !== 'demo-key') {
        const generatedPlan = await generateFitnessPlan(profile);
        setPlan(generatedPlan);
      } else {
        // Fallback to mock data when no API key
        setPlan({
          workout: "Day 1: Push-ups 3x10, Squats 3x15, Plank 3x30s\nDay 2: Rest\nDay 3: Pull-ups 3x8, Lunges 3x12, Mountain climbers 3x20",
          diet: "Breakfast: Oatmeal with fruits\nLunch: Grilled chicken salad\nDinner: Fish with vegetables\nSnacks: Nuts and yogurt",
          tips: "Stay hydrated, get 8 hours sleep, maintain proper form",
          motivation: "Every champion was once a beginner. Keep pushing!",
        });
      }
    } catch (error) {
      console.error('Error generating plan:', error);
      // Fallback to mock data
      setPlan({
        workout: "Day 1: Push-ups 3x10, Squats 3x15, Plank 3x30s\nDay 2: Rest\nDay 3: Pull-ups 3x8, Lunges 3x12, Mountain climbers 3x20",
        diet: "Breakfast: Oatmeal with fruits\nLunch: Grilled chicken salad\nDinner: Fish with vegetables\nSnacks: Nuts and yogurt",
        tips: "Stay hydrated, get 8 hours sleep, maintain proper form",
        motivation: "Every champion was once a beginner. Keep pushing!",
      });
    }
    setLoading(false);
  };

  const handleSpeakText = async (text: string) => {
    await speakText(text);
  };

  const handleGenerateImage = async (item: string) => {
    try {
      const imageUrl = await generateImage(item);
      setGeneratedImages(prev => ({ ...prev, [item]: imageUrl }));
    } catch (error) {
      console.error('Error generating image:', error);
    }
  };

  const handleExportPDF = () => {
    if (plan) {
      exportToPDF(plan, profile);
    }
  };

  const savePlan = () => {
    if (plan) {
      setSavedPlans([...savedPlans, plan]);
      localStorage.setItem("fitnessPlans", JSON.stringify([...savedPlans, plan]));
    }
  };

  return (
    <div className={`min-h-screen ${darkMode ? "dark bg-gray-900 text-white" : "bg-gray-50 text-gray-900"}`}>
      <div className="container mx-auto px-4 py-8">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-8"
        >
          <h1 className="text-4xl font-bold mb-4">AI Fitness Coach</h1>
          <p className="text-xl text-gray-600 dark:text-gray-300">Get personalized workout and diet plans powered by AI</p>
        </motion.div>

        <div className="flex justify-end mb-4">
          <Switch checked={darkMode} onCheckedChange={setDarkMode} />
          <Label className="ml-2">Dark Mode</Label>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* User Profile Form */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Avatar className="mr-2">
                    <AvatarFallback>
                      <Dumbbell className="w-4 h-4" />
                    </AvatarFallback>
                  </Avatar>
                  Your Profile
                </CardTitle>
                <CardDescription>Fill in your details to get personalized plans</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="name">Name</Label>
                    <Input
                      id="name"
                      value={profile.name}
                      onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                      placeholder="John Doe"
                    />
                  </div>
                  <div>
                    <Label htmlFor="age">Age</Label>
                    <Input
                      id="age"
                      type="number"
                      value={profile.age}
                      onChange={(e) => setProfile({ ...profile, age: parseInt(e.target.value) })}
                    />
                  </div>
                </div>

                <div>
                  <Label>Gender</Label>
                  <RadioGroup
                    value={profile.gender}
                    onValueChange={(value) => setProfile({ ...profile, gender: value })}
                  >
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="male" id="male" />
                      <Label htmlFor="male">Male</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="female" id="female" />
                      <Label htmlFor="female">Female</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="other" id="other" />
                      <Label htmlFor="other">Other</Label>
                    </div>
                  </RadioGroup>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="height">Height (cm)</Label>
                    <Input
                      id="height"
                      type="number"
                      value={profile.height}
                      onChange={(e) => setProfile({ ...profile, height: parseInt(e.target.value) })}
                    />
                  </div>
                  <div>
                    <Label htmlFor="weight">Weight (kg)</Label>
                    <Input
                      id="weight"
                      type="number"
                      value={profile.weight}
                      onChange={(e) => setProfile({ ...profile, weight: parseInt(e.target.value) })}
                    />
                  </div>
                </div>

                <div>
                  <Label>Fitness Goal</Label>
                  <Select value={profile.goal} onValueChange={(value) => setProfile({ ...profile, goal: value })}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select your goal" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="weight-loss">Weight Loss</SelectItem>
                      <SelectItem value="muscle-gain">Muscle Gain</SelectItem>
                      <SelectItem value="endurance">Endurance</SelectItem>
                      <SelectItem value="general-fitness">General Fitness</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label>Fitness Level</Label>
                  <Select value={profile.fitnessLevel} onValueChange={(value) => setProfile({ ...profile, fitnessLevel: value })}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select your level" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="beginner">Beginner</SelectItem>
                      <SelectItem value="intermediate">Intermediate</SelectItem>
                      <SelectItem value="advanced">Advanced</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label>Workout Location</Label>
                  <Select value={profile.location} onValueChange={(value) => setProfile({ ...profile, location: value })}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select location" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="home">Home</SelectItem>
                      <SelectItem value="gym">Gym</SelectItem>
                      <SelectItem value="outdoor">Outdoor</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label>Dietary Preferences</Label>
                  <div className="flex flex-wrap gap-2 mt-2">
                    {["Veg", "Non-Veg", "Vegan", "Keto", "Gluten-Free"].map((pref) => (
                      <div key={pref} className="flex items-center space-x-2">
                        <Checkbox
                          id={pref}
                          checked={profile.dietaryPreferences.includes(pref)}
                          onCheckedChange={(checked) => {
                            if (checked) {
                              setProfile({
                                ...profile,
                                dietaryPreferences: [...profile.dietaryPreferences, pref],
                              });
                            } else {
                              setProfile({
                                ...profile,
                                dietaryPreferences: profile.dietaryPreferences.filter((p) => p !== pref),
                              });
                            }
                          }}
                        />
                        <Label htmlFor={pref}>{pref}</Label>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <Label htmlFor="medical">Medical History (Optional)</Label>
                  <Textarea
                    id="medical"
                    value={profile.medicalHistory}
                    onChange={(e) => setProfile({ ...profile, medicalHistory: e.target.value })}
                    placeholder="Any medical conditions or allergies..."
                  />
                </div>

                <div>
                  <Label>Stress Level: {profile.stressLevel}/10</Label>
                  <Slider
                    value={[profile.stressLevel]}
                    onValueChange={(value) => setProfile({ ...profile, stressLevel: value[0] })}
                    max={10}
                    min={1}
                    step={1}
                    className="mt-2"
                  />
                </div>

                <Button onClick={generatePlan} disabled={loading} className="w-full">
                  {loading ? "Generating..." : "Generate My Plan"}
                </Button>
              </CardContent>
            </Card>
          </motion.div>

          {/* Generated Plan */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            {plan ? (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center justify-between">
                    <span className="flex items-center">
                      <Dumbbell className="mr-2" />
                      Your Personalized Plan
                    </span>
                    <div className="flex gap-2">
                      <Button variant="outline" size="sm" onClick={() => handleSpeakText(plan.workout + plan.diet)}>
                        <Mic className="w-4 h-4 mr-1" />
                        Speak
                      </Button>
                      <Button variant="outline" size="sm" onClick={handleExportPDF}>
                        <Download className="w-4 h-4 mr-1" />
                        PDF
                      </Button>
                      <Button variant="outline" size="sm" onClick={savePlan}>
                        <Save className="w-4 h-4 mr-1" />
                        Save
                      </Button>
                      <Button variant="outline" size="sm" onClick={generatePlan}>
                        <RotateCcw className="w-4 h-4 mr-1" />
                        Regenerate
                      </Button>
                    </div>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  {/* Workout Plan */}
                  <div>
                    <h3 className="text-lg font-semibold mb-2 flex items-center">
                      <Dumbbell className="mr-2" />
                      Workout Plan
                    </h3>
                    <div className="bg-gray-50 dark:bg-gray-800 p-4 rounded-lg">
                      <pre className="whitespace-pre-wrap text-sm">{plan.workout}</pre>
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="mt-2"
                      onClick={() => handleGenerateImage("Push-ups")}
                    >
                      <ImageIcon className="w-4 h-4 mr-1" />
                      Generate Image
                    </Button>
                    {generatedImages["Push-ups"] && (
                      <img src={generatedImages["Push-ups"]} alt="Push-ups" className="mt-2 w-32 h-32 object-cover rounded" />
                    )}
                  </div>

                  <Separator />

                  {/* Diet Plan */}
                  <div>
                    <h3 className="text-lg font-semibold mb-2 flex items-center">
                      <Utensils className="mr-2" />
                      Diet Plan
                    </h3>
                    <div className="bg-gray-50 dark:bg-gray-800 p-4 rounded-lg">
                      <pre className="whitespace-pre-wrap text-sm">{plan.diet}</pre>
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="mt-2"
                      onClick={() => handleGenerateImage("Grilled chicken salad")}
                    >
                      <ImageIcon className="w-4 h-4 mr-1" />
                      Generate Image
                    </Button>
                    {generatedImages["Grilled chicken salad"] && (
                      <img src={generatedImages["Grilled chicken salad"]} alt="Grilled chicken salad" className="mt-2 w-32 h-32 object-cover rounded" />
                    )}
                  </div>

                  <Separator />

                  {/* Tips */}
                  <div>
                    <h3 className="text-lg font-semibold mb-2">AI Tips</h3>
                    <p className="text-sm text-gray-600 dark:text-gray-300">{plan.tips}</p>
                  </div>

                  <Separator />

                  {/* Motivation */}
                  <div>
                    <h3 className="text-lg font-semibold mb-2 flex items-center">
                      <Quote className="mr-2" />
                      Daily Motivation
                    </h3>
                    <Badge variant="secondary" className="text-sm">
                      {plan.motivation}
                    </Badge>
                  </div>

                  {/* Daily Quote */}
                  <div>
                    <h3 className="text-lg font-semibold mb-2 flex items-center">
                      <Quote className="mr-2" />
                      Today's Inspiration
                    </h3>
                    <Badge variant="outline" className="text-sm">
                      {dailyQuote || "Stay strong and keep pushing!"}
                    </Badge>
                  </div>
                </CardContent>
              </Card>
            ) : (
              <Card>
                <CardContent className="flex items-center justify-center h-64">
                  <p className="text-gray-500">Fill out your profile and generate your personalized plan!</p>
                </CardContent>
              </Card>
            )}
          </motion.div>
        </div>

        {/* Saved Plans */}
        {savedPlans.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.6 }}
            className="mt-8"
          >
            <Card>
              <CardHeader>
                <CardTitle>Saved Plans</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {savedPlans.map((savedPlan, index) => (
                    <Card key={index} className="cursor-pointer hover:shadow-md transition-shadow">
                      <CardContent className="p-4">
                        <h4 className="font-semibold mb-2">Plan {index + 1}</h4>
                        <p className="text-sm text-gray-600 dark:text-gray-300 line-clamp-3">
                          {savedPlan.workout.split("\n")[0]}
                        </p>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        )}
      </div>
    </div>
  );
}
