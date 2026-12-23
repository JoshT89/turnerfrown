'use client';

import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  X,
  Play,
  Pause,
  ChevronLeft,
  ChevronRight,
  CheckCircle2,
  AlertTriangle,
  Gauge,
  Dumbbell,
} from 'lucide-react';
import { Button } from '@/components/ui/button';

// All 8 exercises from Josh's routines with biomechanical keyframes (480x300 logical space, floor y=248)
export const EXERCISE_DEMOS = {
  squats: {
    id: 'squats',
    name: 'Bodyweight Squats',
    muscles: 'Quads • Glutes • Core',
    durationSec: 3.2,
    view: 'side',
    prop: 'none',
    highlightJoints: ['hip', 'knee'],
    cues: [
      'Feet shoulder-width apart, toes pointed slightly out.',
      'Push your hips back first, keeping your chest up and heels flat.',
      'Drop until thighs are roughly parallel, then drive through your heels to stand.',
    ],
    avoid: 'Letting your knees cave inward or your heels lift off the floor (a squat wedge helps if ankles are tight).',
    phases: [
      {
        label: 'Stand Tall',
        t: 0,
        joints: {
          head: [240, 82],
          neck: [240, 102],
          shoulder: [240, 114],
          elbow: [256, 146],
          wrist: [272, 166],
          hip: [236, 166],
          knee: [242, 208],
          ankle: [238, 245],
          foot: [256, 245],
        },
      },
      {
        label: 'Hips Back & Lower',
        t: 0.45,
        joints: {
          head: [252, 126],
          neck: [244, 142],
          shoulder: [238, 152],
          elbow: [276, 152],
          wrist: [312, 148],
          hip: [198, 200],
          knee: [252, 198],
          ankle: [238, 245],
          foot: [256, 245],
        },
      },
      {
        label: 'Hold Bottom',
        t: 0.58,
        joints: {
          head: [252, 128],
          neck: [244, 144],
          shoulder: [238, 154],
          elbow: [276, 154],
          wrist: [312, 150],
          hip: [196, 202],
          knee: [254, 200],
          ankle: [238, 245],
          foot: [256, 245],
        },
      },
      {
        label: 'Drive Up',
        t: 1,
        joints: {
          head: [240, 82],
          neck: [240, 102],
          shoulder: [240, 114],
          elbow: [256, 146],
          wrist: [272, 166],
          hip: [236, 166],
          knee: [242, 208],
          ankle: [238, 245],
          foot: [256, 245],
        },
      },
    ],
  },

  'jump-squats': {
    id: 'jump-squats',
    name: 'Jump Squats',
    muscles: 'Explosive Legs • Glutes • Cardio',
    durationSec: 2.6,
    view: 'side',
    prop: 'none',
    highlightJoints: ['hip', 'knee', 'ankle'],
    cues: [
      'Drop into a controlled squat with arms swinging back for momentum.',
      'Explode straight up off the floor, swinging arms upward.',
      'Land softly on the balls of your feet and sink straight back into the next rep.',
    ],
    avoid: 'Landing with stiff, locked-out knees — always absorb the landing smoothly into your hips.',
    phases: [
      {
        label: 'Load Squat',
        t: 0,
        joints: {
          head: [250, 128],
          neck: [242, 144],
          shoulder: [236, 154],
          elbow: [204, 168],
          wrist: [182, 180],
          hip: [198, 200],
          knee: [252, 198],
          ankle: [238, 245],
          foot: [256, 245],
        },
      },
      {
        label: 'Explode Up!',
        t: 0.34,
        joints: {
          head: [240, 34],
          neck: [240, 52],
          shoulder: [240, 64],
          elbow: [246, 36],
          wrist: [254, 16],
          hip: [238, 118],
          knee: [242, 160],
          ankle: [238, 196],
          foot: [250, 206],
        },
      },
      {
        label: 'Soft Landing',
        t: 0.68,
        joints: {
          head: [246, 108],
          neck: [242, 126],
          shoulder: [238, 138],
          elbow: [262, 152],
          wrist: [284, 156],
          hip: [216, 184],
          knee: [250, 200],
          ankle: [238, 245],
          foot: [256, 245],
        },
      },
      {
        label: 'Reset Squat',
        t: 1,
        joints: {
          head: [250, 128],
          neck: [242, 144],
          shoulder: [236, 154],
          elbow: [204, 168],
          wrist: [182, 180],
          hip: [198, 200],
          knee: [252, 198],
          ankle: [238, 245],
          foot: [256, 245],
        },
      },
    ],
  },

  pushups: {
    id: 'pushups',
    name: 'Push-Ups',
    muscles: 'Chest • Shoulders • Triceps • Core',
    durationSec: 2.8,
    view: 'side',
    prop: 'none',
    highlightJoints: ['shoulder', 'elbow'],
    cues: [
      'Hands slightly wider than shoulder-width, body in a straight plank line.',
      'Brace your core and squeeze your glutes so your hips stay level.',
      'Lower your chest smoothly toward the floor (elbows ~45°), then press straight back up.',
    ],
    avoid: 'Letting your lower back sag toward the floor or flaring your elbows straight out at 90°.',
    phases: [
      {
        label: 'High Plank',
        t: 0,
        joints: {
          head: [330, 174],
          neck: [314, 182],
          shoulder: [302, 188],
          elbow: [300, 218],
          wrist: [302, 246],
          hip: [236, 206],
          knee: [184, 224],
          ankle: [134, 242],
          foot: [130, 246],
        },
      },
      {
        label: 'Lower Chest',
        t: 0.48,
        joints: {
          head: [336, 216],
          neck: [318, 222],
          shoulder: [304, 226],
          elbow: [278, 214],
          wrist: [302, 246],
          hip: [236, 232],
          knee: [184, 238],
          ankle: [134, 244],
          foot: [130, 246],
        },
      },
      {
        label: 'Press Back Up',
        t: 1,
        joints: {
          head: [330, 174],
          neck: [314, 182],
          shoulder: [302, 188],
          elbow: [300, 218],
          wrist: [302, 246],
          hip: [236, 206],
          knee: [184, 224],
          ankle: [134, 242],
          foot: [130, 246],
        },
      },
    ],
  },

  'decline-pushups': {
    id: 'decline-pushups',
    name: 'Legs-Raised Push-Ups',
    muscles: 'Upper Chest • Front Shoulders • Core',
    durationSec: 2.8,
    view: 'side',
    prop: 'box',
    highlightJoints: ['shoulder', 'elbow'],
    cues: [
      'Place feet securely on a sturdy step, sofa edge, or low bench.',
      'Keep your body locked in one straight diagonal line from ankles to shoulders.',
      'Control the descent until your chest nears the floor, then drive up strong.',
    ],
    avoid: 'Dropping your head down before your chest — keep your neck neutral and eyes looking slightly forward.',
    phases: [
      {
        label: 'Elevated Plank',
        t: 0,
        joints: {
          head: [334, 178],
          neck: [318, 184],
          shoulder: [306, 188],
          elbow: [304, 218],
          wrist: [306, 246],
          hip: [240, 184],
          knee: [186, 188],
          ankle: [138, 196],
          foot: [132, 204],
        },
      },
      {
        label: 'Control Down',
        t: 0.48,
        joints: {
          head: [340, 222],
          neck: [322, 226],
          shoulder: [308, 228],
          elbow: [282, 214],
          wrist: [306, 246],
          hip: [242, 214],
          knee: [188, 206],
          ankle: [138, 196],
          foot: [132, 204],
        },
      },
      {
        label: 'Press Up',
        t: 1,
        joints: {
          head: [334, 178],
          neck: [318, 184],
          shoulder: [306, 188],
          elbow: [304, 218],
          wrist: [306, 246],
          hip: [240, 184],
          knee: [186, 188],
          ankle: [138, 196],
          foot: [132, 204],
        },
      },
    ],
  },

  burpees: {
    id: 'burpees',
    name: 'Burpees',
    muscles: 'Full Body • Conditioning • Mental Grit',
    durationSec: 3.8,
    view: 'side',
    prop: 'none',
    highlightJoints: ['shoulder', 'hip', 'knee'],
    cues: [
      'Drop into a squat and plant both hands flat on the floor in front of you.',
      'Jump (or step) your feet back into a tight plank — keep your core braced.',
      'Jump feet back toward your hands, then explode straight up with hands overhead.',
    ],
    avoid: 'Rushing so fast your lower back collapses in the plank. Step back instead of jumping if needed to stay solid.',
    phases: [
      {
        label: '1. Hands Down',
        t: 0,
        joints: {
          head: [282, 178],
          neck: [268, 188],
          shoulder: [264, 196],
          elbow: [272, 222],
          wrist: [278, 246],
          hip: [212, 210],
          knee: [244, 214],
          ankle: [222, 245],
          foot: [238, 245],
        },
      },
      {
        label: '2. Kick Back to Plank',
        t: 0.28,
        joints: {
          head: [314, 178],
          neck: [298, 186],
          shoulder: [286, 192],
          elbow: [282, 220],
          wrist: [278, 246],
          hip: [222, 210],
          knee: [172, 226],
          ankle: [126, 242],
          foot: [122, 246],
        },
      },
      {
        label: '3. Jump Feet In',
        t: 0.54,
        joints: {
          head: [282, 178],
          neck: [268, 188],
          shoulder: [264, 196],
          elbow: [272, 222],
          wrist: [278, 246],
          hip: [212, 210],
          knee: [244, 214],
          ankle: [222, 245],
          foot: [238, 245],
        },
      },
      {
        label: '4. Explode Up!',
        t: 0.78,
        joints: {
          head: [246, 36],
          neck: [246, 54],
          shoulder: [246, 66],
          elbow: [252, 38],
          wrist: [258, 16],
          hip: [244, 120],
          knee: [246, 162],
          ankle: [244, 198],
          foot: [256, 206],
        },
      },
      {
        label: 'Reset Smoothly',
        t: 1,
        joints: {
          head: [282, 178],
          neck: [268, 188],
          shoulder: [264, 196],
          elbow: [272, 222],
          wrist: [278, 246],
          hip: [212, 210],
          knee: [244, 214],
          ankle: [222, 245],
          foot: [238, 245],
        },
      },
    ],
  },

  'lateral-raise': {
    id: 'lateral-raise',
    name: 'Lateral Raise',
    muscles: 'Side Shoulders (Delts) • Upper Back',
    durationSec: 3.0,
    view: 'front',
    prop: 'dumbbells',
    highlightJoints: ['shoulderL', 'shoulderR', 'elbowL', 'elbowR'],
    cues: [
      'Stand tall with light dumbbells (or water bottles) at your sides and a slight bend in the elbows.',
      'Lead with your elbows and raise arms out to the sides until level with your shoulders.',
      'Pause briefly at the top, then lower slowly under control — don’t just drop them.',
    ],
    avoid: 'Swinging your torso with momentum or shrugging your traps up to your ears.',
    phases: [
      {
        label: 'Start Controlled',
        t: 0,
        joints: {
          head: [240, 68],
          neck: [240, 88],
          shoulderL: [214, 102],
          shoulderR: [266, 102],
          elbowL: [204, 142],
          elbowR: [276, 142],
          wristL: [202, 178],
          wristR: [278, 178],
          hipL: [224, 164],
          hipR: [256, 164],
          kneeL: [222, 206],
          kneeR: [258, 206],
          ankleL: [220, 245],
          ankleR: [260, 245],
        },
      },
      {
        label: 'Raise to Shoulder Height',
        t: 0.45,
        joints: {
          head: [240, 68],
          neck: [240, 88],
          shoulderL: [214, 102],
          shoulderR: [266, 102],
          elbowL: [172, 104],
          elbowR: [308, 104],
          wristL: [134, 108],
          wristR: [346, 108],
          hipL: [224, 164],
          hipR: [256, 164],
          kneeL: [222, 206],
          kneeR: [258, 206],
          ankleL: [220, 245],
          ankleR: [260, 245],
        },
      },
      {
        label: 'Hold & Squeeze',
        t: 0.58,
        joints: {
          head: [240, 68],
          neck: [240, 88],
          shoulderL: [214, 102],
          shoulderR: [266, 102],
          elbowL: [172, 102],
          elbowR: [308, 102],
          wristL: [134, 106],
          wristR: [346, 106],
          hipL: [224, 164],
          hipR: [256, 164],
          kneeL: [222, 206],
          kneeR: [258, 206],
          ankleL: [220, 245],
          ankleR: [260, 245],
        },
      },
      {
        label: 'Slow Lower',
        t: 1,
        joints: {
          head: [240, 68],
          neck: [240, 88],
          shoulderL: [214, 102],
          shoulderR: [266, 102],
          elbowL: [204, 142],
          elbowR: [276, 142],
          wristL: [202, 178],
          wristR: [278, 178],
          hipL: [224, 164],
          hipR: [256, 164],
          kneeL: [222, 206],
          kneeR: [258, 206],
          ankleL: [220, 245],
          ankleR: [260, 245],
        },
      },
    ],
  },

  'bent-over-row': {
    id: 'bent-over-row',
    name: 'Bent Over Row',
    muscles: 'Lats • Mid Back • Biceps • Posture',
    durationSec: 2.9,
    view: 'side',
    prop: 'dumbbell-side',
    highlightJoints: ['shoulder', 'elbow'],
    cues: [
      'Slight knee bend, hinge forward at the hips (~45°) with a flat, strong back.',
      'Let weights hang straight under your shoulders, then pull your elbows back toward your hips.',
      'Squeeze your shoulder blades together at the top before lowering smoothly.',
    ],
    avoid: 'Rounding your lower back or jerking the weight up with your hips.',
    phases: [
      {
        label: 'Hinge & Hang',
        t: 0,
        joints: {
          head: [294, 114],
          neck: [276, 124],
          shoulder: [266, 134],
          elbow: [266, 174],
          wrist: [268, 212],
          hip: [206, 164],
          knee: [228, 206],
          ankle: [220, 245],
          foot: [238, 245],
        },
      },
      {
        label: 'Pull Elbows to Hips',
        t: 0.45,
        joints: {
          head: [294, 114],
          neck: [276, 124],
          shoulder: [266, 134],
          elbow: [226, 132],
          wrist: [232, 164],
          hip: [206, 164],
          knee: [228, 206],
          ankle: [220, 245],
          foot: [238, 245],
        },
      },
      {
        label: 'Squeeze Back',
        t: 0.58,
        joints: {
          head: [294, 114],
          neck: [276, 124],
          shoulder: [266, 134],
          elbow: [224, 130],
          wrist: [230, 162],
          hip: [206, 164],
          knee: [228, 206],
          ankle: [220, 245],
          foot: [238, 245],
        },
      },
      {
        label: 'Control Down',
        t: 1,
        joints: {
          head: [294, 114],
          neck: [276, 124],
          shoulder: [266, 134],
          elbow: [266, 174],
          wrist: [268, 212],
          hip: [206, 164],
          knee: [228, 206],
          ankle: [220, 245],
          foot: [238, 245],
        },
      },
    ],
  },

  'calf-raises': {
    id: 'calf-raises',
    name: 'Calf Raises',
    muscles: 'Calves • Ankle Strength',
    durationSec: 2.6,
    view: 'side',
    prop: 'wedge',
    highlightJoints: ['ankle'],
    cues: [
      'Stand tall (on the floor or with balls of your feet on a step/wedge for extra stretch).',
      'Push up onto your toes as high as you can and squeeze your calves hard for 1 second.',
      'Lower your heels slowly back down — steady reps beat bouncy reps.',
    ],
    avoid: 'Bouncing quickly at the bottom — pause at the top and control the stretch.',
    phases: [
      {
        label: 'Heels Down (Stretch)',
        t: 0,
        joints: {
          head: [240, 74],
          neck: [240, 94],
          shoulder: [240, 106],
          elbow: [236, 140],
          wrist: [240, 168],
          hip: [238, 160],
          knee: [240, 202],
          ankle: [236, 240],
          foot: [256, 234],
        },
      },
      {
        label: 'Rise & Squeeze Top',
        t: 0.45,
        joints: {
          head: [240, 56],
          neck: [240, 76],
          shoulder: [240, 88],
          elbow: [236, 122],
          wrist: [240, 150],
          hip: [238, 142],
          knee: [240, 184],
          ankle: [244, 218],
          foot: [256, 234],
        },
      },
      {
        label: 'Hold Peak',
        t: 0.62,
        joints: {
          head: [240, 56],
          neck: [240, 76],
          shoulder: [240, 88],
          elbow: [236, 122],
          wrist: [240, 150],
          hip: [238, 142],
          knee: [240, 184],
          ankle: [244, 218],
          foot: [256, 234],
        },
      },
      {
        label: 'Lower Slowly',
        t: 1,
        joints: {
          head: [240, 74],
          neck: [240, 94],
          shoulder: [240, 106],
          elbow: [236, 140],
          wrist: [240, 168],
          hip: [238, 160],
          knee: [240, 202],
          ankle: [236, 240],
          foot: [256, 234],
        },
      },
    ],
  },
};

