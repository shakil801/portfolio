export default function HeroSection() {
  return (
    <section className="bg-amber-600 py-20 text-center mt-12 rounded shadow-2xl">
      <h1 className="text-5xl font-bold">Hi, I'm Shakil 👋</h1>
      <p className="mt-4 text-lg text-gray-800">
        A Web Developer specializing in Laravel, Next.js & Tailwind CSS
      </p>

      <a
        href="/projects"
        className="mt-6 inline-block px-6 py-3 bg-black text-white rounded-lg"
      >
        View My Work
      </a>
    </section>
  );
}
