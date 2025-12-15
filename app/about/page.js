"use client";

import { motion } from "framer-motion";

export default function AboutPage() {
  return (
    <section className="mt-14 pt-12 pb-20 bg-gray-50 dark:bg-gray-900">
      <div className="max-w-4xl mx-auto px-6">
        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-2xl md:text-4xl font-extrabold text-center text-gray-900 dark:text-white"
        >
          About Me
        </motion.h1>

        <div className="flex flex-col md:flex-row items-center md:items-start gap-8 mt-12 bg-white dark:bg-gray-800 rounded-xl p-8 shadow-md">
          <motion.img
            src="/images/shakil.png"
            alt="Shakil Khan"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="w-32 h-32 md:w-48 md:h-48 rounded-full border-4 border-blue-500 shadow-2xl object-cover"
          />

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-gray-700 dark:text-gray-300 text-md md:text-lg"
          >
            <p>
              Hi, I'm <span className="font-semibold text-blue-500">Shakil Khan</span>, a passionate Web Developer specializing in Next.js, Laravel, and Tailwind CSS. I love building clean, modern, and responsive web applications.
            </p>
            <p className="mt-4">
              I have experience working on personal projects, client projects, and open-source contributions. I focus on delivering high-quality solutions with an emphasis on user experience and performance.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
