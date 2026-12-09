import { createFileRoute, Link } from '@tanstack/react-router';
import { useState } from 'react';
import { ChevronLeft, ChevronRight, Play } from 'lucide-react';
import { ArrowRight, ArrowUpRight, Bot, Code2, Cpu, Lightbulb, Wrench, GraduationCap, Target, Zap, Braces, Check, Atom, Sparkles } from 'lucide-react';
import { CourseCard, Eyebrow, FAQ, JoinCTA } from '../components/academy';
import { categories, filterCourses, pageHead } from '../lib/academy';
import codingPhoto from '../assets/IMG_7899.asset.json';
import classroomPhoto from '../assets/IMG_7901.asset.json';
import mentoringPhoto from '../assets/IMG_7876.asset.json';

const classroomShorts = ['rNbvNxVCGGA', 'tqEXHsajRJk', 'AnVQWBOinEI', 'Zcjfn6bRyVU'];
export const Route=createFileRoute('/')({validateSearch:(s:Record<string,unknown>):{category?:string}=>({category:typeof s['category']==='string'?s['category']:'All Courses'}),head:()=>pageHead('Empowering Young Minds to Build the Future','Hands-on robotics, programming and STEM education for the next generation of innovators in Sri Lanka.'),component:Index});
function Index(){const {category='All Courses'}=Route.useSearch();const navigate=Route.useNavigate();const visible=filterCourses(categories.includes(category)?category:'All Courses',true);return <>
<section className="hero">
  <div className="container hero-content">
    <div className="hero-copy">
      <Eyebrow>BUILD. CODE. INNOVATE.</Eyebrow>
      <h1>Empowering<br/>young minds to<br/><span>build the future.</span></h1>
      <p>Spark Academy inspires the next generation of innovators through hands-on robotics, programming and STEM education. Turning curiosity into real-world possibilities.</p>
      <div className="hero-actions">
        <Link to="/courses" className="button">Explore Our Courses <ArrowUpRight size={18}/></Link>
        <Link to="/register" className="button outline">Join Spark Academy <ArrowRight size={17}/></Link>
      </div>
      <ul className="hero-trust">
        <li><Bot aria-hidden="true"/>Hands-on learning</li>
        <li><Code2 aria-hidden="true"/>Project-based education</li>
        <li><GraduationCap aria-hidden="true"/>Future-ready skills</li>
      </ul>
    </div>
  </div>
  <div className="hero-media">
    <img src="/hero-classroom.png" alt="Spark Academy students and instructors working on robotics and programming projects" width="1080" height="582" fetchPriority="high"/>
  </div>
  <div className="hero-bottom"><div className="container"><span><Zap size={16}/> Be the Spark of Change.</span><span>Dream it. Build it. Make it happen. <ArrowDownMark/></span></div></div>
</section>
<section className="discipline-strip"><div className="container"><span>A world of possibilities</span><div><Bot/>Robotics</div><div><Braces/>Programming</div><div><Atom/>Science & Technology</div><div><Cpu/>Engineering</div><div><Sparkles/>Mathematics</div></div></section>
<section className="section courses-section"><div className="container"><div className="section-heading"><div><Eyebrow>FIND YOUR SPARK</Eyebrow><h2>Big futures start with<br/>the right first step.</h2><p className="section-description">From a first line of code to a robot that comes to life.<br/>Find a programme that turns curiosity into capability.</p></div><Link to="/courses" className="text-link">View all programmes <ArrowUpRight size={18}/></Link></div><div className="filter-row" aria-label="Course categories">{categories.map(cat=><button key={cat} onClick={()=>navigate({search:{category:cat},resetScroll:false})} className={category===cat?'filter active':'filter'} aria-pressed={category===cat}>{cat==='All Courses'&&<LayersMark/>}{cat}</button>)}</div><div className="course-grid">{visible.map(c=><CourseCard key={c.slug} course={c}/>)}{visible.length===0&&<div className="empty-state"><Atom size={32}/><h3>A new spark is on the horizon.</h3><p>These programmes are in planning. Explore the catalogue for details.</p><Link to="/courses" className="text-link">Explore all programmes <ArrowRight size={16}/></Link></div>}</div><div className="course-note"><span><Check size={15}/>Beginner-friendly pathways</span><span><Wrench size={15}/>Learning by doing</span><span><GraduationCap size={16}/>Completion certificates</span></div></div></section>
<section className="why-section section"><div className="container"><div className="section-heading"><div><Eyebrow>THE SPARK DIFFERENCE</Eyebrow><h2>Not just lessons.<br/><span>Life-changing possibilities.</span></h2></div><p className="section-description narrow">We don’t just teach technology. We nurture the confidence to explore, create and make a difference.</p></div><div className="why-grid"><div className="why-feature"><div className="icon-box"><Wrench size={25}/></div><h3>Less watching.<br/>More doing.</h3><p>Real components. Real code. Real discoveries. Every session puts ideas into your child’s hands.</p><div className="build-blocks"><Cpu size={86}/><span>BUILD → TEST → DISCOVER</span></div><span className="why-tag">Hands-on & project-based</span></div><div className="why-card"><Lightbulb/><h3>Curiosity comes first</h3><p>A safe space to ask questions, try new ideas and learn through discovery.</p></div><div className="why-card"><GraduationCap/><h3>Mentors who inspire</h3><p>Learn alongside a passionate team with engineering and computing backgrounds.</p></div><div className="why-card"><Target/><h3>Skills beyond the classroom</h3><p>Build problem-solving, teamwork and creative thinking that last a lifetime.</p></div><div className="why-card"><Zap/><h3>A path to what’s next</h3><p>Structured learning that grows from first discoveries to advanced innovation.</p></div></div></div></section>
<section className="section journey-section"><div className="container"><div className="center-heading"><Eyebrow>FROM CURIOUS TO CAPABLE</Eyebrow><h2>A little spark. A limitless journey.</h2><p className="section-description">Every innovator starts somewhere. We help them find their way.</p></div><div className="journey-track">{[{icon:Atom,title:'Discover STEM',text:'Ask questions. Explore possibilities.'},{icon:Code2,title:'Learn the fundamentals',text:'Make sense of code and electronics.'},{icon:Bot,title:'Bring ideas to life',text:'Build robots and real-world projects.'},{icon:Cpu,title:'Go beyond the basics',text:'Develop advanced engineering skills.'},{icon:Sparkles,title:'Innovate & compete',text:'Create something that makes a difference.'}].map((s,i)=><Link key={s.title} to="/courses" className="journey-step"><span className="journey-number">0{i+1}</span><div className="journey-icon"><s.icon size={27}/></div><h3>{s.title}</h3><p>{s.text}</p></Link>)}</div></div></section>
<section className="partnership-banner"><div className="container"><div className="partner-symbol"><GraduationCap size={45}/><span><Zap size={20}/></span></div><div><Eyebrow>STRONGER TOGETHER</Eyebrow><h2>Bring the spark to your school.</h2><p>Robotics clubs, coding programmes and STEM workshops.<br/>Let’s create more opportunities for young minds.</p></div><Link to="/partnerships" className="button outline-dark">Explore Partnerships <ArrowUpRight size={17}/></Link></div></section>
<section className="section student-work" aria-labelledby="student-work-heading">
  <div className="container">
    <div className="section-heading">
      <h2 id="student-work-heading">Our students in action</h2>
      <Link to="/gallery" className="text-link">Explore the gallery <ArrowUpRight size={18}/></Link>
    </div>
    <div className="student-work-photos">
      <figure>
        <img src={codingPhoto.url} alt="Spark Academy students working with electronics and Arduino code" width="1024" height="768" loading="lazy"/>
        <figcaption>Hands-on robotics</figcaption>
      </figure>
      <figure>
        <img src={classroomPhoto.url} alt="Students following along in an electronics and programming class" width="1024" height="768" loading="lazy"/>
        <figcaption>Learning together</figcaption>
      </figure>
      <figure>
        <img src={mentoringPhoto.url} alt="An instructor helping a student work with electronic components" width="1024" height="768" loading="lazy"/>
        <figcaption>Guidance as they build</figcaption>
      </figure>
    </div>
    <div className="student-work-certificates">
      <figure>
        <img src="/student-certificates.jpg" alt="Spark Academy students holding their completion certificates" width="1159" height="869" loading="lazy"/>
        <figcaption>Celebrating course completion</figcaption>
      </figure>
      <figure>
        <img src="/student-certificate-presentation.jpg" alt="A Spark Academy instructor presenting a certificate to a student" width="1159" height="869" loading="lazy"/>
        <figcaption>Presenting a completion certificate</figcaption>
      </figure>
    </div>
  </div>
</section>
<ClassroomShorts/>
<FAQ/><JoinCTA/>
</>}

