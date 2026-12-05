import React from 'react';
import type { SkillItem } from '../../types/portfolio';
import TechnologyCard from './TechnologyCard';

interface TechnologyGridProps {
  technologies: SkillItem[];
}

const TechnologyGrid: React.FC<TechnologyGridProps> = ({ technologies }) => {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-5">
      {technologies.map((tech, index) => (
        <TechnologyCard key={tech.id} technology={tech} index={index} />
      ))}
    </div>
  );
};

export default TechnologyGrid;
