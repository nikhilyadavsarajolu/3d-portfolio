import React, { useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Html, PerspectiveCamera } from "@react-three/drei";

function ResumeCard({ angle, radius, height, title, content, color, link }) {
  const ref = useRef();
  const [hovered, setHovered] = useState(false);

  useFrame((state, delta) => {

    const time = state.clock.elapsedTime * 0.2;
    const x = Math.cos(angle + time) * radius;
    const z = Math.sin(angle + time) * radius;
    const y = height + Math.sin(time * 0.7) * 0.2; // floating effect
    ref.current.position.set(x, y, z);

  
    ref.current.rotation.y += delta * 0.2;

  
    ref.current.scale.lerp({ x: hovered ? 1.1 : 1, y: hovered ? 1.1 : 1, z: 1 }, 0.1);
  });

  return (
    <mesh
      ref={ref}
      onPointerOver={() => setHovered(true)}
      onPointerOut={() => setHovered(false)}
    >
      <boxGeometry args={[3, 2, 0.2]} />
      <meshStandardMaterial color={color} emissive={hovered ? "#ffffff" : "#000000"} />
      <Html distanceFactor={10} style={{ pointerEvents: "auto" }}>
        <div style={{
          background: "rgba(0,0,0,0.85)",
          color: "white",
          padding: "15px",
          borderRadius: "12px",
          width: "280px",
          fontSize: "14px",
          fontFamily: "Arial, sans-serif",
          boxShadow: hovered ? "0 0 20px rgba(255,255,255,0.5)" : "0 0 10px rgba(0,0,0,0.5)",
          transition: "all 0.3s ease"
        }}>
          <h3 style={{ margin: "0 0 10px 0", fontSize: "16px" }}>{title}</h3>
          <p style={{ margin: "0 10px 10px 0" }}>{content}</p>
          {link && <a href={link} target="_blank" rel="noopener noreferrer">Open Link</a>}
        </div>
      </Html>
    </mesh>
  );
}

export default function App() {
  const cards = [
    {
      title: "Nikhil Yadav",
      content: "Email: nikhilyadavswaraj13@gmail.com | Phone: +91-6304045872",
      color: "#4b6cb7",
      link: "https://www.linkedin.com/in/nikhil-yadav-9a3a90270/",
    },
    {
      title: "Education",
      content: "B.Tech in CSE (Data Science), Swami Vivekananda Institute of Technology, 2021-2025",
      color: "#ff6f61",
    },
    {
      title: "Skills",
      content: "Java, C, Spring Boot, MySQL, REST APIs, Git, Agile, DSA, OS",
      color: "#6a0572",
    },
    {
      title: "Projects",
      content: "E-Commerce REST API, Mini Leave Management System, Spotify API, Fake Product ID System, CoDetect Fraud Detection",
      color: "#ffa500",
    },
    {
      title: "Certifications & Achievements",
      content: "Walmart, JPMorgan Chase, Accenture, GUVI, Hackerrank, YAY, Nestle",
      color: "#00b894",
    },
  ];

  return (
    <Canvas style={{ height: "100vh", background: "#1e1e1e" }}>
      <PerspectiveCamera makeDefault position={[0, 0, 15]} fov={50} />
      <ambientLight intensity={0.6} />
      <directionalLight position={[5, 5, 5]} intensity={0.8} />
      <OrbitControls enableZoom={true} />

      {cards.map((card, index) => (
        <ResumeCard
          key={index}
          angle={(index / cards.length) * Math.PI * 2}
          radius={6}
          height={0}
          title={card.title}
          content={card.content}
          color={card.color}
          link={card.link}
        />
      ))}

    </Canvas>
  );
}
