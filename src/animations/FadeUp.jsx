import { useEffect, useRef } from "react";
import gsap from "gsap";

export default function FadeUp({ children, delay = 0 }) {
  const el = useRef(null);

  useEffect(() => {
    gsap.fromTo(
      el.current,
      { y: 30, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 1,
        ease: "power3.out",
        delay,
      },
    );
  }, [delay]);

  return <div ref={el}>{children}</div>;
}
