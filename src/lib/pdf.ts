import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

export const exportToPDF = async (plan: any, profile: any) => {
  const pdf = new jsPDF();

  // Add title
  pdf.setFontSize(20);
  pdf.text('AI Fitness Coach - Your Personalized Plan', 20, 30);

  // Add profile info
  pdf.setFontSize(12);
  pdf.text(`Name: ${profile.name}`, 20, 50);
  pdf.text(`Goal: ${profile.goal}`, 20, 60);
  pdf.text(`Fitness Level: ${profile.fitnessLevel}`, 20, 70);

  // Add workout plan
  pdf.setFontSize(16);
  pdf.text('Workout Plan', 20, 90);
  pdf.setFontSize(10);
  const workoutLines = pdf.splitTextToSize(plan.workout, 170);
  pdf.text(workoutLines, 20, 100);

  // Add diet plan
  pdf.setFontSize(16);
  pdf.text('Diet Plan', 20, 130);
  pdf.setFontSize(10);
  const dietLines = pdf.splitTextToSize(plan.diet, 170);
  pdf.text(dietLines, 20, 140);

  // Add tips
  pdf.setFontSize(16);
  pdf.text('Tips', 20, 170);
  pdf.setFontSize(10);
  const tipsLines = pdf.splitTextToSize(plan.tips, 170);
  pdf.text(tipsLines, 20, 180);

  // Add motivation
  pdf.setFontSize(16);
  pdf.text('Motivation', 20, 210);
  pdf.setFontSize(10);
  const motivationLines = pdf.splitTextToSize(plan.motivation, 170);
  pdf.text(motivationLines, 20, 220);

  // Save the PDF
  pdf.save(`${profile.name}_fitness_plan.pdf`);
};