import { motion } from 'framer-motion';
import { useInView } from '../hooks/useInView';
import '../styles/Education.css';

const Education = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.2
  });

  const education = [
    {
      degree: 'Master of Science in Information Technology',
      institution: 'GLS University',
      period: '2025 - Present',
      status: 'Currently Pursuing',
      description: 'Advanced studies in software development, data structures, and modern web technologies.'
    },
    {
      degree: 'Bachelor of Science in Information Technology',
      institution: 'GLS University',
      period: '2022 - 2025',
      status: 'Completed',
      description: 'Comprehensive foundation in computer science, programming, and software engineering principles.'
    },
    {
      degree: 'Full Stack Development Course',
      institution: 'Professional Training',
      period: '2024',
      status: 'Completed',
      description: 'Intensive training in MERN stack development with hands-on project experience.'
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -50 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.6 }
    }
  };

  return (
    <section id="education" className="education">
      <div className="container">
        <motion.h2
          className="section-title"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          Education
        </motion.h2>

        <motion.div
          ref={ref}
          className="timeline"
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
        >
          {education.map((item, idx) => (
            <motion.div
              key={idx}
              className="timeline-item"
              variants={itemVariants}
            >
              <div className="timeline-dot"></div>
              <div className="timeline-content glass-card">
                <span className="timeline-status">{item.status}</span>
                <h3 className="timeline-degree">{item.degree}</h3>
                <p className="timeline-institution">{item.institution}</p>
                <p className="timeline-period">{item.period}</p>
                <p className="timeline-description">{item.description}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Education;
