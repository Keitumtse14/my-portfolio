import Projects from "./Projects";

export default function Work() {
  return (
    <section className="pt-96">
      <h2 className="text-6xl font-bold uppercase tracking-tight" id="work">
        01 — Work
      </h2>
      <p className="pt-20 max-w-[30ch] text-2xl ">
        A selection of interfaces, systems and digital products I&apos;ve
        engineered.
      </p>
      <Projects></Projects>
    </section>
  );
}
