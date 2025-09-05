import { useEffect, useRef, useState } from "react";
interface LazyLoadingCompProps {
  children: React.ReactNode;
  visiblity?: boolean; // optional prop if you plan to use it
}

 function LazyLoadingComp({ children, visiblity }: LazyLoadingCompProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect(); // 👈 stops observing once mounted
        }
      },
      { threshold: 0.2 }
    );
    if (ref.current) observer.observe(ref.current);
    return () =>{ observer.disconnect();
    };
  }, []);

  return (
    <div ref={ref} >
      {visible ? children : null}
    </div>
  );
}

export default LazyLoadingComp;