export const EXERCISE_DEMO_LIST = Object.values(EXERCISE_DEMOS);

// Match an exercise text line from Josh's routines to its demo ID
export function matchExerciseDemoId(exerciseText) {
  const lower = exerciseText.toLowerCase();
  if (lower.includes('jump squat')) return 'jump-squats';
  if (lower.includes('squat')) return 'squats';
  if (lower.includes('legs raised')) return 'decline-pushups';
  if (lower.includes('push-up') || lower.includes('pushup')) return 'pushups';
  if (lower.includes('burpee')) return 'burpees';
  if (lower.includes('lateral raise')) return 'lateral-raise';
  if (lower.includes('bent over row')) return 'bent-over-row';
  if (lower.includes('calph raise') || lower.includes('calf raise')) return 'calf-raises';
  return null;
}

function easeInOutSine(x) {
  return -(Math.cos(Math.PI * x) - 1) / 2;
}

function interpolatePose(phases, progress) {
  let prev = phases[0];
  let next = phases[phases.length - 1];
  for (let i = 0; i < phases.length - 1; i++) {
    if (progress >= phases[i].t && progress <= phases[i + 1].t) {
      prev = phases[i];
      next = phases[i + 1];
      break;
    }
  }
  const span = Math.max(0.0001, next.t - prev.t);
  const localT = easeInOutSine(Math.max(0, Math.min(1, (progress - prev.t) / span)));

  const joints = {};
  Object.keys(prev.joints).forEach((k) => {
    joints[k] = [
      prev.joints[k][0] + (next.joints[k][0] - prev.joints[k][0]) * localT,
      prev.joints[k][1] + (next.joints[k][1] - prev.joints[k][1]) * localT,
    ];
  });
  return { joints, label: prev.label };
}

