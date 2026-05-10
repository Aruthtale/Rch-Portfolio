import { useRef, useEffect } from "react";

export function useMagneticEffect(strength = 0.4) {
  const ref = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const handleMouseMove = (e: MouseEvent) => {
      const rect = element.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      const distX = e.clientX - centerX;
      const distY = e.clientY - centerY;
      const distance = Math.sqrt(distX * distX + distY * distY);
      const magnetRadius = Math.max(rect.width, rect.height) * 1.5;

      if (distance < magnetRadius) {
        const pullX = distX * strength;
        const pullY = distY * strength;
        element.style.transform = `translate(${pullX}px, ${pullY}px)`;
        element.style.transition = "transform 0.15s ease";
      } else {
        element.style.transform = "translate(0, 0)";
        element.style.transition = "transform 0.4s ease";
      }
    };

    const handleMouseLeave = () => {
      element.style.transform = "translate(0, 0)";
      element.style.transition = "transform 0.4s ease";
    };

    window.addEventListener("mousemove", handleMouseMove);
    element.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      element.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, [strength]);

  return ref;
}
