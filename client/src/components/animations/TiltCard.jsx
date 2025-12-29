
import React, { useRef, useState } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";

export default function TiltCard({ children, className = "", style = {} }) {
  const ref = useRef(null);
  
  // Motion values for mouse position
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  // Spring physics for smooth movement
  const mouseX = useSpring(x, { stiffness: 300, damping: 30 });
  const mouseY = useSpring(y, { stiffness: 300, damping: 30 });

  const [hovered, setHovered] = useState(false);

  // Transform mouse position to rotation
  // Adjust these multipliers to control tilt intensity
  const rotateX = useTransform(mouseY, [-0.5, 0.5], [15, -15]);
  const rotateY = useTransform(mouseX, [-0.5, 0.5], [-15, 15]);

  // Lift effect on hover (match the original CSS 'translateY(-8px)' approximate feel)
  const z = useSpring(0, { stiffness: 300, damping: 30 });
  const lift = useTransform(z, [0, 1], [0, -10]);

  // Shine effect opacity
  const shineOpacity = useTransform(mouseY, [-0.5, 0.5], [0, 0.4]);

  const handleMouseMove = (e) => {
    if (!ref.current) return;

    const rect = ref.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;

    // Calculate normalized mouse position from center (-0.5 to 0.5)
    const mouseXPos = (e.clientX - rect.left) / width - 0.5;
    const mouseYPos = (e.clientY - rect.top) / height - 0.5;

    x.set(mouseXPos);
    y.set(mouseYPos);
  };

  const handleMouseEnter = () => {
    setHovered(true);
    z.set(1);
  };

  const handleMouseLeave = () => {
    setHovered(false);
    x.set(0);
    y.set(0);
    z.set(0);
  };

  return (
    <motion.div
      ref={ref}
      className={className}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      style={{
        ...style,
        y: lift,
        perspective: 1000,
        transformStyle: "preserve-3d",
      }}
    >
      <motion.div
        style={{
          rotateX,
          rotateY,
          transformStyle: "preserve-3d",
        }}
        className="h-full w-full"
      >
        {children}
        
        {/* Holographic Shine/Glare Overlay */}
        <motion.div
          style={{
            position: "absolute",
            inset: 0,
            opacity: hovered ? shineOpacity : 0,
            background: "linear-gradient(105deg, transparent 20%, rgba(255, 255, 255, 0.4) 40%, transparent 60%)",
            zIndex: 10,
            pointerEvents: "none",
            borderRadius: "inherit",
            mixBlendMode: "overlay",
          }}
        />
      </motion.div>
    </motion.div>
  );
}
