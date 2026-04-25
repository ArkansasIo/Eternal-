import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Sky, Environment, ContactShadows } from '@react-three/drei';
import { EffectComposer, Bloom, DepthOfField, Vignette, ToneMapping } from '@react-three/postprocessing';
import { useRef, useEffect } from 'react';
import * as THREE from 'three';

// input hook for keyboard
export function usePlayerControls() {
  const keys = useRef({ forward: false, backward: false, left: false, right: false });
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      switch(e.code) {
        case 'KeyW': case 'ArrowUp': keys.current.forward = true; break;
        case 'KeyS': case 'ArrowDown': keys.current.backward = true; break;
        case 'KeyA': case 'ArrowLeft': keys.current.left = true; break;
        case 'KeyD': case 'ArrowRight': keys.current.right = true; break;
      }
    };
    const handleKeyUp = (e: KeyboardEvent) => {
      switch(e.code) {
        case 'KeyW': case 'ArrowUp': keys.current.forward = false; break;
        case 'KeyS': case 'ArrowDown': keys.current.backward = false; break;
        case 'KeyA': case 'ArrowLeft': keys.current.left = false; break;
        case 'KeyD': case 'ArrowRight': keys.current.right = false; break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
    };
  }, []);
  
  // Return a getter that merges keyboard and gamepad on the fly
  return () => {
    const curr = { ...keys.current };
    const gamepads = navigator.getGamepads ? navigator.getGamepads() : [];
    const gp = gamepads[0];
    if (gp) {
      if (gp.axes[1] < -0.5 || gp.buttons[12]?.pressed) curr.forward = true;
      if (gp.axes[1] > 0.5 || gp.buttons[13]?.pressed) curr.backward = true;
      if (gp.axes[0] < -0.5 || gp.buttons[14]?.pressed) curr.left = true;
      if (gp.axes[0] > 0.5 || gp.buttons[15]?.pressed) curr.right = true;
    }
    return curr;
  };
}

// A simple tree component
function Mountain({ position, scale = 1, rotation = [0,0,0] }: any) {
  return (
    <group position={position} scale={scale} rotation={rotation}>
      <mesh castShadow receiveShadow position={[0, 10, 0]}>
        <coneGeometry args={[15, 20, 8]} />
        <meshStandardMaterial color="#4a4d4a" roughness={0.8} />
      </mesh>
      <mesh position={[4, 6, 2]} castShadow receiveShadow>
         <coneGeometry args={[10, 15, 7]} />
         <meshStandardMaterial color="#3a3d3a" roughness={0.8} />
      </mesh>
      <mesh position={[-5, 4, -4]} castShadow receiveShadow>
         <coneGeometry args={[8, 12, 6]} />
         <meshStandardMaterial color="#5a5d5a" roughness={0.9} />
      </mesh>
    </group>
  );
}

function Rock({ position, scale = 1, rotation = [0,0,0] }: any) {
  return (
    <mesh position={position} scale={scale} rotation={rotation} castShadow receiveShadow>
      <dodecahedronGeometry args={[1, 1]} />
      <meshStandardMaterial color="#6e6a62" roughness={0.9} />
    </mesh>
  );
}

function Ruins({ position, rotation = [0,0,0] }: any) {
  return (
    <group position={position} rotation={rotation}>
      <mesh position={[-2, 1, -2]} castShadow receiveShadow>
         <boxGeometry args={[1, 2, 1]} />
         <meshStandardMaterial color="#555959" roughness={1} />
      </mesh>
      <mesh position={[2, 0.5, -2]} castShadow receiveShadow>
         <boxGeometry args={[1, 1, 1.5]} />
         <meshStandardMaterial color="#555959" roughness={1} />
      </mesh>
      <mesh position={[-2, 2.5, -2]} rotation={[0,0,0.5]} castShadow receiveShadow>
         <boxGeometry args={[0.8, 2, 0.8]} />
         <meshStandardMaterial color="#555959" roughness={1} />
      </mesh>
      <mesh position={[0, 0.2, 0]} receiveShadow>
         <cylinderGeometry args={[3, 3, 0.4, 8]} />
         <meshStandardMaterial color="#444646" roughness={1} />
      </mesh>
      <mesh position={[1, 0.4, 1.5]} rotation={[0.4, 0, 0.2]} castShadow receiveShadow>
         <boxGeometry args={[1.5, 0.6, 0.8]} />
         <meshStandardMaterial color="#4a4c4c" roughness={1} />
      </mesh>
    </group>
  );
}

