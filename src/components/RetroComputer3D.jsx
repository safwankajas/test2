import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, RoundedBox } from "@react-three/drei";
import * as THREE from "three";

const SCREEN_W = 1024;
const SCREEN_H = 720;

// Helper to draw rounded rect on 2D screen canvas
const roundRect = (ctx, x, y, w, h, r) => {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
};

const wrapText = (ctx, text, x, y, maxWidth, lineHeight, maxLines = 6) => {
  const words = (text || "").split(/\s+/);
  let line = "";
  let lineCount = 0;
  let cy = y;

  for (let i = 0; i < words.length; i++) {
    const testLine = line ? `${line} ${words[i]}` : words[i];
    if (ctx.measureText(testLine).width > maxWidth && line) {
      ctx.fillText(line, x, cy);
      line = words[i];
      cy += lineHeight;
      lineCount++;
      if (lineCount >= maxLines - 1) {
        const rest = [line, ...words.slice(i + 1)].join(" ");
        let trimmed = rest;
        while (
          trimmed.length > 3 &&
          ctx.measureText(`${trimmed}...`).width > maxWidth
        ) {
          trimmed = trimmed.slice(0, -1);
        }
        ctx.fillText(
          trimmed.length < rest.length ? `${trimmed}...` : trimmed,
          x,
          cy
        );
        return cy + lineHeight;
      }
    } else {
      line = testLine;
    }
  }
  if (line) {
    ctx.fillText(line, x, cy);
  }
  return cy + lineHeight;
};