// Reusable 60fps 2D-canvas athletic animation renderer (zero WebGL required)
export function ExerciseAnimationCanvas({
  demo,
  isPlaying = true,
  slowMo = false,
  onPhaseChange,
  onProgressChange,
  className = 'w-full aspect-[16/10] block',
}) {
  const canvasRef = useRef(null);
  const playingRef = useRef(isPlaying);
  const slowMoRef = useRef(slowMo);
  const progressRef = useRef(0);
  const phaseCbRef = useRef(onPhaseChange);
  const progressCbRef = useRef(onProgressChange);

  useEffect(() => {
    playingRef.current = isPlaying;
  }, [isPlaying]);

  useEffect(() => {
    slowMoRef.current = slowMo;
  }, [slowMo]);

  useEffect(() => {
    phaseCbRef.current = onPhaseChange;
    progressCbRef.current = onProgressChange;
  }, [onPhaseChange, onProgressChange]);

  useEffect(() => {
    progressRef.current = 0;
  }, [demo?.id]);

  useEffect(() => {
    if (!demo || !canvasRef.current) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const W = 480;
    const H = 300;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = W * dpr;
    canvas.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    let rafId;
    let lastTime = performance.now();
    let lastUiSync = 0;

    const drawSegment = (p1, p2, width, color) => {
      ctx.strokeStyle = color;
      ctx.lineWidth = width;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.beginPath();
      ctx.moveTo(p1[0], p1[1]);
      ctx.lineTo(p2[0], p2[1]);
      ctx.stroke();
    };

    const drawDumbbell = (x, y) => {
      ctx.fillStyle = '#F59E0B';
      ctx.strokeStyle = '#0A0C10';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.roundRect(x - 11, y - 5, 22, 10, 3);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#FDE68A';
      ctx.fillRect(x - 12, y - 7, 5, 14);
      ctx.fillRect(x + 7, y - 7, 5, 14);
    };

    const drawFrame = (now) => {
      rafId = requestAnimationFrame(drawFrame);
      const dt = Math.min(0.05, (now - lastTime) * 0.001);
      lastTime = now;

      if (playingRef.current) {
        const speedMult = slowMoRef.current ? 0.5 : 1;
        progressRef.current = (progressRef.current + (dt * speedMult) / demo.durationSec) % 1;
      }

      const { joints, label } = interpolatePose(demo.phases, progressRef.current);

      if (now - lastUiSync > 70) {
        lastUiSync = now;
        if (phaseCbRef.current) phaseCbRef.current(label);
        if (progressCbRef.current) progressCbRef.current(Math.round(progressRef.current * 100));
      }

      // Background
      ctx.fillStyle = '#0B0E14';
      ctx.fillRect(0, 0, W, H);

      // Subtle architectural grid
      ctx.strokeStyle = 'rgba(255,255,255,0.035)';
      ctx.lineWidth = 1;
      for (let gx = 0; gx < W; gx += 32) {
        ctx.beginPath();
        ctx.moveTo(gx, 0);
        ctx.lineTo(gx, H);
        ctx.stroke();
      }
      for (let gy = 0; gy < H; gy += 32) {
        ctx.beginPath();
        ctx.moveTo(0, gy);
        ctx.lineTo(W, gy);
        ctx.stroke();
      }

      // Ambient orange glow behind athlete
      const bgGlow = ctx.createRadialGradient(240, 160, 15, 240, 160, 165);
      bgGlow.addColorStop(0, 'rgba(249, 115, 22, 0.14)');
      bgGlow.addColorStop(1, 'rgba(11, 14, 20, 0)');
      ctx.fillStyle = bgGlow;
      ctx.fillRect(0, 0, W, H);

      // Floor baseline
      const floorY = 248;
      ctx.strokeStyle = 'rgba(249, 115, 22, 0.45)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(42, floorY);
      ctx.lineTo(W - 42, floorY);
      ctx.stroke();

      // Floor shadow
      ctx.fillStyle = 'rgba(0,0,0,0.5)';
      ctx.beginPath();
      ctx.ellipse(240, floorY + 2, 74, 6, 0, 0, Math.PI * 2);
      ctx.fill();

      // Props (bench / wedge)
      if (demo.prop === 'box') {
        ctx.fillStyle = '#1C222D';
        ctx.strokeStyle = 'rgba(245, 158, 11, 0.45)';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.roundRect(92, 204, 62, 44, 6);
        ctx.fill();
        ctx.stroke();
      } else if (demo.prop === 'wedge') {
        ctx.fillStyle = '#1E2532';
        ctx.strokeStyle = 'rgba(245, 158, 11, 0.5)';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(222, floorY);
        ctx.lineTo(268, floorY);
        ctx.lineTo(268, 232);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      }

      if (demo.view === 'front') {
        ctx.fillStyle = '#CBD5E1';
        ctx.beginPath();
        ctx.moveTo(joints.shoulderL[0], joints.shoulderL[1]);
        ctx.lineTo(joints.shoulderR[0], joints.shoulderR[1]);
        ctx.lineTo(joints.hipR[0], joints.hipR[1]);
        ctx.lineTo(joints.hipL[0], joints.hipL[1]);
        ctx.closePath();
        ctx.fill();

        drawSegment(joints.hipL, joints.kneeL, 12, '#94A3B8');
        drawSegment(joints.kneeL, joints.ankleL, 10, '#94A3B8');
        drawSegment(joints.hipR, joints.kneeR, 12, '#E2E8F0');
        drawSegment(joints.kneeR, joints.ankleR, 10, '#E2E8F0');

        drawSegment(joints.shoulderL, joints.elbowL, 10, '#F8FAFC');
        drawSegment(joints.elbowL, joints.wristL, 9, '#F8FAFC');
        drawSegment(joints.shoulderR, joints.elbowR, 10, '#F8FAFC');
        drawSegment(joints.elbowR, joints.wristR, 9, '#F8FAFC');

        drawSegment(joints.neck, [240, 102], 9, '#E2E8F0');
        ctx.fillStyle = '#F8FAFC';
        ctx.beginPath();
        ctx.arc(joints.head[0], joints.head[1], 14, 0, Math.PI * 2);
        ctx.fill();

        if (demo.prop === 'dumbbells') {
          drawDumbbell(joints.wristL[0], joints.wristL[1]);
          drawDumbbell(joints.wristR[0], joints.wristR[1]);
        }
      } else {
        const offset = (p, dx = -6, dy = 2) => [p[0] + dx, p[1] + dy];
        drawSegment(offset(joints.hip), offset(joints.knee), 11, 'rgba(148, 163, 184, 0.35)');
        drawSegment(offset(joints.knee), offset(joints.ankle), 9, 'rgba(148, 163, 184, 0.35)');
        drawSegment(offset(joints.shoulder), offset(joints.elbow), 9, 'rgba(148, 163, 184, 0.35)');
        drawSegment(offset(joints.elbow), offset(joints.wrist), 8, 'rgba(148, 163, 184, 0.35)');

        drawSegment(joints.hip, joints.knee, 13, '#CBD5E1');
        drawSegment(joints.knee, joints.ankle, 11, '#CBD5E1');
        drawSegment(joints.ankle, joints.foot, 9, '#F97316');

        drawSegment(joints.hip, joints.shoulder, 18, '#F8FAFC');
        drawSegment(joints.shoulder, joints.neck, 9, '#E2E8F0');

        ctx.fillStyle = '#F8FAFC';
        ctx.beginPath();
        ctx.arc(joints.head[0], joints.head[1], 14, 0, Math.PI * 2);
        ctx.fill();

        drawSegment(joints.shoulder, joints.elbow, 10, '#F1F5F9');
        drawSegment(joints.elbow, joints.wrist, 9, '#F1F5F9');

        if (demo.prop === 'dumbbell-side') {
          drawDumbbell(joints.wrist[0], joints.wrist[1]);
        }
      }

      (demo.highlightJoints || []).forEach((jKey) => {
        const pt = joints[jKey];
        if (!pt) return;
        ctx.fillStyle = 'rgba(249, 115, 22, 0.25)';
        ctx.beginPath();
        ctx.arc(pt[0], pt[1], 11, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#F97316';
        ctx.beginPath();
        ctx.arc(pt[0], pt[1], 4.5, 0, Math.PI * 2);
        ctx.fill();
      });
    };

    rafId = requestAnimationFrame(drawFrame);
    return () => cancelAnimationFrame(rafId);
  }, [demo]);

  return <canvas ref={canvasRef} className={className} />;
}

// Floating live mini-video preview on hover (portaled so it never gets clipped by cards)
export function ExerciseHoverPreview({ exerciseId, rect }) {
  const [mounted, setMounted] = useState(false);
  const [phaseLabel, setPhaseLabel] = useState('');

  useEffect(() => {
    setMounted(true);
  }, []);

  const demo = exerciseId ? EXERCISE_DEMOS[exerciseId] : null;
  if (!demo || !rect || !mounted) return null;

  const cardWidth = 288;
  const cardHeight = 250;
  const vw = typeof window !== 'undefined' ? window.innerWidth : 1280;
  const vh = typeof window !== 'undefined' ? window.innerHeight : 800;

  // Position cleanly above the hovered row, or below if near top of viewport
  const left = Math.max(12, Math.min(vw - cardWidth - 12, rect.left + rect.width / 2 - cardWidth / 2));
  const showAbove = rect.top > cardHeight + 18;
  const top = showAbove
    ? rect.top - cardHeight - 10
    : Math.min(vh - cardHeight - 12, rect.bottom + 10);

  return createPortal(
    <div
      style={{ top: `${top}px`, left: `${left}px`, width: `${cardWidth}px` }}
      className="fixed z-[9500] pointer-events-none rounded-2xl border border-orange-500/45 bg-[#11151C]/98 shadow-2xl shadow-black/80 overflow-hidden backdrop-blur-xl animate-scale-in"
    >
      <div className="h-[2px] w-full bg-gradient-to-r from-amber-400 via-orange-500 to-red-500" />
      <div className="relative">
        <ExerciseAnimationCanvas
          demo={demo}
          isPlaying
          slowMo={false}
          onPhaseChange={setPhaseLabel}
          className="w-full h-[168px] block"
        />
        <div className="absolute top-2 left-2 flex items-center gap-1.5 rounded-full bg-[#0A0C10]/85 border border-white/15 px-2.5 py-0.5">
          <span className="w-1.5 h-1.5 rounded-full bg-orange-400 animate-pulse" />
          <span className="font-mono text-[10px] uppercase tracking-wider text-white font-semibold">
            {phaseLabel || demo.name}
          </span>
        </div>
      </div>
      <div className="p-3 bg-[#0D1016] border-t border-white/10">
        <div className="flex items-center justify-between gap-2">
          <span className="font-display text-lg font-bold uppercase tracking-wide text-white leading-none">
            {demo.name}
          </span>
          <span className="font-mono text-[10px] text-amber-400">Click for Slow-Mo</span>
        </div>
        <p className="text-[11px] text-slate-400 mt-1 line-clamp-2 leading-snug">
          {demo.cues[0]}
        </p>
      </div>
    </div>,
    document.body
  );
}

export default function ExerciseDemoModal({ exerciseId, onClose, onSelectExercise }) {
  const [mounted, setMounted] = useState(false);
  const [isPlaying, setIsPlaying] = useState(true);
  const [slowMo, setSlowMo] = useState(false);
  const [phaseLabel, setPhaseLabel] = useState('');
  const [loopProgress, setLoopProgress] = useState(0);

  const demo = exerciseId ? EXERCISE_DEMOS[exerciseId] : null;

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    setIsPlaying(true);
  }, [exerciseId]);

  useEffect(() => {
    if (!exerciseId) return;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [exerciseId, onClose]);

  if (!demo || !mounted) return null;

  const currentIndex = EXERCISE_DEMO_LIST.findIndex((e) => e.id === demo.id);
  const goPrev = () => {
    const prev = EXERCISE_DEMO_LIST[(currentIndex - 1 + EXERCISE_DEMO_LIST.length) % EXERCISE_DEMO_LIST.length];
    onSelectExercise(prev.id);
  };
  const goNext = () => {
    const next = EXERCISE_DEMO_LIST[(currentIndex + 1) % EXERCISE_DEMO_LIST.length];
    onSelectExercise(next.id);
  };

  return createPortal(
    <div
      className="fixed inset-0 z-[10000] flex items-center justify-center bg-black/85 backdrop-blur-md p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`${demo.name} form guide`}
    >
      <div
        className="w-full max-w-2xl rounded-2xl border border-white/15 bg-[#11151C] text-white shadow-2xl overflow-hidden max-h-[92vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="h-1 w-full bg-gradient-to-r from-amber-400 via-orange-500 to-red-500" />

        {/* Header */}
        <div className="flex items-start justify-between p-5 pb-4 border-b border-white/10">
          <div>
            <div className="inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-widest text-orange-400 mb-1">
              <Dumbbell className="w-3.5 h-3.5" />
              Quick Form Clip • {currentIndex + 1} / {EXERCISE_DEMO_LIST.length}
            </div>
            <h3 className="font-display text-3xl font-extrabold uppercase tracking-wide text-white leading-none">
              {demo.name}
            </h3>
            <p className="text-xs font-mono text-slate-400 mt-1">{demo.muscles}</p>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-lg text-slate-400 hover:bg-white/10 hover:text-white transition-colors"
            aria-label="Close form clip"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Body */}
        <div className="p-5 space-y-5 overflow-y-auto">
          {/* Animated Video Player Viewport */}
          <div className="relative rounded-2xl border border-white/10 bg-[#0B0E14] overflow-hidden">
            <ExerciseAnimationCanvas
              demo={demo}
              isPlaying={isPlaying}
              slowMo={slowMo}
              onPhaseChange={setPhaseLabel}
              onProgressChange={setLoopProgress}
            />

            {/* Top-left Live Phase Pill */}
            <div className="absolute top-3 left-3 flex items-center gap-2 rounded-full bg-[#0A0C10]/85 border border-white/15 px-3 py-1 backdrop-blur-md">
              <span className={`w-2 h-2 rounded-full ${isPlaying ? 'bg-orange-400 animate-pulse' : 'bg-slate-500'}`} />
              <span className="font-mono text-[11px] uppercase tracking-wider text-white font-semibold">
                {phaseLabel || 'Ready'}
              </span>
            </div>

            {/* Top-right Speed Badge */}
            <div className="absolute top-3 right-3 rounded-full bg-[#0A0C10]/85 border border-white/15 px-2.5 py-1 font-mono text-[11px] text-amber-400">
              {slowMo ? '0.5× SLOW-MO' : '1× LOOP'}
            </div>

            {/* Bottom Video Controls Strip */}
            <div className="bg-[#0D1016]/95 border-t border-white/10 px-4 py-3 space-y-2.5">
              {/* Progress Scrub Bar */}
              <div className="h-1.5 w-full rounded-full bg-white/10 overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-amber-400 to-orange-500 transition-all duration-75"
                  style={{ width: `${loopProgress}%` }}
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <Button
                    size="sm"
                    onClick={() => setIsPlaying((p) => !p)}
                    className="rounded-lg bg-orange-500 hover:bg-orange-400 text-slate-950 font-bold h-8 px-3 text-xs"
                  >
                    {isPlaying ? (
                      <>
                        <Pause className="w-3.5 h-3.5 mr-1" /> Pause
                      </>
                    ) : (
                      <>
                        <Play className="w-3.5 h-3.5 mr-1" /> Play
                      </>
                    )}
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => setSlowMo((s) => !s)}
                    className={`rounded-lg h-8 px-3 text-xs border ${
                      slowMo
                        ? 'border-amber-500/60 bg-amber-500/15 text-amber-300'
                        : 'border-white/15 bg-white/5 text-slate-300 hover:bg-white/10'
                    }`}
                  >
                    <Gauge className="w-3.5 h-3.5 mr-1" />
                    {slowMo ? 'Normal Speed' : '0.5× Slow-Mo'}
                  </Button>
                </div>

                <div className="flex items-center gap-1.5">
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={goPrev}
                    className="rounded-lg border-white/15 bg-white/5 hover:bg-white/10 text-slate-200 h-8 px-2.5 text-xs"
                  >
                    <ChevronLeft className="w-4 h-4 mr-0.5" /> Prev
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={goNext}
                    className="rounded-lg border-white/15 bg-white/5 hover:bg-white/10 text-slate-200 h-8 px-2.5 text-xs"
                  >
                    Next <ChevronRight className="w-4 h-4 ml-0.5" />
                  </Button>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Exercise Pill Switcher */}
          <div className="flex flex-wrap gap-1.5">
            {EXERCISE_DEMO_LIST.map((item) => (
              <button
                key={item.id}
                onClick={() => onSelectExercise(item.id)}
                className={`rounded-lg px-2.5 py-1 text-[11px] font-mono border transition-all ${
                  item.id === demo.id
                    ? 'border-orange-500/60 bg-orange-500/15 text-orange-300 font-semibold'
                    : 'border-white/10 bg-[#0B0E14] text-slate-400 hover:border-white/25 hover:text-slate-200'
                }`}
              >
                {item.name}
              </button>
            ))}
          </div>

          {/* Key Form Cues + Common Mistake */}
          <div className="grid sm:grid-cols-12 gap-4">
            <div className="sm:col-span-7 rounded-xl border border-white/10 bg-[#0B0E14] p-4">
              <h4 className="font-mono text-[11px] uppercase tracking-widest text-emerald-400 mb-2.5">
                Quick Form Cues
              </h4>
              <ul className="space-y-2">
                {demo.cues.map((cue, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-xs sm:text-sm text-slate-200 leading-relaxed">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                    <span>{cue}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="sm:col-span-5 rounded-xl border border-amber-500/25 bg-amber-500/[0.06] p-4">
              <h4 className="flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-widest text-amber-400 mb-2">
                <AlertTriangle className="w-3.5 h-3.5" />
                Watch Out For
              </h4>
              <p className="text-xs sm:text-sm text-amber-100/90 leading-relaxed">
                {demo.avoid}
              </p>
            </div>
          </div>

          <p className="text-[11px] text-slate-500 leading-relaxed border-t border-white/[0.06] pt-3">
            <strong className="text-slate-400">Basic visual guide only:</strong> Josh is not a doctor or certified personal trainer. Warm up properly, work within your limits, consult a medical professional if you have injuries or health conditions, and stop immediately if you feel pain or dizziness.
          </p>
        </div>
      </div>
    </div>,
    document.body
  );
}