function GrassTuft({ position }: any) {
  return (
    <group position={position}>
      {[0, 1, 2, 3].map(i => (
        <mesh key={i} position={[Math.random()*0.6 - 0.3, 0.15, Math.random()*0.6 - 0.3]} rotation={[(Math.random()-0.5)*0.3, Math.random()*Math.PI, (Math.random()-0.5)*0.3]} castShadow>
          <coneGeometry args={[0.06, 0.4, 4]} />
          <meshStandardMaterial color="#5c9c3a" roughness={1} />
        </mesh>
      ))}
    </group>
  );
}

function PineTree({ position, scale = 1 }: { position: [number, number, number], scale?: number }) {
  return (
    <group position={position} scale={scale}>
      <mesh position={[0, 1, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.2, 0.4, 2, 6]} />
        <meshStandardMaterial color="#3a2818" roughness={0.9} />
      </mesh>
      <mesh position={[0, 2.5, 0]} castShadow receiveShadow>
        <coneGeometry args={[1.5, 3, 6]} />
        <meshStandardMaterial color="#1a3320" roughness={0.8} />
      </mesh>
      <mesh position={[0, 4.2, 0]} castShadow receiveShadow>
        <coneGeometry args={[1.1, 2.8, 6]} />
        <meshStandardMaterial color="#1f3d26" roughness={0.8} />
      </mesh>
      <mesh position={[0, 5.5, 0]} castShadow receiveShadow>
        <coneGeometry args={[0.7, 2.0, 6]} />
        <meshStandardMaterial color="#254a2e" roughness={0.8} />
      </mesh>
    </group>
  );
}

function OakTree({ position, scale = 1 }: { position: [number, number, number], scale?: number }) {
  return (
    <group position={position} scale={scale}>
      <mesh position={[0, 1.2, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.4, 0.6, 2.5, 7]} />
        <meshStandardMaterial color="#403325" roughness={0.9} />
      </mesh>
      <mesh position={[0, 3, 0]} castShadow receiveShadow>
        <dodecahedronGeometry args={[1.8, 1]} />
        <meshStandardMaterial color="#3c612d" roughness={0.8} />
      </mesh>
      <mesh position={[1.2, 3.5, 0.5]} castShadow receiveShadow>
        <dodecahedronGeometry args={[1.4, 1]} />
        <meshStandardMaterial color="#4a7338" roughness={0.8} />
      </mesh>
      <mesh position={[-1, 3.2, 1.2]} castShadow receiveShadow>
        <dodecahedronGeometry args={[1.3, 1]} />
        <meshStandardMaterial color="#305221" roughness={0.8} />
      </mesh>
      <mesh position={[0, 4.5, -0.5]} castShadow receiveShadow>
        <dodecahedronGeometry args={[1.5, 1]} />
        <meshStandardMaterial color="#558040" roughness={0.8} />
      </mesh>
    </group>
  );
}