const drawScreenContent = ({
  ctx,
  activeTab,
  poweredOn,
  data,
}) => {
  const { siteInfo, profileInfo, skillGroups, services, awards, certifications } = data;
  const totalAwards = awards.reduce((sum, a) => sum + a.count, 0);

  // Power-off standby screen
  if (!poweredOn) {
    ctx.fillStyle = "#04050b";
    ctx.fillRect(0, 0, SCREEN_W, SCREEN_H);
    const g = ctx.createRadialGradient(
      SCREEN_W / 2,
      SCREEN_H / 2,
      10,
      SCREEN_W / 2,
      SCREEN_H / 2,
      260
    );
    g.addColorStop(0, "rgba(196, 181, 253, 0.25)");
    g.addColorStop(1, "rgba(4, 5, 11, 0)");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, SCREEN_W, SCREEN_H);

    ctx.fillStyle = "rgba(255,255,255,0.65)";
    ctx.fillRect(SCREEN_W / 2 - 120, SCREEN_H / 2 - 2, 240, 4);

    ctx.font = "600 22px Poppins, sans-serif";
    ctx.fillStyle = "rgba(170, 166, 195, 0.7)";
    ctx.textAlign = "center";
    ctx.fillText("STANDBY — CLICK POWER OR F1–F5", SCREEN_W / 2, SCREEN_H / 2 + 48);
    ctx.textAlign = "left";
    return;
  }

  // Deep CRT glass background
  const bg = ctx.createLinearGradient(0, 0, 0, SCREEN_H);
  bg.addColorStop(0, "#11132a");
  bg.addColorStop(0.55, "#0b0d20");
  bg.addColorStop(1, "#060814");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, SCREEN_W, SCREEN_H);

  // Subtle ambient phosphor glow
  const glow = ctx.createRadialGradient(
    SCREEN_W * 0.5,
    SCREEN_H * 0.42,
    40,
    SCREEN_W * 0.5,
    SCREEN_H * 0.42,
    520
  );
  glow.addColorStop(0, "rgba(145, 94, 255, 0.18)");
  glow.addColorStop(0.55, "rgba(0, 206, 168, 0.05)");
  glow.addColorStop(1, "rgba(0, 0, 0, 0)");
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, SCREEN_W, SCREEN_H);

  // Top OS Header Bar
  ctx.fillStyle = "rgba(255,255,255,0.03)";
  ctx.fillRect(0, 0, SCREEN_W, 74);
  ctx.fillStyle = "rgba(255,255,255,0.1)";
  ctx.fillRect(0, 74, SCREEN_W, 2);

  // Status dot + OS label
  ctx.fillStyle = "#00cea8";
  ctx.beginPath();
  ctx.arc(44, 37, 7, 0, Math.PI * 2);
  ctx.fill();

  ctx.font = "700 22px 'Pixelify Sans', monospace";
  ctx.fillStyle = "#fde68a";
  ctx.fillText(`${siteInfo.shortName.toUpperCase()}-OS`, 64, 44);

  // Active tab badge strip in header
  const tabLabels = [
    { id: "about", label: "ABOUT" },
    { id: "skills", label: "SKILLS" },
    { id: "services", label: "SERVICES" },
    { id: "awards", label: "AWARDS" },
    { id: "certs", label: "CERTS" },
  ];
  let tx = 415;
  ctx.font = "700 17px Poppins, sans-serif";
  tabLabels.forEach((tab) => {
    const tw = ctx.measureText(tab.label).width + 32;
    const isAct = activeTab === tab.id;
    roundRect(ctx, tx, 20, tw, 36, 10);
    ctx.fillStyle = isAct ? "#915eff" : "rgba(255,255,255,0.06)";
    ctx.fill();
    ctx.fillStyle = isAct ? "#ffffff" : "#aaa6c3";
    ctx.fillText(tab.label, tx + 16, 44);
    tx += tw + 12;
  });

  // Main Screen Views
  if (activeTab === "about") {
    ctx.font = "700 18px Poppins, sans-serif";
    ctx.fillStyle = "#00cea8";
    ctx.fillText(
      `${profileInfo.currentCompany.toUpperCase()}  ·  ${profileInfo.experienceYears} YEARS EXPERIENCE`,
      56,
      148
    );

    ctx.font = "800 54px Poppins, sans-serif";
    ctx.fillStyle = "#ffffff";
    ctx.fillText("Frontend Engineer", 56, 218);

    ctx.font = "800 44px Poppins, sans-serif";
    ctx.fillStyle = "#fde68a";
    ctx.fillText("React, Next.js & 3D UI", 56, 274);

    // Subtle divider
    ctx.fillStyle = "rgba(145, 94, 255, 0.45)";
    ctx.fillRect(56, 304, 140, 4);

    // Bio
    ctx.font = "400 22px Poppins, sans-serif";
    ctx.fillStyle = "rgba(235, 232, 255, 0.88)";
    wrapText(ctx, profileInfo.aboutBio, 56, 354, SCREEN_W - 112, 34, 5);

    // Bottom stat plaques
    const stats = [
      { v: profileInfo.experienceYears, l: "YEARS EXP", c: "#ffffff" },
      { v: String(totalAwards), l: "AWARDS", c: "#c4b5fd" },
      { v: String(certifications.length), l: "CERTS", c: "#00cea8" },
      { v: profileInfo.location.city.toUpperCase(), l: "LOCATION", c: "#fde68a" },
    ];
    let sx = 56;
    const sw = 212;
    stats.forEach((st) => {
      roundRect(ctx, sx, 566, sw, 98, 16);
      ctx.fillStyle = "rgba(145, 94, 255, 0.08)";
      ctx.fill();
      ctx.strokeStyle = "rgba(145, 94, 255, 0.35)";
      ctx.lineWidth = 2;
      ctx.stroke();

      ctx.font = "800 30px Poppins, sans-serif";
      ctx.fillStyle = st.c;
      ctx.fillText(st.v, sx + 22, 612);

      ctx.font = "600 13px Poppins, sans-serif";
      ctx.fillStyle = "#aaa6c3";
      ctx.fillText(st.l, sx + 22, 642);
      sx += sw + 20;
    });
  } else if (activeTab === "skills") {
    ctx.font = "800 42px Poppins, sans-serif";
    ctx.fillStyle = "#ffffff";
    ctx.fillText("Tech Stack & ", 56, 148);
    const offset = ctx.measureText("Tech Stack & ").width;
    ctx.fillStyle = "#00cea8";
    ctx.fillText("Skills", 56 + offset, 148);

    const cardW = 442;
    const cardH = 224;
    skillGroups.slice(0, 4).forEach((group, idx) => {
      const col = idx % 2;
      const row = Math.floor(idx / 2);
      const x = 56 + col * (cardW + 28);
      const y = 188 + row * (cardH + 28);

      roundRect(ctx, x, y, cardW, cardH, 18);
      ctx.fillStyle = "rgba(255,255,255,0.04)";
      ctx.fill();
      ctx.strokeStyle = "rgba(145, 94, 255, 0.32)";
      ctx.lineWidth = 2;
      ctx.stroke();

      ctx.font = "700 17px Poppins, sans-serif";
      ctx.fillStyle = "#fde68a";
      ctx.fillText(group.category.toUpperCase(), x + 24, y + 40);

      let px = x + 24;
      let py = y + 66;
      ctx.font = "600 17px Poppins, sans-serif";
      group.items.forEach((item) => {
        const iw = ctx.measureText(item).width + 26;
        if (px + iw > x + cardW - 20) {
          px = x + 24;
          py += 44;
        }
        roundRect(ctx, px, py, iw, 34, 8);
        ctx.fillStyle = "rgba(145, 94, 255, 0.16)";
        ctx.fill();
        ctx.strokeStyle = "rgba(196, 181, 253, 0.32)";
        ctx.lineWidth = 1.5;
        ctx.stroke();
        ctx.fillStyle = "#ffffff";
        ctx.fillText(item, px + 13, py + 23);
        px += iw + 10;
      });
    });
  } else if (activeTab === "services") {
    ctx.font = "800 42px Poppins, sans-serif";
    ctx.fillStyle = "#ffffff";
    ctx.fillText("What I ", 56, 148);
    const offset = ctx.measureText("What I ").width;
    ctx.fillStyle = "#c4b5fd";
    ctx.fillText("Build", 56 + offset, 148);

    const cardW = 442;
    const cardH = 205;
    services.slice(0, 4).forEach((svc, idx) => {
      const col = idx % 2;
      const row = Math.floor(idx / 2);
      const x = 56 + col * (cardW + 28);
      const y = 202 + row * (cardH + 30);

      roundRect(ctx, x, y, cardW, cardH, 20);
      ctx.fillStyle = "rgba(145, 94, 255, 0.08)";
      ctx.fill();
      ctx.strokeStyle = "rgba(145, 94, 255, 0.38)";
      ctx.lineWidth = 2;
      ctx.stroke();

      roundRect(ctx, x + 28, y + 28, 60, 44, 12);
      ctx.fillStyle = "rgba(0, 206, 168, 0.16)";
      ctx.fill();
      ctx.font = "800 22px 'Pixelify Sans', monospace";
      ctx.fillStyle = "#00cea8";
      ctx.fillText(`0${idx + 1}`, x + 42, y + 58);

      ctx.font = "700 27px Poppins, sans-serif";
      ctx.fillStyle = "#ffffff";
      wrapText(ctx, svc.title, x + 28, y + 122, cardW - 56, 36, 2);
    });
  } else if (activeTab === "awards") {
    ctx.font = "800 42px Poppins, sans-serif";
    ctx.fillStyle = "#ffffff";
    ctx.fillText("Awards & ", 56, 148);
    const offset = ctx.measureText("Awards & ").width;
    ctx.fillStyle = "#fde68a";
    ctx.fillText(`Recognition (${totalAwards})`, 56 + offset, 148);

    const cardW = 442;
    const cardH = 175;
    awards.forEach((award, idx) => {
      const col = idx % 2;
      const row = Math.floor(idx / 2);
      const x = 56 + col * (cardW + 28);
      const y = 216 + row * (cardH + 30);

      roundRect(ctx, x, y, cardW, cardH, 20);
      ctx.fillStyle = "rgba(255,255,255,0.04)";
      ctx.fill();
      ctx.strokeStyle = "rgba(253, 230, 138, 0.3)";
      ctx.lineWidth = 2;
      ctx.stroke();

      ctx.font = "700 26px Poppins, sans-serif";
      ctx.fillStyle = "#ffffff";
      wrapText(ctx, award.title, x + 28, y + 72, cardW - 140, 34, 2);

      roundRect(ctx, x + cardW - 110, y + 52, 82, 70, 16);
      ctx.fillStyle = "rgba(145, 94, 255, 0.25)";
      ctx.fill();
      ctx.strokeStyle = "rgba(196, 181, 253, 0.5)";
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.font = "800 34px Poppins, sans-serif";
      ctx.fillStyle = "#fde68a";
      ctx.textAlign = "center";
      ctx.fillText(`×${award.count}`, x + cardW - 69, y + 99);
      ctx.textAlign = "left";
    });
  } else if (activeTab === "certs") {
    ctx.font = "800 42px Poppins, sans-serif";
    ctx.fillStyle = "#00cea8";
    ctx.fillText("Certifications ", 56, 148);
    const offset = ctx.measureText("Certifications ").width;
    ctx.fillStyle = "#ffffff";
    ctx.fillText("& Education", 56 + offset, 148);

    let y = 198;
    certifications.forEach((cert) => {
      roundRect(ctx, 56, y, SCREEN_W - 112, 76, 14);
      ctx.fillStyle = "rgba(255,255,255,0.04)";
      ctx.fill();
      ctx.strokeStyle = "rgba(145, 94, 255, 0.28)";
      ctx.lineWidth = 2;
      ctx.stroke();

      ctx.font = "600 24px Poppins, sans-serif";
      ctx.fillStyle = "#ffffff";
      ctx.fillText(cert.name, 84, y + 46);

      ctx.font = "700 16px Poppins, sans-serif";
      ctx.fillStyle = "#c4b5fd";
      ctx.textAlign = "right";
      ctx.fillText(cert.issuer.toUpperCase(), SCREEN_W - 84, y + 45);
      ctx.textAlign = "left";
      y += 92;
    });

    if (profileInfo.alumniOf) {
      roundRect(ctx, 56, y + 8, SCREEN_W - 112, 92, 16);
      ctx.fillStyle = "rgba(0, 206, 168, 0.1)";
      ctx.fill();
      ctx.strokeStyle = "rgba(0, 206, 168, 0.4)";
      ctx.lineWidth = 2;
      ctx.stroke();

      ctx.font = "700 23px Poppins, sans-serif";
      ctx.fillStyle = "#ffffff";
      ctx.fillText(
        `${profileInfo.alumniOf.degree} ${profileInfo.alumniOf.branch} — ${profileInfo.alumniOf.name}`,
        84,
        y + 48
      );
      ctx.font = "700 18px Poppins, sans-serif";
      ctx.fillStyle = "#00cea8";
      ctx.fillText(
        `${profileInfo.alumniOf.years}  ·  ${profileInfo.alumniOf.cgpa}`,
        84,
        y + 78
      );
    }
  }

  // CRT Scanlines baked softly over screen
  ctx.fillStyle = "rgba(255, 255, 255, 0.028)";
  for (let sy = 0; sy < SCREEN_H; sy += 4) {
    ctx.fillRect(0, sy, SCREEN_W, 1);
  }

  // Subtle curved glass corner vignette
  const vig = ctx.createRadialGradient(
    SCREEN_W / 2,
    SCREEN_H / 2,
    SCREEN_W * 0.28,
    SCREEN_W / 2,
    SCREEN_H / 2,
    SCREEN_W * 0.68
  );
  vig.addColorStop(0, "rgba(0,0,0,0)");
  vig.addColorStop(1, "rgba(0,0,0,0.42)");
  ctx.fillStyle = vig;
  ctx.fillRect(0, 0, SCREEN_W, SCREEN_H);
};

