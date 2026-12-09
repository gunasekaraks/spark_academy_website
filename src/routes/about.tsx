import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { PageIntro, Eyebrow, JoinCTA } from "../components/academy";
import { pageHead } from "../lib/academy";
export const Route = createFileRoute("/about")({
  head: () =>
    pageHead(
      "About Us",
      "Meet Spark Academy: practical, project-based education for the next generation of innovators.",
    ),
  component: About,
});
const electronics = "BSc (Hons) Electronic and Telecommunication Engineering";
const computing = "BSc (Hons) Computer Science & Engineering";
const moratuwa = "University of Moratuwa (undergraduate)";

const team: {
  name: string;
  detail: string;
  institution?: string;
  portrait?: string;
  linkedin?: string;
  portraitPosition?: string;
  portraitScale?: number;
}[] = [
  {
    name: "Kavin Gunasekara",
    detail: electronics,
    institution: moratuwa,
    portrait: "kavin.jpeg",
    linkedin: "kavin-gunasekara-580a97268",
    portraitPosition: "center 12%",
  },
  {
    name: "Thamindu Ubeysekara",
    detail: electronics,
    institution: moratuwa,
    portrait: "thamindu.png",
    linkedin: "thamindu-ubeysekara-951480268",
    portraitScale: 1.24,
  },
  {
    name: "Sonath Kirindage",
    detail: computing,
    institution: moratuwa,
    portrait: "sonath.jpg",
    linkedin: "sonath-kirindage-b94719311",
    portraitPosition: "center 16%",
    portraitScale: 1.6,
  },
  {
    name: "Sithuka Jayawardhana",
    detail: computing,
    institution: moratuwa,
    portrait: "sithuka.jpg",
    linkedin: "sithukajayawardhana",
    portraitPosition: "center 20%",
    portraitScale: 1.65,
  },
  {
    name: "Nethmini Kavindya",
    detail: electronics,
    institution: moratuwa,
    portrait: "nethmini.jpg",
    portraitPosition: "center 46%",
    portraitScale: 1.5,
  },
  {
    name: "Dineth Sewmina",
    detail: electronics,
    institution: moratuwa,
    portrait: "dineth.jpg",
    linkedin: "dineth-sewmina-86664335a",
    portraitPosition: "center 34%",
    portraitScale: 1.55,
  },
  {
    name: "Dumindu Dhananjaya",
    detail: "Robogames champion",
    portrait: "dumindu.jpg",
    linkedin: "dumindu-dhananjaya-6028383a4",
  },
  {
    name: "Chaman Adithya",
    detail: "BSc (Hons) Computer Science",
    institution: "University of Westminster (IIT), undergraduate",
    portrait: "chaman.jpg",
    linkedin: "chaman-adithya-6747342b9",
    portraitPosition: "44% 25%",
    portraitScale: 1.5,
  },
  {
    name: "Dinil Sandiya",
    detail: "Matara district first place in Physical Science",
    institution: "2024 Granum Award winner",
    portrait: "dinil.jpg",
    portraitPosition: "center top",
  },
];

function Team() {
  return (
    <section className="section soft-section" aria-labelledby="team-heading">
      <div className="container">
        <Eyebrow>THE PEOPLE BEHIND THE SPARK</Eyebrow>
        <h2 id="team-heading">Curious minds. Dedicated mentors.</h2>
        <div className="team-grid">
          {team.map(
            ({
              name,
              detail,
              institution,
              portrait,
              linkedin,
              portraitPosition,
              portraitScale,
            }) => (
              <article key={name} className="team-card">
                {portrait ? (
                  <div className="team-portrait">
                    <img
                      src={`/team/${portrait}`}
                      alt=""
                      width={144}
                      height={144}
                      loading="lazy"
                      style={{
                        objectPosition: portraitPosition,
                        transformOrigin: portraitPosition,
                        scale: portraitScale,
                      }}
                    />
                  </div>
                ) : (
                  <div className="team-initials" aria-hidden="true">
                    {name
                      .split(" ")
                      .map((part) => part[0])
                      .join("")}
                  </div>
                )}
                <h3>{name}</h3>
                <p>{detail}</p>
                {institution && <span>{institution}</span>}
                {linkedin && (
                  <a
                    href={`https://www.linkedin.com/in/${linkedin}/`}
                    aria-label={`${name} on LinkedIn`}
                    target="_blank"
                    rel="noreferrer"
                  >
                    LinkedIn <ArrowUpRight size={14} />
                  </a>
                )}
              </article>
            ),
          )}
        </div>
      </div>
    </section>
  );
}
function About() {
  return (
    <>
      <PageIntro
        label="OUR STORY"
        title="Big ideas. Young minds. One spark."
        description="Spark Academy turns curiosity into innovation through hands-on robotics, programming and STEM education in Sri Lanka."
      />
      <section className="section">
        <div className="container">
          <div className="about-story">
            <Eyebrow>BE THE SPARK OF CHANGE</Eyebrow>
            <h2>
              We believe the best way
              <br />
              to learn is to create.
            </h2>
            <p>
              Imagine. Experiment. Build. At Spark Academy, learning goes beyond a screen or a
              textbook. We guide future engineers, innovators and entrepreneurs to explore
              technology, solve problems and bring their own ideas to life.
            </p>
          </div>
        </div>
      </section>
      <section className="section vision-mission" aria-labelledby="vision-mission-heading">
        <div className="container">
          <div className="vision-mission-heading">
            <span>Our Vision &amp; Mission</span>
            <h2 id="vision-mission-heading">
              Master robotics with the best hands-on course for future innovators
            </h2>
          </div>
          <div className="mission-grid">
            <article className="vision-card">
              <h3>Our Vision</h3>
              <p>
                To become the leading educational platform that empowers the next generation of
                innovators through hands-on learning in Robotics, Programming, and Artificial
                Intelligence.
              </p>
              <p>
                We envision a future where every learner, regardless of age, has the opportunity to
                explore, experiment, and excel in cutting-edge technologies that shape tomorrow.
              </p>
            </article>
            <article className="mission-card">
              <h3>Our Mission</h3>
              <p>
                Our mission is to ignite curiosity and build deep technical knowledge in young
                learners, students, and post A/L individuals by offering practical, project-based
                education in Robotics, Programming, and AI.
              </p>
              <p>
                We are committed to providing hands-on experiences that encourage creativity,
                problem-solving, and exploration, equipping our students with real-world skills and
                confidence to shape their future.
              </p>
            </article>
          </div>
        </div>
      </section>
      <Team />
      <JoinCTA />
    </>
  );
}
