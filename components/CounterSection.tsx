"use client";

import { useEffect, useState } from "react";
import { Users, Briefcase, Award, Smile } from "lucide-react";

const counters = [
  {
    title: "Happy Clients",
    value: 1200,
    icon: Smile,
  },
  {
    title: "Projects Completed",
    value: 350,
    icon: Briefcase,
  },
  {
    title: "Team Members",
    value: 25,
    icon: Users,
  },
  {
    title: "Awards Won",
    value: 18,
    icon: Award,
  },
];

function Counter({ value }: { value: number }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const duration = 2000;
    const increment = value / (duration / 16);

    const timer = setInterval(() => {
      start += increment;
      if (start >= value) {
        setCount(value);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);

    return () => clearInterval(timer);
  }, [value]);

}

export default function CounterSection() {
  return (
   <section>

   </section>
  );
}