// A medieval castle / keep building
function Castle() {
  return (
    <group position={[0, 0, -10]}>
      {/* Main Keep */}
      <mesh position={[0, 4, 0]} castShadow receiveShadow>
        <boxGeometry args={[8, 8, 8]} />
        <meshStandardMaterial color="#888c8d" roughness={0.7} />
      </mesh>
      {/* Towers */}
      {[
        [-4, 4], [4, 4], [-4, -4], [4, -4]
      ].map(([x, z], i) => (
        <group key={i} position={[x, 0, z]}>
          <mesh position={[0, 5, 0]} castShadow receiveShadow>
            <cylinderGeometry args={[1.5, 1.5, 10, 16]} />
            <meshStandardMaterial color="#7a7e7f" roughness={0.7} />
          </mesh>
          <mesh position={[0, 11, 0]} castShadow receiveShadow>
            <coneGeometry args={[2, 3, 16]} />
            <meshStandardMaterial color="#4a2a22" roughness={0.6} />
          </mesh>
        </group>
      ))}
      {/* Gatehouse */}
      <mesh position={[0, 2.5, 4.5]} castShadow receiveShadow>
        <boxGeometry args={[4, 5, 2]} />
        <meshStandardMaterial color="#7a7e7f" roughness={0.7} />
      </mesh>
      {/* Gate Area (dark entrance) */}
      <mesh position={[0, 1.5, 5.51]} receiveShadow>
        <planeGeometry args={[2, 3]} />
        <meshStandardMaterial color="#1a1a1a" roughness={0.9} />
      </mesh>
      {/* Banners */}
      <mesh position={[-1.5, 4, 5.51]} receiveShadow>
        <planeGeometry args={[0.8, 2]} />
        <meshStandardMaterial color="#8a1a1a" roughness={0.4} />
      </mesh>
      <mesh position={[1.5, 4, 5.51]} receiveShadow>
        <planeGeometry args={[0.8, 2]} />
        <meshStandardMaterial color="#1a1a8a" roughness={0.4} />
      </mesh>
    </group>
  );
}

function MarketStall({ position, color, rotation = [0, 0, 0] }: { position: [number, number, number], color: string, rotation?: [number, number, number] }) {
  return (
    <group position={position} rotation={rotation}>
      <mesh position={[0, 0.5, 0]} castShadow receiveShadow>
        <boxGeometry args={[3, 1, 1.5]} />
        <meshStandardMaterial color="#4c3d2f" roughness={0.8} />
      </mesh>
      <mesh position={[-1.4, 2, -0.6]} castShadow receiveShadow>
        <cylinderGeometry args={[0.05, 0.05, 3, 8]} />
        <meshStandardMaterial color="#3a2a1c" />
      </mesh>
      <mesh position={[1.4, 2, -0.6]} castShadow receiveShadow>
        <cylinderGeometry args={[0.05, 0.05, 3, 8]} />
        <meshStandardMaterial color="#3a2a1c" />
      </mesh>
      <mesh position={[-1.4, 1.5, 0.6]} castShadow receiveShadow>
        <cylinderGeometry args={[0.05, 0.05, 2, 8]} />
        <meshStandardMaterial color="#3a2a1c" />
      </mesh>
      <mesh position={[1.4, 1.5, 0.6]} castShadow receiveShadow>
        <cylinderGeometry args={[0.05, 0.05, 2, 8]} />
        <meshStandardMaterial color="#3a2a1c" />
      </mesh>
      {/* Roof */}
      <mesh position={[0, 2.5, 0]} rotation={[Math.PI / 12, 0, 0]} castShadow receiveShadow>
        <planeGeometry args={[3.2, 2.2]} />
        <meshStandardMaterial color={color} side={THREE.DoubleSide} />
      </mesh>
    </group>
  );
}

