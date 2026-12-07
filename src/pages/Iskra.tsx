import { Link } from "react-router-dom";
import ddgiImage from "../assets/iskra-ddgi.png";
import materialsImage from "../assets/iskra-path-tracer-materials.png";
import sponzaImage from "../assets/iskra-path-tracer-sponza.png";

const pathTracerScreenshots = [
  {
    src: materialsImage,
    alt: "Rows of spheres showing reflective, rough, metallic, and transparent materials in Iskra’s real-time path tracer",
    caption: "Real-time path tracer / Material study",
    width: 2560,
    height: 1503,
  },
  {
    src: sponzaImage,
    alt: "Path-traced Sponza atrium with stone arches and green, red, and blue hanging banners",
    caption: "Real-time path tracer / Sponza",
    width: 2559,
    height: 1437,
  },
];

export default function Iskra() {
  return (
    <main className="min-h-screen">
      <div className="mx-auto max-w-6xl px-6 py-10 md:px-10 lg:px-12">
        <Link to="/">← Back home</Link>

        <section className="mt-16" aria-labelledby="iskra-title">
          <p className="label">Rendering experiments</p>
          <h1 id="iskra-title" className="mt-4 text-5xl font-semibold tracking-tight md:text-7xl">Iskra</h1>
          <p className="mt-8 max-w-3xl text-lg leading-8 text-stone-300">
            Iskra is my sandbox for experimenting with different rendering algorithms. Current projects include dynamic diffuse global illumination (DDGI) and a real-time path tracer.
          </p>
          <nav aria-label="Iskra projects" className="mt-8 flex flex-wrap gap-6 text-sm">
            <a href="#ddgi" className="border-b border-white/10 pb-2">01 / DDGI ↓</a>
            <a href="#real-time-path-tracer" className="border-b border-white/10 pb-2">02 / Real-time path tracer ↓</a>
          </nav>
        </section>

        <section id="ddgi" className="mt-24" aria-labelledby="ddgi-title">
          <p className="label">01 / Global illumination</p>
          <h2 id="ddgi-title" className="mt-4 text-3xl font-semibold tracking-tight md:text-4xl">DDGI</h2>
          <p className="mt-6 max-w-3xl leading-8 text-stone-300">
            An experiment with dynamic diffuse global illumination, exploring indirect lighting in real time.
          </p>
          <figure className="mt-10 overflow-hidden border border-white/10 bg-white/[0.02]">
            <a href={ddgiImage} target="_blank" rel="noreferrer" className="block" aria-label="Open full-size DDGI screenshot">
              <img src={ddgiImage} alt="DDGI scene with a winged statue in a stone rotunda illuminated by warm red and white light" width={2559} height={1422} decoding="async" className="block h-auto w-full" />
            </a>
            <figcaption className="border-t border-white/10 px-4 py-3">DDGI / Indirect lighting</figcaption>
          </figure>
        </section>

        <section id="real-time-path-tracer" className="mb-10 mt-24" aria-labelledby="path-tracer-title">
          <p className="label">02 / Path tracing</p>
          <h2 id="path-tracer-title" className="mt-4 text-3xl font-semibold tracking-tight md:text-4xl">Real-time path tracer</h2>
          <p className="mt-6 max-w-3xl leading-8 text-stone-300">
            A real-time path tracing project, shown here with a material study and the Sponza scene.
          </p>
          <div className="mt-10 grid gap-8">
            {pathTracerScreenshots.map((screenshot) => (
              <figure key={screenshot.src} className="overflow-hidden border border-white/10 bg-white/[0.02]">
                <a href={screenshot.src} target="_blank" rel="noreferrer" className="block" aria-label={"Open full-size image: " + screenshot.caption}>
                  <img src={screenshot.src} alt={screenshot.alt} width={screenshot.width} height={screenshot.height} loading="lazy" decoding="async" className="block h-auto w-full" />
                </a>
                <figcaption className="border-t border-white/10 px-4 py-3">{screenshot.caption}</figcaption>
              </figure>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
