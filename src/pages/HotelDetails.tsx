import React from 'react';
import img1 from '../assets/hotel/hotel1.jpeg';
import img2 from '../assets/hotel/hotel2.jpeg';
import img3 from '../assets/hotel/hotel3.jpeg';
import img4 from '../assets/hotel/hotel4.jpeg';
import ProjectDetailsLayout from '../components/ProjectDetailsLayout';

const HotelDetails: React.FC = () => {
  return (
    <ProjectDetailsLayout
      title="Hotel Booking Management System"
      subtitle="PHP and Laravel reservation platform built to manage room availability, check-in/check-out validation, and administrative booking workflows."
      status="Completed"
      role="Backend & Systems Developer"
      technologies={['PHP', 'Laravel', 'MySQL']}
      images={[img1, img2, img3, img4]}
      captions={[
        'Hotel showcase and booking arrival experience.',
        'Suite listing and room category management view.',
        'Dining and hospitality service integration.',
        'Wellness and amenity booking modules.',
      ]}
      highlightsTitle="Project Highlights"
      highlights={[
        {
          title: 'Reservation Validation',
          detail: 'Check-in and check-out date validation preventing overlapping room bookings.',
        },
        {
          title: 'Room Availability Tracking',
          detail: 'Dynamic room inventory status updates across suite types and booking windows.',
        },
        {
          title: 'Admin Dashboard',
          detail: 'Centralized Laravel interface for managing reservations, guests, and room details.',
        },
        {
          title: 'Relational Database Design',
          detail: 'Structured MySQL schema connecting rooms, bookings, amenities, and user accounts.',
        },
      ]}
    />
  );
};

export default HotelDetails;