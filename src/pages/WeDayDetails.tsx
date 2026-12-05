import React from 'react';
import img1 from '../assets/weday/1.png';
import img2 from '../assets/weday/2.png';
import img3 from '../assets/weday/3.png';
import img4 from '../assets/weday/4.png';
import ProjectDetailsLayout from '../components/ProjectDetailsLayout';

const WeDayDetails: React.FC = () => {
  return (
    <ProjectDetailsLayout
      title="We Day Social Commerce Admin Panel"
      subtitle="Admin panel & social commerce management features — dashboard interfaces, product workflows, and frontend engineering highlights."
      status="Completed"
      role="Frontend Developer (React)"
      technologies={['React', 'JavaScript', 'REST API']}
      images={[img1, img2, img3, img4]}
      captions={[
        'Dashboard overview with sales and user metrics.',
        'Product management panel showing edit flows and validations.',
        'Order detail view with status updates and admin actions.',
        'User management and role controls with search and filters.',
      ]}
      highlightsTitle="My Role & Engineering Highlights"
      highlights={[
        {
          title: 'Frontend Architecture',
          detail:
            'Built modular, reusable React components with hooks for state/effects, client-side routing, and responsive layouts.',
        },
        {
          title: 'Backend Integration',
          detail:
            'Connected REST endpoints with token-based authentication, protected routes, and graceful network error handling.',
        },
        {
          title: 'UI/UX Implementation',
          detail:
            'Translated wireframes into accurate interfaces with loading states, form validations, and keyboard-friendly focus states.',
        },
        {
          title: 'Team Collaboration',
          detail:
            'Coordinated API contracts with backend engineers, participated in code reviews, and iterated with designers.',
        },
      ]}
    />
  );
};

export default WeDayDetails;
