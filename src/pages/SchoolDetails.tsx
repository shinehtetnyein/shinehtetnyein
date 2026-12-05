import React from 'react';
import img1 from '../assets/teacher/img1.png';
import img2 from '../assets/teacher/img2.png';
import img3 from '../assets/teacher/img3.png';
import img4 from '../assets/teacher/img4.png';
import img5 from '../assets/student/img3.png';
import img6 from '../assets/student/img4.png';
import ProjectDetailsLayout from '../components/ProjectDetailsLayout';

const SchoolDetails: React.FC = () => {
  return (
    <ProjectDetailsLayout
      title="School Management System"
      subtitle="A modular school management platform supporting academic administration, student and teacher workflows, courses, examinations, and attendance."
      status="Completed"
      role="Frontend & API Integration"
      technologies={['Laravel', 'React', 'Inertia.js', 'MySQL']}
      images={[img1, img2, img3, img4, img5, img6]}
      captions={[
        'Teacher portal for managing classes and daily lessons.',
        'Lesson planning and resource organization view.',
        'Student mentoring and classroom workflow interface.',
        'Assignment grading and feedback module.',
        'Student portal for collaborative coursework.',
        'Student project submission and academic tracking.',
      ]}
      highlightsTitle="Platform Modules & Highlights"
      highlights={[
        {
          title: 'Teacher Management',
          detail: 'Tools for lesson planning, attendance tracking, and class evaluations.',
        },
        {
          title: 'Student Management',
          detail: 'Centralized academic records, attendance logs, and student portals.',
        },
        {
          title: 'Role-Based Access',
          detail: 'Dedicated workflows for administrators, teachers, and students.',
        },
        {
          title: 'Exams & Grading',
          detail: 'Scheduling, mark entry, and structured result reporting.',
        },
        {
          title: 'Timetable & Courses',
          detail: 'Course organization, syllabi management, and schedule coordination.',
        },
        {
          title: 'Homework Tracking',
          detail: 'Assignment distribution, submission tracking, and teacher feedback.',
        },
      ]}
    />
  );
};

export default SchoolDetails;