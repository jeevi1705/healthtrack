export const getHealthSuggestions = (data) => {
  if (!data) return [];
  
  const suggestions = [];
  
  // Hydration check
  if (data.waterIntake < 2000) {
    suggestions.push({
      type: 'water',
      text: "You're below the recommended 2L of water today. Grab a glass!",
      priority: 'high'
    });
  }
  
  // Movement check
  if (data.stepsWalked < 5000) {
    suggestions.push({
      type: 'activity',
      text: "You've been a bit sedentary. How about a quick 15-minute walk?",
      priority: 'medium'
    });
  } else if (data.stepsWalked >= 10000) {
    suggestions.push({
      type: 'achievement',
      text: "Awesome job on hitting 10k steps! Your heart thanks you.",
      priority: 'low'
    });
  }
  
  // Sleep check
  if (data.sleepHours < 7) {
    suggestions.push({
      type: 'sleep',
      text: "Short on sleep? Aim for 7-9 hours tonight for better recovery.",
      priority: 'medium'
    });
  }
  
  // Calorie check
  if (data.caloriesConsumed > 2500) {
    suggestions.push({
      type: 'nutrition',
      text: "Calorie intake is slightly high. Try to focus on nutrient-dense meals.",
      priority: 'low'
    });
  }

  // Default if all good
  if (suggestions.length === 0) {
    suggestions.push({
      type: 'ok',
      text: "You're crushing all your goals today! Keep it up.",
      priority: 'low'
    });
  }

  return suggestions;
};
