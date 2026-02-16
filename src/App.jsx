import { Suspense, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, Environment, Html, useProgress } from "@react-three/drei";
import Model from "./Model";

function Loader() {
  const { progress } = useProgress();
  return (
    <Html center style={{ color: "white", fontFamily: "sans-serif" }}>
      Loading… {progress.toFixed(0)}%
    </Html>
  );
}

export default function App() {
  const [currentScale, setCurrentScale] = useState(1);
  const [cameraPos, setCameraPos] = useState({ x: 0, y: 0, z: 0 });
  const [xray, setXray] = useState(false);
  const [selectedPart, setSelectedPart] = useState(null);

  const handleBackgroundClick = () => {
    if (selectedPart) {
      setSelectedPart(null);
    }
  };

  return (
    <div style={{ width: "100vw", height: "100vh", background: "#0b0f14" }}>
      <Canvas
        dpr={[1, 1.5]}
        frameloop="always"
        camera={{ position: [0, 0.2, 4], fov: 50 }}
        gl={{ antialias: true, powerPreference: "high-performance" }}
        onPointerMissed={handleBackgroundClick}
      >
        <ambientLight intensity={0.6} />
        <directionalLight position={[3, 5, 2]} intensity={1.2} />

        <Environment preset="city" />

        <Suspense fallback={<Loader />}>
          <Model
            color="#ffffff"
            xray={xray}
            position={[0, -0.7, 0]}
            scale={0.4}
            onScaleChange={setCurrentScale}
            onCameraChange={setCameraPos}
            selectedPart={selectedPart}
            setSelectedPart={setSelectedPart}
          />
        </Suspense>

        <OrbitControls enableDamping dampingFactor={0.08} />
      </Canvas>

      <div style={{ position: "fixed", left: 16, top: 16, color: "white", fontFamily: "monospace", fontSize: 18, fontWeight: 700, background: "rgba(0,0,0,0.7)", padding: "12px 20px", borderRadius: 8, lineHeight: 1.6 }}>
        <div>Scale: {currentScale.toFixed(3)}</div>
        <div>Cam: [{cameraPos.x.toFixed(2)}, {cameraPos.y.toFixed(2)}, {cameraPos.z.toFixed(2)}]</div>
      </div>

      <button
        onClick={() => setXray(!xray)}
        style={{
          position: "fixed",
          right: 16,
          top: 16,
          color: "white",
          fontFamily: "sans-serif",
          fontSize: 16,
          fontWeight: 600,
          background: xray ? "rgba(0,150,255,0.8)" : "rgba(0,0,0,0.7)",
          border: "2px solid rgba(255,255,255,0.3)",
          padding: "10px 20px",
          borderRadius: 8,
          cursor: "pointer",
          transition: "all 0.2s",
        }}
      >
        {xray ? "XRAY ON" : "XRAY OFF"}
      </button>

      <div style={{ position: "fixed", left: 16, bottom: 16, color: "white", fontFamily: "sans-serif", opacity: 0.85, lineHeight: 1.4 }}>
        <div style={{ fontWeight: 700 }}>Three.js + React</div>
        <div>마우스 드래그: 회전 / 휠: 줌</div>
      </div>
    </div>
  );
}