const KEY_TABS = ["about", "skills", "services", "awards", "certs"];

const ComputerModel = ({ activeTab, poweredOn, onSelectTab, onCycleTab, onTogglePower, data }) => {
  const groupRef = useRef();
  const screenMatRef = useRef();
  const canvasRef = useRef(null);
  const textureRef = useRef(null);

  // Create high-DPI offscreen canvas + CanvasTexture once on mount
  useEffect(() => {
    const c = document.createElement("canvas");
    c.width = SCREEN_W;
    c.height = SCREEN_H;
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    t.minFilter = THREE.LinearFilter;
    t.magFilter = THREE.LinearFilter;

    canvasRef.current = c;
    textureRef.current = t;
    if (screenMatRef.current) {
      screenMatRef.current.map = t;
      screenMatRef.current.needsUpdate = true;
    }

    return () => {
      t.dispose();
      canvasRef.current = null;
      textureRef.current = null;
    };
  }, []);

  // Redraw CRT screen texture cleanly whenever activeTab / poweredOn / data changes
  useEffect(() => {
    const c = canvasRef.current;
    const t = textureRef.current;
    if (!c || !t) return;
    const ctx = c.getContext("2d");
    drawScreenContent({ ctx, activeTab, poweredOn, data });
    t.needsUpdate = true;
  }, [activeTab, poweredOn, data]);

  // Curved retro mouse cable connecting chassis side to mouse
  const cableGeometry = useMemo(() => {
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(2.05, -1.18, 0.25),
      new THREE.Vector3(2.55, -1.32, 0.3),
      new THREE.Vector3(2.95, -1.62, 0.9),
      new THREE.Vector3(2.75, -1.64, 1.48),
      new THREE.Vector3(2.58, -1.62, 1.62),
    ]);
    return new THREE.TubeGeometry(curve, 24, 0.028, 8, false);
  }, []);

  useEffect(() => {
    return () => {
      cableGeometry.dispose();
    };
  }, [cableGeometry]);

  // Subtle alive breathing float
  useFrame((state) => {
    if (!groupRef.current) return;
    groupRef.current.position.y =
      Math.sin(state.clock.elapsedTime * 0.85) * 0.055;
  });

  const shellColor = "#342e4d";
  const darkTrim = "#181429";
  const bezelColor = "#241f38";

  return (
    <group ref={groupRef} scale={0.96} position={[0, -0.05, 0]}>
      {/* ================= CRT MONITOR HEAD ================= */}
      <group position={[0, 0.65, -0.08]}>
        {/* Main chunky front CRT shell */}
        <RoundedBox args={[3.65, 2.72, 0.85]} radius={0.2} smoothness={4}>
          <meshStandardMaterial color={shellColor} roughness={0.62} metalness={0.18} />
        </RoundedBox>

        {/* Deep tapered rear CRT tube housing */}
        <RoundedBox
          args={[2.75, 2.02, 1.25]}
          radius={0.18}
          smoothness={4}
          position={[0, 0.04, -0.92]}
        >
          <meshStandardMaterial color={bezelColor} roughness={0.72} metalness={0.15} />
        </RoundedBox>

        {/* Rear cooling vent slots */}
        {[-0.5, -0.25, 0, 0.25, 0.5].map((vx) => (
          <mesh key={vx} position={[vx, 0.45, -1.55]}>
            <boxGeometry args={[0.08, 0.55, 0.03]} />
            <meshStandardMaterial color='#090714' roughness={0.9} />
          </mesh>
        ))}

        {/* Dark recessed inner screen bezel */}
        <RoundedBox
          args={[3.22, 2.26, 0.14]}
          radius={0.1}
          smoothness={3}
          position={[0, 0.06, 0.38]}
        >
          <meshStandardMaterial color='#090714' roughness={0.45} metalness={0.35} />
        </RoundedBox>

        {/* Live high-resolution CanvasTexture CRT Display */}
        <mesh position={[0, 0.06, 0.455]}>
          <planeGeometry args={[2.98, 2.09]} />
          <meshBasicMaterial ref={screenMatRef} toneMapped={false} />
        </mesh>

        {/* Power LED Button (clickable on real 3D bezel!) */}
        <mesh
          position={[1.42, -1.16, 0.44]}
          rotation={[Math.PI / 2, 0, 0]}
          onClick={(e) => {
            e.stopPropagation();
            onTogglePower();
          }}
        >
          <cylinderGeometry args={[0.065, 0.065, 0.06, 20]} />
          <meshStandardMaterial
            color={poweredOn ? "#00cea8" : "#ef4444"}
            emissive={poweredOn ? "#00cea8" : "#7f1d1d"}
            emissiveIntensity={poweredOn ? 1.6 : 0.4}
            roughness={0.3}
          />
        </mesh>
        <mesh position={[1.2, -1.16, 0.43]}>
          <boxGeometry args={[0.14, 0.05, 0.03]} />
          <meshStandardMaterial color='#544b75' roughness={0.5} />
        </mesh>
      </group>

      {/* Swivel Neck Stand */}
      <mesh position={[0, -0.78, -0.15]}>
        <boxGeometry args={[1.45, 0.24, 1.05]} />
        <meshStandardMaterial color={darkTrim} roughness={0.65} metalness={0.28} />
      </mesh>

      {/* ================= DESKTOP CPU CHASSIS ================= */}
      <group position={[0, -1.24, -0.05]}>
        <RoundedBox args={[4.15, 0.78, 1.98]} radius={0.1} smoothness={4}>
          <meshStandardMaterial color={shellColor} roughness={0.58} metalness={0.2} />
        </RoundedBox>
        {/* Lower dark plinth band */}
        <RoundedBox args={[4.06, 0.24, 1.92]} radius={0.05} smoothness={2} position={[0, -0.34, 0]}>
          <meshStandardMaterial color={darkTrim} roughness={0.75} metalness={0.22} />
        </RoundedBox>

        {/* Left rotary control knobs */}
        <mesh position={[-1.65, 0.06, 1.0]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.12, 0.12, 0.1, 20]} />
          <meshStandardMaterial color='#5b527e' roughness={0.45} metalness={0.35} />
        </mesh>
        <mesh position={[-1.32, 0.06, 1.0]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.09, 0.09, 0.1, 20]} />
          <meshStandardMaterial color='#5b527e' roughness={0.45} metalness={0.35} />
        </mesh>

        {/* Center disk vent slot */}
        <mesh position={[-0.35, 0.04, 0.99]}>
          <boxGeometry args={[0.92, 0.05, 0.04]} />
          <meshStandardMaterial color='#090714' roughness={0.9} />
        </mesh>

        {/* Raised Floppy Drive bay (click to cycle screens!) */}
        <group
          position={[1.08, 0.04, 0.97]}
          onClick={(e) => {
            e.stopPropagation();
            onCycleTab();
          }}
        >
          <RoundedBox args={[1.38, 0.42, 0.14]} radius={0.04} smoothness={2}>
            <meshStandardMaterial color='#1d1830' roughness={0.55} metalness={0.25} />
          </RoundedBox>
          <mesh position={[0, 0.04, 0.075]}>
            <boxGeometry args={[1.05, 0.06, 0.03]} />
            <meshStandardMaterial color='#05040a' roughness={0.9} />
          </mesh>
          {/* Eject button */}
          <mesh position={[0.42, -0.09, 0.08]}>
            <boxGeometry args={[0.18, 0.07, 0.05]} />
            <meshStandardMaterial
              color='#00cea8'
              emissive='#00cea8'
              emissiveIntensity={0.45}
              roughness={0.35}
            />
          </mesh>
        </group>

        {/* Side plug socket for mouse cable */}
        <mesh position={[2.08, 0.06, 0.3]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.055, 0.055, 0.06, 12]} />
          <meshStandardMaterial color='#94a3b8' metalness={0.75} roughness={0.3} />
        </mesh>
      </group>

      {/* ================= MECHANICAL KEYBOARD ================= */}
      <group position={[-0.18, -1.66, 1.56]} rotation={[0.1, 0, 0]}>
        <RoundedBox args={[3.95, 0.16, 1.18]} radius={0.06} smoothness={3}>
          <meshStandardMaterial color={shellColor} roughness={0.62} metalness={0.18} />
        </RoundedBox>

        {/* Top F1–F5 interactive shortcut keys (physically depress when active!) */}
        {KEY_TABS.map((tabId, i) => {
          const active = activeTab === tabId && poweredOn;
          return (
            <RoundedBox
              key={tabId}
              args={[0.56, 0.13, 0.24]}
              radius={0.03}
              smoothness={2}
              position={[-1.4 + i * 0.7, active ? 0.085 : 0.125, -0.34]}
              onClick={(e) => {
                e.stopPropagation();
                onSelectTab(tabId);
              }}
            >
              <meshStandardMaterial
                color={active ? "#915eff" : "#1d1833"}
                emissive={active ? "#915eff" : "#000000"}
                emissiveIntensity={active ? 0.7 : 0}
                roughness={0.45}
              />
            </RoundedBox>
          );
        })}

        {/* Sculpted mechanical keycap rows */}
        {[0, 0.22, 0.44].map((rowZ, rIdx) => (
          <group key={rowZ} position={[0, 0.11, -0.02 + rowZ]}>
            {Array.from({ length: rIdx === 2 ? 7 : 11 }).map((_, kIdx) => {
              const count = rIdx === 2 ? 7 : 11;
              const isSpace = rIdx === 2 && kIdx === 3;
              const x = isSpace ? 0 : -1.56 + kIdx * (3.12 / (count - 1));
              return (
                <mesh key={kIdx} position={[x, 0, 0]}>
                  <boxGeometry args={[isSpace ? 1.15 : 0.22, 0.09, 0.16]} />
                  <meshStandardMaterial color='#171329' roughness={0.65} />
                </mesh>
              );
            })}
          </group>
        ))}
      </group>

      {/* ================= WIRED RETRO MOUSE ================= */}
      <mesh geometry={cableGeometry}>
        <meshStandardMaterial color='#645b87' roughness={0.7} />
      </mesh>
      <group position={[2.58, -1.65, 1.85]} rotation={[0, -0.14, 0]}>
        <RoundedBox args={[0.56, 0.2, 0.88]} radius={0.09} smoothness={4}>
          <meshStandardMaterial color={shellColor} roughness={0.55} metalness={0.2} />
        </RoundedBox>
        <mesh position={[0, 0.095, -0.18]}>
          <boxGeometry args={[0.02, 0.025, 0.42]} />
          <meshStandardMaterial color='#090714' roughness={0.8} />
        </mesh>
      </group>

      {/* Subtle grounded pedestal shadow plane */}
      <mesh position={[0.1, -1.78, 0.35]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[3.9, 48]} />
        <meshBasicMaterial color='#915eff' transparent opacity={0.07} />
      </mesh>
    </group>
  );
};

