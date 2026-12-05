import React from 'react';
import img1 from '../assets/pos/img1.png';
import img2 from '../assets/pos/img2.png';
import img3 from '../assets/pos/img3.png';
import img4 from '../assets/pos/img4.png';
import img5 from '../assets/pos/img5.png';
import img6 from '../assets/pos/img6.png';
import ProjectDetailsLayout from '../components/ProjectDetailsLayout';

const POSDetails: React.FC = () => {
  return (
    <ProjectDetailsLayout
      title="POS System"
      subtitle="Point-of-sale and inventory management system built with PHP and MySQL for sales transactions, billing, stock alerts, and sales reporting."
      status="Completed"
      role="Full-Stack Developer"
      technologies={['PHP', 'MySQL']}
      images={[img1, img2, img3, img4, img5, img6]}
      captions={[
        'POS system dashboard overview.',
        'Sales transaction interface.',
        'Inventory management screen.',
        'Billing and receipt generation.',
        'Stock tracking and low-stock alerts.',
        'Detailed sales reports and analytics.',
      ]}
      highlightsTitle="System Highlights"
      highlights={[
        {
          title: 'Sales Management',
          detail: 'Streamlined point-of-sale checkout transactions with receipt generation.',
        },
        {
          title: 'Inventory Tracking',
          detail: 'Real-time stock updates and automated low-stock alerts.',
        },
        {
          title: 'Sales Reporting',
          detail: 'Detailed sales summaries and transaction performance reports.',
        },
        {
          title: 'User Roles',
          detail: 'Role-based permissions separating cashier, manager, and admin access.',
        },
      ]}
    />
  );
};

export default POSDetails;