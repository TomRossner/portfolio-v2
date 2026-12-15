import "../../styles/about.scss";
import TOM_PROFILE from "../../assets/TOM_PROFILE.webp";
import { Link } from 'react-router-dom';
import Heading from '../common/Heading';
import { getTechnologies, getAbout, parseAbout, downloadResume } from '../../services/content';
import useContent from '../../hooks/useContent';
import spinner from '../../assets/spinner.svg';
import useScrollReset from '../../hooks/useScrollReset';
import { BsDownload } from 'react-icons/bs';
import useTheme from '../../hooks/useTheme';
import { THEME } from '../../utils/theme';

// Shown only if the content API can't be reached. The live text is edited in the admin dashboard.
const FALLBACK_ABOUT = parseAbout(`Hello, I'm Tom Rossner, a Full Stack developer with a passion for creating robust and innovative web applications. Proficient in technologies such as **React & Redux, Node.js, MongoDB, and Express**, I specialize in developing dynamic and user-friendly solutions.

With my strong attention to detail and focus on writing clean and maintainable code, I ensure that every aspect of the development process is thoroughly considered, resulting in seamless and efficient applications.

Being a problem solver by nature, I enjoy tackling complex challenges and finding creative solutions.

In my professional journey, I have successfully completed projects that demanded a diverse range of technical expertise, providing me with a well-rounded skill set. This allows me to contribute effectively to all stages of development.

I'm excited to collaborate with forward-thinking individuals and organizations to bring their ideas to life. Feel free to explore my portfolio and get in touch with me to discuss potential opportunities. Let's create something exceptional together!`);

const About = () => {
  const {theme} = useTheme();
  const {DARK} = THEME;

  useScrollReset();
  const {data: techs, loading} = useContent(getTechnologies);
  const {data: aboutData, loading: aboutLoading, error: aboutError} = useContent(getAbout);
  const paragraphs = aboutError ? FALLBACK_ABOUT : aboutData;

  const handleDownload = downloadResume;

  return (
    <div id='aboutContainer'>
      <div id='about' className='container'>
        <Heading text={'About me'}/>
        <div id='aboutContent'>
          <div id='aboutText' className={`${theme === DARK && 'dark'}`}>
            {aboutLoading && <img src={spinner} alt="Loading about text" className='content-spinner'/>}
            {paragraphs.map((segments, i) => (
              <p key={i}>
                {segments.map((s, j) => (s.bold ? <span key={j}>{s.text}</span> : s.text))}
              </p>
            ))}

            <div className='buttons-container'>
              <Link className={`link ${theme === DARK && 'dark'}`} to={'/projects'}>Check out my projects</Link>
              <Link className={`link ${theme === DARK && 'dark'}`} to={'/contact'}>Get in touch with me!</Link>
              <button id='resume' onClick={handleDownload}>
                <BsDownload className='icon'/>
                Download Resume
              </button>
            </div>
          </div>
          <div id='images-techStack'>
            <div className='images-container'>
              <div className={`img-container animate`}>
                <img src={TOM_PROFILE} alt="profile" />
              </div>
            </div>

            <div id='tech-stack'>
              <div className='stack'>
                {loading && <img src={spinner} alt="Loading tech stack" className='content-spinner'/>}
                {techs.map(tech => (
                  <div className={`tech ${theme === DARK && 'dark'}`} key={tech.name} title={tech.name}>
                    <img src={tech.logo} alt={tech.name} />
                    <span>{tech.name}</span>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  )
}

export default About;