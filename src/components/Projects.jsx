import { motion } from 'framer-motion';
import { useInView } from '../hooks/useInView';
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa';
import '../styles/Projects.css';

const Projects = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1
  });

  const projects = [
    {
      title: 'Zomato Clone (Tomato)',
      description: 'A feature-rich online food ordering web application — a clone of Zomato called "Tomato". Built with React.js, it covers multiple pages including Home, Restaurant Menu, Order, Dining, Nightlife, User Profile, and more.',
      image: '/project-zomato.jpg',
      tech: ['React.js', 'React Router v6', 'Vite', 'Formik', 'Yup', 'React Slick'],
      features: [
        'Home, Dining, Nightlife & Order pages',
        'Restaurant Menu & Review pages',
        'Add a Restaurant flow',
        'User Profile page',
        'Form validation with Formik & Yup',
        'Carousel UI with React Slick',
        'Responsive design'
      ],
      github: 'https://github.com/krishna-koshti09/Zomato_clone_master',
      demo: null,
      status: 'completed'
    },
    {
      title: 'CookWithAI',
      description: 'An AI-powered cooking assistant web application with a full MERN stack architecture. The client and server are maintained in separate repositories. Users can get AI-generated recipes, cooking tips, and personalized meal suggestions.',
      image: '/project-cookwithai.jpg',
      tech: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'AI Integration'],
      features: [
        'AI-powered recipe generation',
        'Personalized meal suggestions',
        'Full MERN stack architecture',
        'Separate client & server repos',
        'RESTful API backend',
        'Interactive cooking assistant'
      ],
      github: 'https://github.com/krishna-koshti09/cookwithai-client',
      githubServer: 'https://github.com/krishna-koshti09/cookwithai-server',
      demo: null,
      status: 'completed'
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 }
    }
  };

  return (
    <section id="projects" className="projects">
      <div className="container">
        <motion.h2
          className="section-title"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          Projects
        </motion.h2>

        <motion.div
          ref={ref}
          className="projects-grid"
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
        >
          {projects.map((project, idx) => (
            <motion.div
              key={idx}
              className={`project-card glass-card ${project.status}`}
              variants={itemVariants}
            >
              <div className="project-image">
                <div className="image-overlay">
                  {project.status === 'upcoming' && (
                    <span className="upcoming-badge">Coming Soon</span>
                  )}
                </div>
              </div>

              <div className="project-content">
                <h3 className="project-title">{project.title}</h3>
                <p className="project-description">{project.description}</p>

                <div className="project-tech">
                  {project.tech.map((tech, techIdx) => (
                    <span key={techIdx} className="tech-badge">{tech}</span>
                  ))}
                </div>

                {project.features.length > 0 && (
                  <div className="project-features">
                    <h4>Key Features:</h4>
                    <ul>
                      {project.features.map((feature, featureIdx) => (
                        <li key={featureIdx}>{feature}</li>
                      ))}
                    </ul>
                  </div>
                )}

                <div className="project-links">
                  <a
                    href={project.github || '#'}
                    className={`project-link ${!project.github ? 'disabled' : ''}`}
                    target={project.github ? '_blank' : '_self'}
                    rel="noopener noreferrer"
                    onClick={(e) => !project.github && e.preventDefault()}
                  >
                    <FaGithub /> {project.githubServer ? 'Client' : 'GitHub'}
                  </a>
                  {project.githubServer && (
                    <a
                      href={project.githubServer}
                      className="project-link"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <FaGithub /> Server
                    </a>
                  )}
                  {!project.githubServer && (
                    <a
                      href={project.demo || '#'}
                      className={`project-link ${!project.demo ? 'disabled' : ''}`}
                      target={project.demo ? '_blank' : '_self'}
                      rel="noopener noreferrer"
                      onClick={(e) => !project.demo && e.preventDefault()}
                    >
                      <FaExternalLinkAlt /> Live Demo
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;
