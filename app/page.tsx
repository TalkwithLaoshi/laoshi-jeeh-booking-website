
export default function Home() {
  return (
    <main className="min-h-screen bg-slate-50">
      <header className="bg-white px-6 py-5 shadow-sm">
        <div className="mx-auto max-w-6xl">
          <h1 className="text-2xl font-bold text-blue-900">
            Laoshi Jeeh
          </h1>
          <p className="text-sm text-slate-600">
            Private English Lessons
          </p>
        </div>
      </header>

      <section className="mx-auto max-w-6xl px-6 py-24 text-center">
        <p className="mb-4 font-semibold text-blue-700">
          Welcome to Laoshi Jeeh's Class
        </p>

        <h2 className="mb-6 text-4xl font-bold text-slate-900">
          Learn English with Confidence
        </h2>

        <p className="mx-auto mb-8 max-w-2xl text-lg text-slate-600">
          Personalized English lessons designed to help you
          improve your speaking, listening, reading, and writing skills.
        </p>

        <a
          href="#lessons"
          className="inline-block rounded-lg bg-blue-700 px-8 py-3 font-semibold text-white hover:bg-blue-800"
        >
          Explore Our Lessons
        </a>
      </section>

      <section id="lessons" className="bg-white px-6 py-16">
        <div className="mx-auto max-w-6xl text-center">
          <h2 className="mb-4 text-3xl font-bold text-slate-900">
            Our English Lessons
          </h2>

          <p className="text-slate-600">
            One-on-one English classes for learners of different
            levels and learning goals.
          </p>
        </div>
      </section>

      <footer className="px-6 py-6 text-center text-sm text-slate-500">
        © {new Date().getFullYear()} Laoshi Jeeh. All rights reserved.
      </footer>
    </main>
  );
}
