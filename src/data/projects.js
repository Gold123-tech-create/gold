// src/App.jsx (or a new src/data/projects.js, imported)
const projects = [
  {
    id: 1,
    title: "Weather App",
    description: "A React Native app that fetches live weather data.",
    tags: ["React Native", "Expo"],
    imageSrc: "/weather-app.png",
    featured: false
  },
  {
    id: 2,
    title: "Task Tracker",
    description: "A Python CLI tool for tracking daily tasks.",
    tags: ["Python"],
    imageSrc: "/task-tracker.png",
    featured: false
  },
  {
    id: 3,
    title: "This Portfolio",
    description: "The very site you're looking at right now.",
    tags: ["React", "JavaScript"],
    imageSrc: "/portfolio-site.png",
    featured: true
  }
];

export default projects;