function Fountain({ position }: { position: [number, number, number] }) {
  const waterRef = useRef<THREE.Mesh>(null);
  
  useFrame((state) => {
    if (waterRef.current) {
      waterRef.current.rotation.z = state.clock.elapsedTime * 0.5;
    }
  });

  return (
    <group position={position}>
      <mesh position={[0, 0.3, 0]} castShadow receiveShadow rotation={[-Math.PI/2, 0, 0]}>
        <cylinderGeometry args={[2, 2.2, 0.6, 16]} />
        <meshStandardMaterial color="#9ea3a6" roughness={0.6} />
      </mesh>
      <mesh position={[0, 0.31, 0]} rotation={[-Math.PI/2, 0, 0]}>
        <circleGeometry args={[1.7, 16]} />
        <meshStandardMaterial color="#3ba5d9" roughness={0.1} metalness={0.1} />
      </mesh>
      <mesh ref={waterRef} position={[0, 0.32, 0]} rotation={[-Math.PI/2, 0, 0]}>
        <ringGeometry args={[0.5, 1.5, 16]} />
        <meshStandardMaterial color="#4dc0f9" transparent opacity={0.6} depthWrite={false} />
      </mesh>
      <mesh position={[0, 1.5, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.3, 0.5, 3, 8]} />
        <meshStandardMaterial color="#888c8d" roughness={0.5} />
      </mesh>
      <mesh position={[0, 2.8, 0]} castShadow receiveShadow rotation={[-Math.PI/2, 0, 0]}>
        <cylinderGeometry args={[0.8, 0.2, 0.2, 16]} />
        <meshStandardMaterial color="#9ea3a6" roughness={0.6} />
      </mesh>
    </group>
  )
}

function River() {
  const waterRef = useRef<THREE.Mesh>(null);
  useFrame(({ clock }) => {
    if (waterRef.current) {
      waterRef.current.position.y = -0.15 + Math.sin(clock.elapsedTime * 2) * 0.02;
    }
  });

  return (
    <group position={[-15, 0, 0]}>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.1, 0]} receiveShadow>
        <planeGeometry args={[8, 100]} />
        <meshStandardMaterial color="#423326" />
      </mesh>
      <mesh ref={waterRef} rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.15, 0]} receiveShadow>
        <planeGeometry args={[7.5, 100]} />
        <meshStandardMaterial color="#307699" transparent opacity={0.8} />
      </mesh>
    </group>
  );
}

function Bridge() {
  return (
    <group position={[-15, 0.2, 5]}>
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow castShadow>
        <planeGeometry args={[8.5, 3]} />
        <meshStandardMaterial color="#5e4933" roughness={0.8} />
      </mesh>
      {[-4, 4].map(x => (
        [-1.3, 1.3].map(z => (
          <mesh key={`${x}-${z}`} position={[x, 0.5, z]} castShadow receiveShadow>
             <cylinderGeometry args={[0.1, 0.1, 1.5, 8]} />
             <meshStandardMaterial color="#3a2a1a" />
          </mesh>
        ))
      ))}
      <mesh position={[0, 1, -1.3]} rotation={[0, 0, Math.PI / 2]} castShadow>
        <cylinderGeometry args={[0.05, 0.05, 8.5, 8]} />
        <meshStandardMaterial color="#3a2a1a" />
      </mesh>
      <mesh position={[0, 1, 1.3]} rotation={[0, 0, Math.PI / 2]} castShadow>
        <cylinderGeometry args={[0.05, 0.05, 8.5, 8]} />
        <meshStandardMaterial color="#3a2a1a" />
      </mesh>
    </group>
  );
}

function Blacksmith() {
  const fireRef = useRef<THREE.Mesh>(null);
  useFrame(({ clock }) => {
    if (fireRef.current) {
       const intensity = 1.5 + Math.sin(clock.elapsedTime * 10) * 0.5;
       (fireRef.current.material as THREE.MeshStandardMaterial).emissiveIntensity = intensity;
    }
  });

  return (
    <group position={[12, 0, 12]} rotation={[0, -Math.PI / 4, 0]}>
      <mesh position={[0, 1.5, 0]} castShadow receiveShadow>
        <boxGeometry args={[5, 3, 4]} />
        <meshStandardMaterial color="#7a7065" />
      </mesh>
      <mesh position={[0, 3.8, 0]} rotation={[0, 0, 0]} castShadow receiveShadow>
        <coneGeometry args={[4, 2, 4]} />
        <meshStandardMaterial color="#4c3d2f" />
      </mesh>
      <mesh position={[3, 1, 0]} castShadow receiveShadow>
         <boxGeometry args={[2, 2, 2]} />
         <meshStandardMaterial color="#4f4a45" />
      </mesh>
      <mesh ref={fireRef} position={[3.2, 1, 0]} castShadow receiveShadow>
         <boxGeometry args={[1.7, 1.5, 1.8]} />
         <meshStandardMaterial color="#ff5500" emissive="#ff2200" emissiveIntensity={2} />
      </mesh>
      <mesh position={[3, 3, 0]} castShadow receiveShadow>
         <cylinderGeometry args={[0.3, 0.4, 3, 8]} />
         <meshStandardMaterial color="#3a3530" />
      </mesh>
      <group position={[3, 0.5, 2]}>
        <mesh position={[0, 0, 0]} castShadow receiveShadow>
          <cylinderGeometry args={[0.3, 0.4, 1, 8]} />
          <meshStandardMaterial color="#555" />
        </mesh>
        <mesh position={[0, 0.6, 0]} castShadow receiveShadow>
          <boxGeometry args={[0.8, 0.2, 0.4]} />
          <meshStandardMaterial color="#222" metalness={0.8} />
        </mesh>
      </group>
    </group>
  );
}

