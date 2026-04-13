import React, { useEffect, useRef, useState } from "react";

const Counter = ({ end, duration = 2000 }) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const [start, setStart] = useState(false);

  // 👇 Detect scroll
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStart(true);
        }
      },
      { threshold: 0.5 }
    );

    if (ref.current) observer.observe(ref.current);

    return () => observer.disconnect();
  }, []);

  // 👇 Count animation
  useEffect(() => {
    if (!start) return;

    let startTime;
    const animate = (time) => {
      if (!startTime) startTime = time;
      const progress = time - startTime;

      const value = Math.min(
        Math.floor((progress / duration) * end),
        end
      );

      setCount(value);

      if (progress < duration) {
        requestAnimationFrame(animate);
      }
    };

    requestAnimationFrame(animate);
  }, [start, end, duration]);

  return <span ref={ref}>{count}</span>;
};

const NumberScroll = () => {
  return (
    <div className="bg-blue-600 py-12 text-white">
      <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-center">

        <div>
          <h2 className="text-3xl font-bold">
            <Counter end={847} />
          </h2>
          <p>Expert tutors</p>
        </div>

        <div>
          <h2 className="text-3xl font-bold">
            <Counter end={19667} />+
          </h2>
          <p>Hours content</p>
        </div>

        <div>
          <h2 className="text-3xl font-bold">
            <Counter end={289} />
          </h2>
          <p>Subjects</p>
        </div>

        <div>
          <h2 className="text-3xl font-bold">
            <Counter end={72545} />+
          </h2>
          <p>Students</p>
        </div>

      </div>
    </div>
  );
};

export default NumberScroll;