function ClassroomShorts() {
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(false);
  const count = classroomShorts.length;
  const previous = (active + count - 1) % count;
  const next = (active + 1) % count;

  function select(index: number) {
    setPlaying(false);
    setActive(index);
  }

  return (
    <section className="section soft-section" aria-labelledby="classroom-shorts-heading">
      <div className="container">
        <h2 id="classroom-shorts-heading" className="classroom-shorts-heading">Our Kids in Action</h2>
        <div className="classroom-shorts">
          <button type="button" className="shorts-arrow" onClick={() => select(previous)} aria-label="Previous classroom Short">
            <ChevronLeft aria-hidden="true"/>
          </button>
          {([['previous', previous], ['active', active], ['next', next]] as const).map(([position, index]) => {
            const id = classroomShorts[index];
            const isActive = position === 'active';

            return (
              <div key={position} className={`shorts-card shorts-card-${position}`}>
                {isActive && playing ? (
                  <iframe
                    src={`https://www.youtube.com/embed/${id}?autoplay=1&playsinline=1`}
                    title={`Spark Academy classroom Short ${index + 1}`}
                    referrerPolicy="strict-origin-when-cross-origin"
                    allow="autoplay"
                    allowFullScreen
                  />
                ) : (
                  <button
                    type="button"
                    className="shorts-preview"
                    onClick={() => isActive ? setPlaying(true) : select(index)}
                    aria-label={`${isActive ? 'Play' : 'Select'} classroom Short ${index + 1}`}
                  >
                    <img src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`} alt="" loading="lazy"/>
                    {isActive && <span className="shorts-play" aria-hidden="true"><Play fill="currentColor"/></span>}
                  </button>
                )}
              </div>
            );
          })}
          <button type="button" className="shorts-arrow" onClick={() => select(next)} aria-label="Next classroom Short">
            <ChevronRight aria-hidden="true"/>
          </button>
        </div>
        <div className="shorts-footer">
          <span aria-live="polite">{active + 1} of {count}</span>
          <a className="text-link" href={`https://www.youtube.com/shorts/${classroomShorts[active]}`} target="_blank" rel="noreferrer">
            Watch on YouTube <ArrowUpRight size={16}/>
          </a>
        </div>
      </div>
    </section>
  );
}
function ArrowDownMark(){return <ArrowRight size={15} className="rotate-90"/>}function LayersMark(){return <Braces size={14}/>}