function Bank() {
  return (
    <group position={[15, 0, -5]} rotation={[0, -Math.PI / 8, 0]}>
      <mesh position={[0, 2, 0]} castShadow receiveShadow>
        <boxGeometry args={[6, 4, 5]} />
        <meshStandardMaterial color="#d1c7ba" />
      </mesh>
      <mesh position={[0, 4.5, 0]} rotation={[0, Math.PI / 4, 0]} castShadow receiveShadow>
         <cylinderGeometry args={[4.5, 4.5, 2, 4]} />
         <meshStandardMaterial color="#5a2424" />
      </mesh>
      {[-2.5, 2.5].map(x => (
        <mesh key={x} position={[x, 2, 2.6]} castShadow receiveShadow>
          <cylinderGeometry args={[0.3, 0.3, 4, 8]} />
          <meshStandardMaterial color="#e5e0d8" />
        </mesh>
      ))}
      <mesh position={[0, 4.2, 2.6]} castShadow receiveShadow>
        <boxGeometry args={[6.5, 0.4, 0.6]} />
        <meshStandardMaterial color="#c2b8ab" />
      </mesh>
      <mesh position={[0, 3, 2.55]}>
         <planeGeometry args={[1.5, 0.8]} />
         <meshStandardMaterial color="#e8c238" metalness={0.6} roughness={0.3} />
      </mesh>
    </group>
  );
}

function Goblin({ position }: { position: [number, number, number] }) {
  const ref = useRef<THREE.Group>(null);
  useFrame(({ clock }) => {
    if (ref.current) {
      ref.current.rotation.y += Math.sin(clock.elapsedTime + position[0]) * 0.02;
      ref.current.position.y = Math.abs(Math.sin(clock.elapsedTime * 6 + position[0])) * 0.15;
    }
  });

  return (
    <group ref={ref} position={position}>
       <mesh position={[0, 0.4, 0]} castShadow receiveShadow>
         <boxGeometry args={[0.4, 0.8, 0.3]} />
         <meshStandardMaterial color="#366b2d" />
       </mesh>
       <mesh position={[0, 1, 0]} castShadow receiveShadow>
         <sphereGeometry args={[0.3, 8, 8]} />
         <meshStandardMaterial color="#428a36" />
       </mesh>
       <mesh position={[0.3, 0.6, 0.2]} rotation={[Math.PI / 4, 0, 0]} castShadow>
         <cylinderGeometry args={[0.02, 0.02, 1.2, 8]} />
         <meshStandardMaterial color="#5c4427" />
       </mesh>
    </group>
  );
}

function Ground() {
  return (
    <group>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.05, 0]} receiveShadow>
        <planeGeometry args={[1000, 1000]} />
        <meshStandardMaterial color="#3a5c2d" roughness={1} />
      </mesh>
    </group>
  );
}

