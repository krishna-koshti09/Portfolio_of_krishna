import { motion } from 'framer-motion';
import { useInView } from '../hooks/useInView';
import '../styles/About.css';

const About = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.2
  });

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
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 }
    }
  };

  return (
    <section id="about" className="about">
      <div className="container">
        <motion.h2
          className="section-title"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          About Me
        </motion.h2>

        <motion.div
          ref={ref}
          className="about-content"
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
        >
          <motion.div className="about-image" variants={itemVariants}>
            <div className="image-placeholder">
              <div className="image-border"></div>
              <div className="profile-icon">KK</div>
            </div>
          </motion.div>

          <motion.div className="about-text" variants={itemVariants}>
            <p className="about-intro">
              I am a passionate Full Stack MERN Developer with strong practical knowledge 
              of MongoDB, Express.js, React.js, and Node.js. I have completed a comprehensive 
              full stack development course and built real-world applications that solve 
              practical problems.
            </p>

            <div className="about-highlights">
              <div className="highlight-item">
                <div className="highlight-icon">🎯</div>
                <div>
                  <h3>Problem Solver</h3>
                  <p>Passionate about creating efficient solutions to complex challenges</p>
                </div>
              </div>

              <div className="highlight-item">
                <div className="highlight-icon">💡</div>
                <div>
                  <h3>Quick Learner</h3>
                  <p>Always exploring new technologies and best practices</p>
                </div>
              </div>

              <div className="highlight-item">
                <div className="highlight-icon">🚀</div>
                <div>
                  <h3>Performance Focused</h3>
                  <p>Building scalable and optimized web applications</p>
                </div>
              </div>
            </div>

            <div className="about-actions">
              <a href="/resume.pdf" className="btn-primary" download>
                Download Resume
              </a>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