const RetroComputer3D = ({
  activeTab,
  poweredOn,
  onSelectTab,
  onCycleTab,
  onTogglePower,
  data,
}) => {
  const containerRef = useRef(null);
  const [inView, setInView] = useState(
    () => typeof window !== "undefined" && typeof IntersectionObserver === "undefined"
  );

  // Only run the 3D render loop when the workstation is scrolled into view
  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { rootMargin: "150px 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div
      ref={containerRef}
      className='relative w-full h-[500px] xl:h-[560px] rounded-[28px] overflow-hidden border border-[#915eff]/22 bg-[radial-gradient(ellipse_at_50%_45%,rgba(145,94,255,0.16)_0%,rgba(9,7,22,0.72)_58%,rgba(5,8,22,0.92)_100%)] shadow-[0_24px_70px_rgba(0,0,0,0.65)]'
    >
      <Canvas
        frameloop={inView ? "always" : "never"}
        dpr={[1, 2]}
        camera={{ position: [0.4, 0.55, 7.6], fov: 36 }}
        resize={{ scroll: false }}
        gl={{ antialias: true, powerPreference: "high-performance" }}
        onCreated={({ gl }) => {
          gl.domElement.addEventListener(
            "webglcontextlost",
            (event) => event.preventDefault(),
            false
          );
        }}
      >
        <ambientLight intensity={1.15} />
        <hemisphereLight intensity={0.95} color='#e9d5ff' groundColor='#1e1b33' />
        <directionalLight position={[5, 7, 6]} intensity={2.1} color='#fef3c7' />
        <directionalLight position={[-6, 4, -4]} intensity={1.1} color='#915eff' />
        <directionalLight position={[0, -2, 5]} intensity={0.55} color='#00cea8' />

        <OrbitControls
          enableZoom={false}
          enablePan={false}
          enableDamping
          dampingFactor={0.06}
          minAzimuthAngle={-0.85}
          maxAzimuthAngle={0.85}
          minPolarAngle={Math.PI / 2 - 0.32}
          maxPolarAngle={Math.PI / 2 + 0.16}
        />

        <ComputerModel
          activeTab={activeTab}
          poweredOn={poweredOn}
          onSelectTab={onSelectTab}
          onCycleTab={onCycleTab}
          onTogglePower={onTogglePower}
          data={data}
        />
      </Canvas>

      {/* Subtle corner drag hint */}
      <div
        aria-hidden='true'
        className='pointer-events-none absolute top-4 left-5 flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.22em] text-secondary/70'
      >
        <span className='w-1.5 h-1.5 rounded-full bg-[#00cea8] animate-pulse' />
        <span>Drag to orbit · Click 3D keys, floppy &amp; power LED</span>
      </div>
    </div>
  );
};

export default RetroComputer3D;