function Patches() {
  return (
    <group position={[0, 0, 0]}>
      {/* Path to castle */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.03, -3]} receiveShadow>
        <planeGeometry args={[4, 14]} />
        <meshStandardMaterial color="#6e6255" roughness={1} />
      </mesh>
      {/* Path splitting around fountain */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.03, 5]} receiveShadow>
        <ringGeometry args={[2, 3.5, 16]} />
        <meshStandardMaterial color="#6e6255" roughness={1} />
      </mesh>
      {/* Path to market and bank */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[10, -0.03, 5]} receiveShadow>
        <planeGeometry args={[20, 2]} />
        <meshStandardMaterial color="#6e6255" roughness={1} />
      </mesh>
      {/* Path to river bridge */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[-8, -0.03, 5]} receiveShadow>
        <planeGeometry args={[16, 2]} />
        <meshStandardMaterial color="#6e6255" roughness={1} />
      </mesh>
      {/* Path to blacksmith */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[10, -0.03, 9.5]} receiveShadow>
        <planeGeometry args={[2, 9]} />
        <meshStandardMaterial color="#6e6255" roughness={1} />
      </mesh>
    </group>
  )
}

function AnimatedPlayer() {
  const playerRef = useRef<THREE.Group>(null);
  const getKeys = usePlayerControls();
  const speed = 8;
  const { camera, gl } = useThree();
  const cameraAngle = useRef(0);
  const isDraggingLeft = useRef(false);
  const isDraggingRight = useRef(false);

  useEffect(() => {
    const onMouseDown = (e: MouseEvent) => {
      if (e.target === gl.domElement) {
        if (e.button === 0) isDraggingLeft.current = true;
        if (e.button === 2) isDraggingRight.current = true;
      }
    };
    const onMouseUp = (e: MouseEvent) => {
      if (e.button === 0) isDraggingLeft.current = false;
      if (e.button === 2) isDraggingRight.current = false;
    };
    const onMouseMove = (e: MouseEvent) => {
      if (isDraggingLeft.current || isDraggingRight.current) {
        cameraAngle.current -= e.movementX * 0.005;
      }
      
      if (isDraggingRight.current && playerRef.current) {
        // In right-drag steering, character instantly faces camera direction
        playerRef.current.rotation.y = cameraAngle.current;
      }
    };
    const onContextMenu = (e: Event) => {
      if (e.target === gl.domElement) e.preventDefault();
    };

    window.addEventListener('mousedown', onMouseDown);
    window.addEventListener('mouseup', onMouseUp);
    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('contextmenu', onContextMenu);
    return () => {
      window.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('mouseup', onMouseUp);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('contextmenu', onContextMenu);
    }
  }, [gl]);

  useFrame((state, delta) => {
    if (playerRef.current) {
      const keys = getKeys();
      // Forward priority: Both mouse buttons OR W key
      const forwardMove = (isDraggingLeft.current && isDraggingRight.current) || keys.forward;
      
      const dx = (keys.right ? 1 : 0) - (keys.left ? 1 : 0);
      const dz = (keys.backward ? 1 : 0) - (forwardMove ? 1 : 0);

      const isMoving = dx !== 0 || dz !== 0;

      if (isMoving) {
        // Normalize movement vector
        const length = Math.sqrt(dx * dx + dz * dz);
        const localX = (dx / length) * speed * delta;
        const localZ = (dz / length) * speed * delta;

        const c = Math.cos(cameraAngle.current);
        const s = Math.sin(cameraAngle.current);
        
        // Rotate local input by camera yaw
        const moveX = localX * c + localZ * s;
        const moveZ = -localX * s + localZ * c;

        playerRef.current.position.x += moveX;
        playerRef.current.position.z += moveZ;

        // Apply World Boundaries
        const worldSize = 400; // Total size 800x800
        playerRef.current.position.x = THREE.MathUtils.clamp(playerRef.current.position.x, -worldSize, worldSize);
        playerRef.current.position.z = THREE.MathUtils.clamp(playerRef.current.position.z, -worldSize, worldSize);

        // Face movement direction
        const targetAngle = Math.atan2(moveX, moveZ);
        
        let currentRotation = playerRef.current.rotation.y;
        // Prevent 180+ degree snapping
        while (targetAngle - currentRotation > Math.PI) currentRotation += Math.PI * 2;
        while (targetAngle - currentRotation < -Math.PI) currentRotation -= Math.PI * 2;

        playerRef.current.rotation.y = THREE.MathUtils.lerp(currentRotation, targetAngle, 0.2);

        // Bobbing effect
        playerRef.current.position.y = Math.sin(state.clock.elapsedTime * 15) * 0.1;
      } else {
        // Idle animation
        playerRef.current.position.y = Math.sin(state.clock.elapsedTime * 4) * 0.05;
      }

      // Camera follow logic
      const radius = 10;
      camera.position.x = playerRef.current.position.x + Math.sin(cameraAngle.current) * radius;
      camera.position.z = playerRef.current.position.z + Math.cos(cameraAngle.current) * radius;
      camera.position.y = 8;
      camera.lookAt(playerRef.current.position);
    }
  });

  return (
    <group ref={playerRef} position={[0, 0, 8]}>
      <mesh position={[0, 0.8, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.3, 0.3, 1.2, 8]} />
        <meshStandardMaterial color="#1b417c" />
      </mesh>
      <mesh position={[0, 1.6, 0]} castShadow receiveShadow>
        <sphereGeometry args={[0.25, 16, 16]} />
        <meshStandardMaterial color="#f0d5b4" />
      </mesh>
      <group position={[0.4, 0.8, -0.2]} rotation={[Math.PI/4, 0, 0]}>
        <mesh position={[0, 0.5, 0]} castShadow>
          <cylinderGeometry args={[0.03, 0.03, 1.5, 8]} />
          <meshStandardMaterial color="#9ea3a6" metalness={0.8} roughness={0.2} />
        </mesh>
        <mesh position={[0, 0, 0]}>
          <boxGeometry args={[0.1, 0.3, 0.1]} />
          <meshStandardMaterial color="#3a2a1c" />
        </mesh>
      </group>
      <mesh position={[-0.4, 0.8, 0.1]} rotation={[0, Math.PI/4, 0]} castShadow>
        <boxGeometry args={[0.6, 0.8, 0.1]} />
        <meshStandardMaterial color="#6a1b1b" />
      </mesh>
      <mesh rotation={[-Math.PI/2, 0, 0]} position={[0, 0.05, 0]}>
        <ringGeometry args={[0.5, 0.6, 16]} />
        <meshBasicMaterial color="#38f55e" transparent opacity={0.6} />
      </mesh>
    </group>
  );
}

