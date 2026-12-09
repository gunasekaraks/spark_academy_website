import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "../components/ui/dialog";
import { PageIntro, JoinCTA } from "../components/academy";
import { pageHead } from "../lib/academy";
import photo1 from "../assets/IMG_7899.asset.json";
import photo2 from "../assets/IMG_7901.asset.json";
import photo3 from "../assets/IMG_7876.asset.json";
const photos = [
  {
    url: "/gallery/programming-class.jpeg",
    title: "Programming class",
    category: "Programming Classes",
    description: "Programming students with their instructor in the classroom.",
    width: 1280,
    height: 720,
  },
  {
    url: "/gallery/robotics-class.jpeg",
    title: "Robotics class projects",
    category: "Robotics Classes",
    description: "Robotics students showing their projects alongside their instructor.",
    width: 1280,
    height: 720,
  },
  {
    url: "/gallery/school-workshop-build.jpeg",
    title: "Building a robot together",
    category: "Workshops",
    description: "Students assembling a wheeled robot at a school workshop.",
    width: 1280,
    height: 960,
  },
  {
    url: "/gallery/school-workshop-circuits.jpeg",
    title: "Working with circuits",
    category: "Workshops",
    description: "An instructor guides students as they work with electronics and code.",
    width: 1280,
    height: 960,
  },
  {
    url: "/gallery/school-workshop-coding.jpeg",
    title: "Programming a board",
    category: "Workshops",
    description: "An instructor shows students a board diagram on a laptop.",
    width: 1280,
    height: 794,
  },
  {
    url: "/gallery/school-workshop-rover.jpeg",
    title: "A workshop rover",
    category: "Workshops",
    description: "A close-up of a wheeled robot with a blue sensor mount and exposed wiring.",
    width: 960,
    height: 1280,
  },
  {
    url: "/gallery/school-workshop-demo.jpeg",
    title: "An RFID demonstration",
    category: "Workshops",
    description:
      "An instructor holds up a component while showing an RFID reader diagram to students.",
    width: 1280,
    height: 960,
  },
  {
    url: photo1.url,
    title: "Code meets electronics",
    category: "Robotics Classes",
    description: "Hands-on work with Arduino programming, breadboards and sensors.",
    width: 1024,
    height: 768,
  },
  {
    url: photo2.url,
    title: "Learning, together",
    category: "Robotics Classes",
    description: "A classroom session exploring electronics and programming.",
    width: 1024,
    height: 768,
  },
  {
    url: photo3.url,
    title: "A little guidance. A big discovery.",
    category: "Robotics Classes",
    description: "An instructor helping a learner explore electronic components.",
    width: 1024,
    height: 768,
  },
];
export const Route = createFileRoute("/gallery")({
  validateSearch: (s: Record<string, unknown>): { category?: string } => ({
    category: typeof s["category"] === "string" ? s["category"] : "All",
  }),
  head: () => pageHead("Gallery", "A glimpse into hands-on learning at Spark Academy."),
  component: Gallery,
});
function Gallery() {
  const { category = "All" } = Route.useSearch();
  const navigate = Route.useNavigate();
  const [selected, setSelected] = useState<(typeof photos)[number] | null>(null);
  const visible = photos.filter((p) => category === "All" || p.category === category);
  return (
    <>
      <PageIntro
        label="THE SPARK IN ACTION"
        title="Real learning. Real discovery."
        description="A glimpse into our classrooms, where curiosity turns into confidence and ideas come to life."
      />
      <section className="section">
        <div className="container">
          <div className="filter-row">
            {[
              "All",
              "Robotics Classes",
              "Programming Classes",
              "STEM Activities",
              "Workshops",
              "Student Projects",
              "Special Events",
            ].map((c) => (
              <button
                key={c}
                className={category === c ? "filter active" : "filter"}
                aria-pressed={category === c}
                onClick={() => navigate({ search: { category: c }, resetScroll: false })}
              >
                {c}
              </button>
            ))}
          </div>
          <div className="gallery-grid">
            {visible.map((p) => (
              <button key={p.title} onClick={() => setSelected(p)} aria-label={`View ${p.title}`}>
                <img
                  src={p.url}
                  width={p.width}
                  height={p.height}
                  loading="lazy"
                  alt={p.description}
                />
                <span>
                  <small>{p.category}</small>
                  <strong>{p.title}</strong>
                </span>
              </button>
            ))}
          </div>
          {visible.length === 0 && (
            <div className="empty-state">
              <h3>More moments to come.</h3>
              <p>We haven’t published photographs in this category yet.</p>
            </div>
          )}
          <p className="catalogue-note">
            Academy photographs supplied by Spark Academy for public use. Student names are not
            published.
          </p>
        </div>
      </section>
      <Dialog open={selected !== null} onOpenChange={(open) => !open && setSelected(null)}>
        <DialogContent className="gallery-dialog">
          <DialogTitle>{selected?.title}</DialogTitle>
          <DialogDescription>{selected?.description}</DialogDescription>
          {selected && (
            <img
              src={selected.url}
              width={selected.width}
              height={selected.height}
              alt={selected.description}
            />
          )}
        </DialogContent>
      </Dialog>
      <JoinCTA />
    </>
  );
}
