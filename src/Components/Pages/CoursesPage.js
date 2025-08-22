import React from 'react';
import './CoursesPage.css';
import { FaStar, FaRegClock, FaUsers } from 'react-icons/fa';

const courses = [
  {
    title: 'Morning Yoga Flow',
    description: 'Start your day with calm energy and flexibility.',
    image: require('../../images/yoga.png'),
    level: 'Beginner',
    duration: '30 mins',
    rating: 4.8,
    enrolled: '1.2k',
  },
  {
    title: 'Strength & Burn',
    description: 'Build muscle and burn fat with this high-intensity course.',
    image: require('../../images/strength.png'),
    level: 'Intermediate',
    duration: '45 mins',
    rating: 4.6,
    enrolled: '980',
  },
  {
    title: 'Cardio Blast',
    description: 'Boost your heart health and stamina!',
    image: require('../../images/cardio.png'),
    level: 'All Levels',
    duration: '25 mins',
    rating: 4.9,
    enrolled: '2.3k',
  },
  {
    title: 'Mindset & Recovery',
    description: 'Recharge mentally and physically with guided recovery.',
    image: require('../../images/mindset.png'),
    level: 'All Levels',
    duration: '20 mins',
    rating: 4.7,
    enrolled: '760',
  },
  {
    title: 'HIIT Extreme',
    description: 'A powerful 20-min fat-burning, sweat-dripping HIIT workout.',
    image: require('../../images/hiit.png'),
    level: 'Advanced',
    duration: '20 mins',
    rating: 4.8,
    enrolled: '1.8k',
  },
];

const CoursesPage = () => {
  return (
    <div className="courses-container">
      <h1 className="courses-title">🔥 Explore Our Courses</h1>
      <p className="courses-subtitle">
        Pick a journey that fuels <span>your body</span> and <span>mind</span>.
      </p>

      <div className="courses-grid">
        {courses.map((course, idx) => (
          <div className="course-card" key={idx}>
            <div className="course-image-wrapper">
              <img src={course.image} alt={course.title} className="course-image" />
            </div>
            <div className="course-content">
              <h3>{course.title}</h3>
              <p>{course.description}</p>

              <div className="course-tags">
                <span className="tag level">{course.level}</span>
                <span className="tag">
                  <FaRegClock /> {course.duration}
                </span>
              </div>

              <div className="course-meta">
                <span className="rating">
                  <FaStar className="star" /> {course.rating}
                </span>
                <span className="enrolled">
                  <FaUsers /> {course.enrolled} Enrolled
                </span>
              </div>

              <button className="join-btn">Join Now</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CoursesPage;
