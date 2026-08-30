import { useState } from "react";

import Avatar from "./components/Avatar";
import PortfolioCard from "./components/PortfolioCard";
import SkillList from "./components/SkillList";
import UserInfo from "./components/UserInfo";
import "./index.css";
import projects from "./data/projects.js";

function App() {

  const [selectedTag, setSelectedTag] = useState('All');

  const allTags = ['All', ...new Set(projects.flatMap(p => p.tags))];

  const visibleProjects = selectedTag === "All"
    ? projects
    : projects.filter(p => p.tags.includes(selectedTag));

  return (
    <>

      <main>

        <Avatar />
        <PortfolioCard />
        <UserInfo />
        <SkillList />
        <div className="tag-filters">
          {allTags.map(tag => (
            <button
              key={tag}
              onClick={() => setSelectedTag(tag)}
              // A simple way to show which tag is active
              style={{ fontWeight: tag === selectedTag ? 'bold' : 'normal' }}
            >
              {tag}
            </button>
          ))}
        </div>

        {visibleProjects.map(project => (
          <PortfolioCard key={project.id} {...project} />
        ))}
      </main>

    </>
  );
}


export default App;