export default function WorldViewport() {
  return (
    <div className="w-full h-full relative">
      <Canvas shadows camera={{ position: [0, 12, 18], fov: 50 }}>
        <color attach="background" args={['#6baac2']} />
        <fog attach="fog" args={['#6baac2', 20, 250]} />
        
        <ambientLight intensity={0.4} />
        <directionalLight 
          position={[50, 60, 50]} 
          intensity={1.5} 
          castShadow 
          shadow-mapSize={[2048, 2048]} 
          shadow-camera-left={-80}
          shadow-camera-right={80}
          shadow-camera-top={80}
          shadow-camera-bottom={-80}
          shadow-bias={-0.0001} 
        />

        <Sky sunPosition={[200, 40, 200]} turbidity={0.5} rayleigh={0.5} />
        
        <Ground />
        <Patches />

        <Mountain position={[-40, 0, -30]} scale={1.5} rotation={[0, Math.PI/4, 0]} />
        <Mountain position={[50, 0, -20]} scale={1.2} />
        <Mountain position={[30, 0, 40]} scale={2} rotation={[0, -Math.PI/3, 0]} />
        <Mountain position={[-30, 0, 30]} scale={1.4} rotation={[0, Math.PI/6, 0]} />

        {/* Scattered large mountains for background */}
        {Array.from({ length: 15 }).map((_, i) => (
          <Mountain key={`bgm-${i}`} position={[(Math.random() - 0.5) * 800, 0, (Math.random() - 0.5) * 800]} scale={3 + Math.random() * 3} rotation={[0, Math.random() * Math.PI * 2, 0]} />
        ))}

        {/* Colossal "Erdtree" inspired massive tree in distance */}
        <group position={[150, 0, -200]} scale={20}>
          <PineTree position={[0,0,0]} />
          <mesh position={[0, 4, 0]}>
            <sphereGeometry args={[3, 16, 16]} />
            <meshStandardMaterial color="#f0d551" emissive="#d1a511" emissiveIntensity={2} />
          </mesh>
          <mesh position={[0, 1, 0]}>
            <cylinderGeometry args={[0.5, 0.8, 8, 8]} />
            <meshStandardMaterial color="#302010" />
          </mesh>
          <pointLight position={[0, 10, 0]} color="#f0d551" intensity={500} distance={150} />
        </group>

        <Ruins position={[25, 0, 15]} rotation={[0, Math.PI/3, 0]} />
        <Ruins position={[-25, 0, -15]} rotation={[0, -Math.PI/4, 0]} />

        {/* Scattered Rocks */}
        {Array.from({ length: 100 }).map((_, i) => (
          <Rock key={`rock-${i}`} position={[(Math.random() - 0.5) * 400, 0, (Math.random() - 0.5) * 400]} scale={0.5 + Math.random()} rotation={[Math.random(), Math.random(), Math.random()]} />
        ))}
        
        {/* Grass Tufts */}
        {Array.from({ length: 400 }).map((_, i) => (
          <GrassTuft key={`grass-${i}`} position={[(Math.random() - 0.5) * 400, 0, (Math.random() - 0.5) * 400]} />
        ))}

        <Castle />
        <Fountain position={[0, 0, 5]} />
        
        <River />
        <Bridge />
        
        <Blacksmith />
        <Bank />

        <MarketStall position={[7, 0, 2]} color="#b83535" rotation={[0, -Math.PI/6, 0]} />
        <MarketStall position={[9, 0, 5]} color="#3551b8" rotation={[0, -Math.PI/2, 0]} />
        <MarketStall position={[7, 0, 8]} color="#35b863" rotation={[0, Math.PI/6, 0]} />

        {/* Trees */}
        {Array.from({ length: 50 }).map((_, i) => (
           <PineTree key={`pine-${i}`} position={[(Math.random() - 0.5) * 300, 0, (Math.random() - 0.5) * 300]} scale={0.8 + Math.random() * 0.8} />
        ))}
        {Array.from({ length: 50 }).map((_, i) => (
           <OakTree key={`oak-${i}`} position={[(Math.random() - 0.5) * 300, 0, (Math.random() - 0.5) * 300]} scale={0.8 + Math.random() * 0.8} />
        ))}

        {/* Enemies */}
        {Array.from({ length: 20 }).map((_, i) => (
           <Goblin key={`gob-${i}`} position={[(Math.random() - 0.5) * 200, 0, (Math.random() - 0.5) * 200]} />
        ))}
        
        <AnimatedPlayer />
        
        <Environment preset="forest" />
        <EffectComposer>
          <Bloom luminanceThreshold={0.5} luminanceSmoothing={0.9} height={300} opacity={1.5} />
          <DepthOfField focusDistance={0} focalLength={0.02} bokehScale={2} height={480} />
          <Vignette eskil={false} offset={0.1} darkness={0.8} />
          <ToneMapping />
        </EffectComposer>

      </Canvas>

      <div className="absolute top-2 left-1/2 -translate-x-1/2 text-[10px] text-[hsl(38,40%,50%)] pointer-events-none drop-shadow-md bg-black/40 px-2 py-1 rounded border border-[hsl(38,30%,20%)] whitespace-nowrap">
        WASD to move • Left-Click to look • Right-Click to steer • Both Buttons to run
      </div>
    </div>
  );
}
