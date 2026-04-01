import { motion } from 'framer-motion';
import { useInView } from '../hooks/useInView';
import { FaReact, FaNodeJs, FaHtml5, FaCss3Alt, FaGitAlt, FaNpm } from 'react-icons/fa';
import { SiMongodb, SiExpress, SiJavascript, SiTailwindcss, SiPostman, SiVisualstudiocode } from 'react-icons/si';
import '../styles/Skills.css';

const Skills = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.2
  });

  const skillCategories = [
    {
      title: 'Frontend',
      skills: [
        { name: 'React.js', level: 90, icon: <FaReact /> },
        { name: 'JavaScript', level: 85, icon: <SiJavascript /> },
        { name: 'HTML5', level: 95, icon: <FaHtml5 /> },
        { name: 'CSS3', level: 90, icon: <FaCss3Alt /> },
        { name: 'Tailwind CSS', level: 85, icon: <SiTailwindcss /> }
      ]
    },
    {
      title: 'Backend',
      skills: [
        { name: 'Node.js', level: 85, icon: <FaNodeJs /> },
        { name: 'Express.js', level: 80, icon: <SiExpress /> },
        { name: 'MongoDB', level: 85, icon: <SiMongodb /> }
      ]
    },
    {
      title: 'Tools',
      skills: [
        { name: 'Git', level: 80, icon: <FaGitAlt /> },
        { name: 'VS Code', level: 90, icon: <SiVisualstudiocode /> },
        { name: 'Postman', level: 85, icon: <SiPostman /> },
        { name: 'NPM', level: 85, icon: <FaNpm /> }
      ]
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 }
    }
  };

  return (
    <section id="skills" className="skills">
      <div className="container">
        <motion.h2
          className="section-title"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          Skills & Technologies
        </motion.h2>

        <motion.div
          ref={ref}
          className="skills-grid"
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
        >
          {skillCategories.map((category, idx) => (
            <motion.div
              key={idx}
              className="skill-category glass-card"
              variants={itemVariants}
            >
              <h3 className="category-title">{category.title}</h3>
              <div className="skills-list">
                {category.skills.map((skill, skillIdx) => (
                  <div key={skillIdx} className="skill-item">
                    <div className="skill-header">
                      <div className="skill-info">
                        <span className="skill-icon">{skill.icon}</span>
                        <span className="skill-name">{skill.name}</span>
                      </div>
                      <span className="skill-percentage">{skill.level}%</span>
                    </div>
                    <div className="skill-bar">
                      <motion.div
                        className="skill-progress"
                        initial={{ width: 0 }}
                        animate={inView ? { width: `${skill.level}%` } : { width: 0 }}
                        transition={{ duration: 1, delay: idx * 0.2 + skillIdx * 0.1 }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
