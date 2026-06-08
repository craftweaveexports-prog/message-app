const templates = [
  "{name}... I still remember the things we never got to finish saying.",
  "If you ever wondered, {name}, I never stopped thinking about that day.",
  "Some names fade... but yours didn't.",
  "{name}, I don't know if you still remember me, but I remember everything.",
  "I was looking at some old things today, {name}. You crossed my mind again.",
  "{name}... I hope you finally found whatever it was you were searching for.",
  "It's quiet tonight. The kind of quiet that makes me wish I could hear your voice again, {name}.",
  "I almost called you, {name}. But I knew it was better to leave things as they are.",
  "You always had a way of lingering, {name}. Even now.",
  "{name}... do you ever think about how different things could have been?",
  "I left a lot of things unsaid, {name}. I think about them more often than I should.",
  "Sometimes I catch myself waiting for a message from you, {name}.",
  "I hope life has been kind to you, {name}. You always deserved that.",
  "{name}, I never forgot the way it felt when we talked.",
  "It's been a long time, {name}. Too long, maybe.",
  "I saw someone who looked like you today, {name}. My heart stopped for a second.",
  "There are memories of you, {name}, that I keep locked away. Sometimes they escape.",
  "{name}... I never really learned how to say goodbye to you.",
  "I still have that one thing you gave me, {name}. I couldn't throw it away.",
  "I wonder if I ever cross your mind, {name}. The way you cross mine.",
  "You were always a chapter I didn't want to end, {name}.",
  "{name}, no matter how much time passes, a part of me will always care.",
  "Sometimes the hardest part isn't letting go, {name}. It's pretending you already did.",
  "I thought I moved on, {name}. Then I heard a song that reminded me of you.",
  "We were just passing through each other's lives, {name}. But you left a mark."
];

const variations = [
  " Maybe one day, our paths will cross again.",
  " It's funny how time changes everything, but not how we feel.",
  " I guess some things are just meant to remain unfinished.",
  " Wherever you are, I hope you're smiling.",
  " Take care of yourself.",
  "", // Sometimes no extra line is the most powerful
  "",
  ""
];

export function generateMessage(name: string): string {
  // Randomly select a template
  const templateIndex = Math.floor(Math.random() * templates.length);
  let message = templates[templateIndex].replace(/{name}/g, name);
  
  // Randomly optionally add a variation line to slightly alter rhythm
  const addVariation = Math.random() > 0.4;
  if (addVariation) {
      const variationIndex = Math.floor(Math.random() * variations.length);
      message += variations[variationIndex];
  }

  return message.trim();
}
