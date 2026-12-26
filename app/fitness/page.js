'use client';

import { useState, useEffect } from 'react';
import Modal from '@/components/Modal';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import {
  Dumbbell,
  Play,
  Pause,
  RotateCcw,
  Clock,
  Target,
  Zap,
  Users,
  ExternalLink,
  X,
  Shuffle,
  Timer,
  CheckCircle2,
  Circle,
  Trophy,
  MessageSquare,
  Video,
} from 'lucide-react';
import MateCheckInModal from '@/components/MateCheckInModal';
import ExerciseDemoModal, {
  ExerciseHoverPreview,
  matchExerciseDemoId,
} from '@/components/ExerciseDemoModal';

export default function FitnessPage() {
  const [activeTab, setActiveTab] = useState('bullyjuice');
  const [playingVideo, setPlayingVideo] = useState(null);
  const [highlightedId, setHighlightedId] = useState(null);
  const [mateModalOpen, setMateModalOpen] = useState(false);

  // Live Workout Session State
  const [activeRoutine, setActiveRoutine] = useState(null);
  const [doneExercises, setDoneExercises] = useState({});
  const [elapsedSec, setElapsedSec] = useState(0);
  const [stopwatchRunning, setStopwatchRunning] = useState(false);
  const [restSecondsLeft, setRestSecondsLeft] = useState(0);
  const [restTotal, setRestTotal] = useState(90);

  // Exercise Form Clip Hover & Modal state
  const [hoveredDemo, setHoveredDemo] = useState({ id: null, rect: null });
  const [activeDemoId, setActiveDemoId] = useState(null);

  const routineAllDone = activeRoutine && activeRoutine.exercises.every((_, idx) => doneExercises[idx]);

  // Use elapsed time so a throttled background tab does not lose seconds.
  const [startedAt, setStartedAt] = useState(null);
  const [restUntil, setRestUntil] = useState(0);
  useEffect(() => {
    if (!activeRoutine || !stopwatchRunning || routineAllDone) return;
    const start = startedAt ?? Date.now();
    const id = setInterval(() => setElapsedSec(Math.max(0, Math.floor((Date.now() - start) / 1000))), 250);
    return () => clearInterval(id);
  }, [activeRoutine, stopwatchRunning, startedAt, routineAllDone]);

  useEffect(() => {
    if (!restUntil || !activeRoutine || routineAllDone) return;
    const id = setInterval(() => {
      const remaining = Math.max(0, Math.ceil((restUntil - Date.now()) / 1000));
      setRestSecondsLeft(remaining);
      if (!remaining) clearInterval(id);
    }, 250);
    return () => clearInterval(id);
  }, [activeRoutine, restUntil, routineAllDone]);

  const formatTime = (sec) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  const getYouTubeVideoId = (url) => {
    const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/;
    const match = url.match(regExp);
    return match && match[2].length === 11 ? match[2] : null;
  };

  const bullyJuiceVideos = [
    {
      id: 1,
      title: '10-Minute HIIT Cardio',
      duration: '10:32',
      difficulty: 'Advanced',
      url: 'https://www.youtube.com/watch?v=uTo2m16eJqI&t=10s',
      description: 'Intense intervals with short breaks. Take extra rest or choose a gentler session if needed.',
    },
    {
      id: 2,
      title: 'No-Equipment Strength Builder',
      duration: '31:14',
      difficulty: 'Intermediate',
      url: 'https://www.youtube.com/watch?v=vjH7jcPbtfE',
      description: 'Try these bodyweight exercises at your own pace, adapting them to your ability.',
    },
    {
      id: 3,
      title: 'Full-Body HIIT with Dumbbells',
      duration: '30:46',
      difficulty: 'Advanced',
      url: 'https://www.youtube.com/watch?v=C9r2LyFkWbI',
      description: 'Tougher interval session with weights if you want to push yourself a bit harder.',
    },
  ];

  const joshRoutines = [
    {
      id: 1,
      title: 'The Foundation Builder Bodyweight',
      type: 'Strength',
      duration: '15-20 min',
      exercises: [
        'Squats: 3 sets at a comfortable pace',
        'Push-ups: 3 sets at a comfortable pace',
        '1 to 2 minute rest between sets',
        'Repeat if you have time',
      ],
      description: "Good place to start if you're getting back into it — simple bodyweight basics.",
    },
    {
      id: 2,
      title: 'Energy and Strength Builder',
      type: 'HIIT',
      duration: '20-30 min',
      exercises: [
        'Burpees: 3 sets at a comfortable pace',
        'Push-ups: legs raised 3 sets at a comfortable pace',
        'Jump Squats: 3 sets at a comfortable pace',
        'Push-ups: 4 sets at a comfortable pace',
      ],
      description: 'A step up when you want to get a proper sweat on and build strength.',
    },
    {
      id: 3,
      title: 'Become the Beast',
      type: 'Intense',
      duration: '30-40 min',
      exercises: [
        'Burpees: 3 sets at a comfortable pace',
        'Lateral Raise: 4 sets at a comfortable pace',
        'Jump Squats: 3 sets at a comfortable pace',
        'Bent Over Row: 3 sets at a comfortable pace',
        'Calf Raises: 4 sets at a comfortable pace',
        'Push-ups: 4 sets at a comfortable pace',
      ],
      description: 'Use secure equipment and a weight you can control throughout each movement.',
    },
  ];

  const getDifficultyStyle = (difficulty) => {
    switch (difficulty) {
      case 'Beginner':
        return 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40';
      case 'Intermediate':
        return 'bg-amber-500/20 text-amber-300 border-amber-500/40';
      case 'Advanced':
        return 'bg-red-500/20 text-red-300 border-red-500/40';
      default:
        return 'bg-slate-500/20 text-slate-300 border-slate-500/40';
    }
  };

  const getTypeStyle = (type) => {
    switch (type) {
      case 'Strength':
        return 'bg-sky-500/15 text-sky-300 border-sky-500/35';
      case 'HIIT':
        return 'bg-orange-500/15 text-orange-300 border-orange-500/35';
      case 'Endurance':
        return 'bg-emerald-500/15 text-emerald-300 border-emerald-500/35';
      case 'Intense':
        return 'bg-red-500/15 text-red-300 border-red-500/35';
      default:
        return 'bg-slate-500/15 text-slate-300 border-slate-500/35';
    }
  };

  const switchTab = (tab) => {
    setPlayingVideo(null);
    setActiveTab(tab);
  };

  const startRoutineSession = (routine) => {
    setActiveRoutine(routine);
    setDoneExercises({});
    setElapsedSec(0);
    setStartedAt(Date.now());
    setRestUntil(0);
    setStopwatchRunning(true);
    setRestSecondsLeft(0);
  };

  const closeRoutineSession = () => {
    setActiveRoutine(null);
    setStopwatchRunning(false);
    setRestSecondsLeft(0);
  };

  const startRest = (seconds) => {
    setRestUntil(Date.now() + seconds * 1000);
    setRestTotal(seconds);
    setRestSecondsLeft(seconds);
  };

  const pickRandomSession = () => {
    const pool = [
      ...bullyJuiceVideos.map((v) => ({ tab: 'bullyjuice', key: `video-${v.id}` })),
      ...joshRoutines.map((r) => ({ tab: 'josh', key: `routine-${r.id}` })),
    ];
    const pick = pool[Math.floor(Math.random() * pool.length)];
    switchTab(pick.tab);
    setHighlightedId(pick.key);
    setTimeout(() => {
      const el = document.getElementById(pick.key);
      if (el) el.scrollIntoView({ behavior: 'auto', block: 'center' });
    }, 100);
  };

  const optionalEquipment = (
    <>
      Optional equipment from Amazon UK includes{' '}
      <a
        href="https://www.amazon.co.uk/dp/B0CHJ69WWD"
        target="_blank"
        rel="noopener noreferrer"
        className="text-amber-400 hover:text-amber-300 underline underline-offset-2 font-medium"
      >
        weights
      </a>
      ,{' '}
      <a
        href="https://www.amazon.co.uk/dp/B0DP2JVSNP"
        target="_blank"
        rel="noopener noreferrer"
        className="text-amber-400 hover:text-amber-300 underline underline-offset-2 font-medium"
      >
        squat wedge
      </a>{' '}
      and{' '}
      <a
        href="https://www.amazon.co.uk/dp/B07B8LQ6HR"
        target="_blank"
        rel="noopener noreferrer"
        className="text-amber-400 hover:text-amber-300 underline underline-offset-2 font-medium"
      >
        stands
      </a>
    </>
  );

  return (
    <div className="min-h-screen bg-[#0A0C10]">
      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-white/[0.06] bg-gradient-to-b from-[#17110D] via-[#100D0B] to-[#0A0C10] py-16 lg:py-24">
        <div className="absolute inset-0 bg-grid-pattern opacity-50 pointer-events-none" />
        <div className="absolute top-0 left-1/3 w-96 h-96 bg-orange-500/12 rounded-full blur-3xl pointer-events-none" />

        <div className="relative container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center transition-all duration-700 animate-slide-up">
            <div className="inline-flex items-center gap-2 rounded-full border border-orange-500/35 bg-orange-500/10 px-3.5 py-1 text-xs font-mono uppercase tracking-widest text-orange-300 mb-5">
              <Dumbbell className="w-3.5 h-3.5" />
              At-Home Fitness
            </div>

            <h1 className="font-display text-6xl sm:text-7xl lg:text-8xl font-extrabold uppercase leading-[0.9] tracking-tight text-white mb-6">
              <span className="text-gradient-iron">FITNESS</span>
            </h1>

            <p className="text-lg lg:text-2xl text-slate-300 mb-8 max-w-2xl mx-auto">
              Simple home workouts to get moving and clear your head. No gym needed.
            </p>

            <div className="flex flex-wrap justify-center gap-3 mb-9">
              <div className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-4 py-2.5 text-sm font-medium text-slate-200">
                <Zap className="w-4 h-4 text-amber-400" />
                <span>Quick Workouts</span>
              </div>
              <div className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-4 py-2.5 text-sm font-medium text-slate-200">
                <Target className="w-4 h-4 text-orange-400" />
                <span>At-Home Options</span>
              </div>
              <div className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-4 py-2.5 text-sm font-medium text-slate-200">
                <Users className="w-4 h-4 text-sky-400" />
                <span>No Fancy Gear</span>
              </div>
            </div>

            {/* Fun Extra: No-Excuses Session Randomiser */}
            <div className="flex flex-wrap items-center justify-center gap-3">
              <Button
                size="lg"
                onClick={pickRandomSession}
                className="rounded-full bg-orange-500 hover:bg-orange-400 text-slate-950 font-bold px-7 py-6 text-base shadow-lg shadow-orange-500/20"
              >
                <Shuffle className="w-4 h-4 mr-2" />
                Can&apos;t Decide? Pick My Session
              </Button>
              <Button
                size="lg"
                variant="outline"
                onClick={() => setMateModalOpen(true)}
                className="rounded-full border-white/15 bg-white/[0.04] hover:bg-white/10 text-white font-semibold px-6 py-6 text-base"
              >
                <MessageSquare className="w-4 h-4 mr-2 text-amber-400" />
                Invite a Mate to Train
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Content Sections */}
      <section className="py-16 lg:py-20">
        <div className="container mx-auto px-4">
          <p className="text-center text-sm text-slate-300 mx-auto max-w-2xl mb-6">
            Warm up first and work within your limits. Stop if you feel pain or become unwell. If you have an injury, health condition or doubts, seek professional advice first.{' '}
            <a href="https://www.nhs.uk/live-well/exercise/how-to-warm-up-before-exercising/" className="text-orange-300 underline">NHS warm-up guide</a>
          </p>
          <Tabs value={activeTab} onValueChange={switchTab} className="max-w-6xl mx-auto">
            <TabsList className="grid w-full max-w-xl mx-auto grid-cols-2 mb-14 h-14 p-1.5 rounded-2xl bg-[#12161D] border border-white/10">
              <TabsTrigger
                value="bullyjuice"
                className="rounded-xl text-sm sm:text-base font-bold data-[state=active]:bg-orange-500 data-[state=active]:text-slate-950 text-slate-300"
              >
                BullyJuice Videos
              </TabsTrigger>
              <TabsTrigger
                value="josh"
                className="rounded-xl text-sm sm:text-base font-bold data-[state=active]:bg-orange-500 data-[state=active]:text-slate-950 text-slate-300"
              >
                Josh&apos;s Routines
              </TabsTrigger>
            </TabsList>

            {/* BullyJuice Videos Section */}
            <TabsContent value="bullyjuice">
              <div className="animate-fade-in">
                <div className="text-center mb-12">
                  <span className="font-mono text-xs uppercase tracking-[0.2em] text-orange-400 block mb-2">
                    Follow-Along Sessions
                  </span>
                  <h2 className="font-display text-4xl sm:text-5xl font-extrabold uppercase text-white mb-3">
                    BullyJuice <span className="text-gradient-iron">Routines</span>
                  </h2>
                  <p className="text-lg text-slate-400 max-w-2xl mx-auto">
                    Choosing Load YouTube connects to Google, which receives your IP address and may use cookies or storage. Stop Video removes the player. You can skip this and use Josh&apos;s routines instead.{' '}
                    <Link className="text-orange-300 underline" href="/cookie-policy">Video privacy</Link>
                  </p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-7">
                  {bullyJuiceVideos.map((video) => {
                    const videoId = getYouTubeVideoId(video.url);
                    const isPlaying = playingVideo === video.id;
                    const isPicked = highlightedId === `video-${video.id}`;

                    return (
                      <div
                        key={video.id}
                        id={`video-${video.id}`}
                        className={`surface-card rounded-2xl overflow-hidden flex flex-col transition-all duration-300 hover:-translate-y-1 ${
                          isPicked
                            ? 'ring-2 ring-amber-400 border-amber-400/70 shadow-2xl shadow-amber-500/15'
                            : 'hover:border-orange-500/40'
                        }`}
                      >
                        {isPicked && (
                          <div className="bg-amber-500 text-slate-950 text-center py-1 text-[11px] font-mono font-bold uppercase tracking-widest">
                            Picked For You — Give It a Go
                          </div>
                        )}
                        <div className="relative">
                          {isPlaying ? (
                            <div className="aspect-video relative bg-black">
                              <iframe
                                className="w-full h-full"
                                src={`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0`}
                                title={video.title}
                                frameBorder="0"
                                referrerPolicy="strict-origin"
                                allow="autoplay; encrypted-media; picture-in-picture"
                                allowFullScreen
                              />
                              <button
                                onClick={() => setPlayingVideo(null)}
                                className="absolute top-2 right-2 bg-black/80 text-white p-1.5 rounded-full hover:bg-black transition-colors border border-white/20"
                                aria-label="Stop video"
                              >
                                <X className="w-4 h-4" />
                              </button>
                            </div>
                          ) : (
                            <button
                              type="button"
                              aria-label={`Load YouTube player for ${video.title}`}
                              className="aspect-video w-full relative group bg-gradient-to-br from-orange-950 via-slate-900 to-black block"
                              onClick={() => setPlayingVideo(video.id)}
                            >
                              <span className="absolute inset-0 bg-grid-pattern" />
                              <div className="absolute inset-0 bg-gradient-to-t from-[#0A0C10] via-black/35 to-black/20 group-hover:via-black/20 transition-all duration-300" />
                              <div className="absolute inset-0 flex items-center justify-center">
                                <div className="w-16 h-16 rounded-full bg-orange-500/90 group-hover:bg-orange-400 group-hover:scale-110 transition-all duration-300 flex items-center justify-center shadow-xl shadow-orange-500/30">
                                  <Play className="w-7 h-7 text-slate-950 fill-slate-950 ml-1" />
                                </div>
                              </div>
                              <span className="absolute bottom-3 left-3 font-mono text-xs text-orange-200">Load YouTube</span>
                            </button>
                          )}

                          {!isPlaying && (
                            <>
                              <Badge className={`absolute top-3 left-3 border font-mono text-[11px] backdrop-blur-md ${getDifficultyStyle(video.difficulty)}`}>
                                {video.difficulty}
                              </Badge>
                              <div className="absolute bottom-3 right-3 bg-[#0A0C10]/85 border border-white/10 text-white px-2.5 py-1 rounded-lg font-mono text-xs flex items-center gap-1.5">
                                <Clock className="w-3 h-3 text-amber-400" />
                                {video.duration}
                              </div>
                            </>
                          )}
                        </div>

                        <div className="p-6 flex flex-col flex-1 justify-between">
                          <div>
                            <h3 className="font-display text-2xl font-bold uppercase tracking-wide text-white mb-2">
                              {video.title}
                            </h3>
                            <p className="text-sm text-slate-400 leading-relaxed mb-6">
                              {video.description}
                            </p>
                          </div>

                          <div className="flex gap-2">
                            <Button
                              className="flex-1 rounded-xl bg-orange-500 hover:bg-orange-400 text-slate-950 font-bold"
                              onClick={() =>
                                setPlayingVideo(isPlaying ? null : video.id)
                              }
                            >
                              <Play className="w-4 h-4 mr-2" />
                              {isPlaying ? 'Stop Video' : 'Load YouTube'}
                            </Button>
                            <Button
                              variant="outline"
                              className="rounded-xl border-white/15 bg-white/5 hover:bg-white/10 text-slate-200 flex-shrink-0"
                              asChild
                            >
                              <a href={video.url} target="_blank" rel="noopener noreferrer" aria-label={`Open ${video.title} on YouTube`}>
                                <ExternalLink className="w-4 h-4" />
                              </a>
                            </Button>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </TabsContent>

            {/* Josh's Routines Section */}
            <TabsContent value="josh">
              <div className="animate-fade-in">
                <div className="text-center mb-12">
                  <span className="font-mono text-xs uppercase tracking-[0.2em] text-amber-400 block mb-2">
                    Home Iron &amp; Bodyweight
                  </span>
                  <h2 className="font-display text-4xl sm:text-5xl font-extrabold uppercase text-white mb-3">
                    Josh&apos;s <span className="text-gradient-iron">At-Home Routines</span>
                  </h2>
                  <p className="text-lg text-slate-400 max-w-2xl mx-auto">
                    Designed to be done at home, every other day. Help to get into a routine and you will be shocked how quickly
                    you can see changes. Highlighted some cost effective equipment that really helps.
                  </p>
                  <div className="mt-5 flex justify-center">
                    <Button
                      variant="outline"
                      onClick={() => setActiveDemoId('squats')}
                      className="rounded-full border-orange-500/35 bg-orange-500/10 hover:bg-orange-500/20 text-orange-300 font-semibold text-xs sm:text-sm px-5"
                    >
                      <Video className="w-4 h-4 mr-2" />
                      Browse All 8 Form Clips
                    </Button>
                  </div>
                  <p className="text-xs text-slate-400 max-w-2xl mx-auto mt-4 leading-relaxed">
                    <strong className="text-slate-400">Heads up:</strong> I&apos;m not a doctor or certified PT — these routines and quick form clips are simply what worked for me. Check with a medical professional before starting new exercise if you have injuries or health conditions, and stop immediately if anything hurts.{' '}
                    <Link href="/legal" className="text-amber-400/90 underline underline-offset-2">
                      Read full disclaimer
                    </Link>
                    .
                    <span className="block mt-3">{optionalEquipment}.</span>
                  </p>
                </div>

                <div className="grid lg:grid-cols-2 xl:grid-cols-3 gap-7">
                  {joshRoutines.map((routine) => {
                    const isPicked = highlightedId === `routine-${routine.id}`;
                    return (
                      <div
                        key={routine.id}
                        id={`routine-${routine.id}`}
                        className={`surface-card rounded-2xl overflow-hidden flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 ${
                          isPicked
                            ? 'ring-2 ring-amber-400 border-amber-400/70 shadow-2xl shadow-amber-500/15'
                            : 'hover:border-orange-500/40'
                        }`}
                      >
                        <div>
                          {isPicked && (
                            <div className="bg-amber-500 text-slate-950 text-center py-1 text-[11px] font-mono font-bold uppercase tracking-widest">
                              Picked For You — Let&apos;s Go
                            </div>
                          )}
                          <div className="bg-gradient-to-r from-[#1A1512] to-[#13161D] border-b border-white/[0.08] p-6">
                            <div className="flex justify-between items-start gap-3 mb-3">
                              <h3 className="font-display text-2xl sm:text-3xl font-bold uppercase tracking-wide text-white leading-tight">
                                {routine.title}
                              </h3>
                              <Badge className={`border font-mono text-[11px] flex-shrink-0 ${getTypeStyle(routine.type)}`}>
                                {routine.type}
                              </Badge>
                            </div>
                            <div className="inline-flex items-center gap-1.5 font-mono text-xs text-slate-400">
                              <Clock className="w-3.5 h-3.5 text-orange-400" />
                              <span>{routine.duration}</span>
                            </div>
                          </div>

                          <div className="p-6">
                            <p className="text-sm text-slate-400 mb-6 leading-relaxed">
                              {routine.description}
                            </p>
                            <div className="space-y-3 mb-6">
                              <div className="flex items-center justify-between">
                                <h4 className="font-mono text-xs uppercase tracking-widest text-slate-400">
                                  Exercises:
                                </h4>
                                <span className="font-mono text-[10px] text-orange-400/80">
                                  Hover for demo • Click for slow-mo
                                </span>
                              </div>
                              <ul className="space-y-2.5">
                                {routine.exercises.map((exercise, idx) => {
                                  const demoId = matchExerciseDemoId(exercise);
                                  return (
                                    <li
                                      key={idx}
                                      onMouseEnter={(e) => {
                                        if (!demoId || window.matchMedia('(prefers-reduced-motion: reduce), (hover: none)').matches) return;
                                        setHoveredDemo({
                                          id: demoId,
                                          rect: e.currentTarget.getBoundingClientRect(),
                                        });
                                      }}
                                      onMouseLeave={() => {
                                        if (demoId) setHoveredDemo({ id: null, rect: null });
                                      }}
                                      className={`relative flex items-start justify-between gap-2.5 rounded-xl bg-[#0B0E14] border px-3.5 py-2.5 text-sm text-slate-200 transition-all ${
                                        demoId
                                          ? 'border-white/[0.08] hover:border-orange-500/50 hover:bg-orange-500/[0.06] cursor-pointer group/ex'
                                          : 'border-white/[0.06]'
                                      }`}
                                    >
                                      <div className="flex items-start gap-2.5">
                                        <Target className="w-4 h-4 mt-0.5 text-orange-400 flex-shrink-0" />
                                        <span>{exercise}</span>
                                      </div>
                                      {demoId && (
                                        <button
                                          aria-label={`Demo: Watch form clip for ${exercise.split(':')[0]}`}
                                          onClick={() => {
                                            setHoveredDemo({ id: null, rect: null });
                                            setActiveDemoId(demoId);
                                          }}
                                          className="after:absolute after:inset-0 inline-flex items-center gap-1 rounded-md bg-orange-500/15 border border-orange-500/30 px-2 py-0.5 text-[10px] font-mono uppercase tracking-wider text-orange-300 flex-shrink-0 mt-0.5 group-hover/ex:bg-orange-500 group-hover/ex:text-slate-950 transition-colors">
                                          <Play className="w-2.5 h-2.5 fill-current" />
                                          Demo
                                        </button>
                                      )}
                                    </li>
                                  );
                                })}
                              </ul>
                            </div>
                          </div>
                        </div>

                        <div className="p-6 pt-0">
                          <Button
                            onClick={() => startRoutineSession(routine)}
                            className="w-full rounded-xl bg-orange-500 hover:bg-orange-400 text-slate-950 font-bold py-5 shadow-lg shadow-orange-500/15"
                          >
                            <Timer className="w-4 h-4 mr-2" />
                            Start Routine (Live Timer)
                          </Button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </section>

      {/* Live Interactive Workout Session Modal */}
      {activeRoutine && (
        <Modal label="Live workout session" onClose={closeRoutineSession}>
          <div
            className="w-full max-w-xl rounded-2xl border border-white/15 bg-[#11151C] text-white shadow-2xl overflow-hidden max-h-[90vh] flex flex-col animate-scale-in"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="h-1 w-full bg-gradient-to-r from-amber-400 via-orange-500 to-red-500" />

            {/* Modal Header */}
            <div className="flex items-start justify-between p-6 pb-4 border-b border-white/10">
              <div>
                <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-orange-400 mb-1">
                  <Dumbbell className="w-3.5 h-3.5" />
                  Live Session Mode
                </div>
                <h3 className="font-display text-3xl font-bold uppercase tracking-wide text-white">
                  {activeRoutine.title}
                </h3>
              </div>
              <button
                onClick={closeRoutineSession}
                className="p-2 rounded-lg text-slate-400 hover:bg-white/10 hover:text-white"
                aria-label="Close workout session"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-5 overflow-y-auto">
              {/* Stopwatch + Rest Timer Row */}
              <div className="grid sm:grid-cols-2 gap-3">
                <div className="rounded-xl border border-white/10 bg-[#0B0E14] p-4">
                  <div className="text-[11px] font-mono uppercase tracking-wider text-slate-400 mb-1">
                    Session Clock
                  </div>
                  <div className="font-mono text-3xl font-bold text-white mb-3">
                    {formatTime(elapsedSec)}
                  </div>
                  <div className="flex gap-2">
                    <Button
                      size="sm"
                      disabled={routineAllDone}
                      onClick={() => {
                        if (!stopwatchRunning) setStartedAt(Date.now() - elapsedSec * 1000);
                        setStopwatchRunning(!stopwatchRunning);
                      }}
                      className="flex-1 rounded-lg bg-white/10 hover:bg-white/20 text-white text-xs"
                    >
                      {routineAllDone ? 'Done' : stopwatchRunning ? (
                        <>
                          <Pause className="w-3.5 h-3.5 mr-1" /> Pause
                        </>
                      ) : (
                        <>
                          <Play className="w-3.5 h-3.5 mr-1" /> Resume
                        </>
                      )}
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      disabled={routineAllDone}
                      onClick={() => { setElapsedSec(0); setStartedAt(Date.now()); }}
                      className="rounded-lg border-white/10 bg-transparent text-slate-300 px-2.5"
                      aria-label="Reset stopwatch"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                    </Button>
                  </div>
                </div>

                <div className="rounded-xl border border-white/10 bg-[#0B0E14] p-4">
                  <div className="text-[11px] font-mono uppercase tracking-wider text-amber-400 mb-1">
                    Rest Timer
                  </div>
                  <div className={`font-mono text-3xl font-bold mb-3 ${restSecondsLeft > 0 ? 'text-amber-400' : 'text-slate-400'}`}>
                    {restSecondsLeft > 0 && !routineAllDone ? formatTime(restSecondsLeft) : 'READY'}
                  </div>
                  <div className="grid grid-cols-3 gap-1.5">
                    {[60, 90, 120].map((sec) => (
                      <button
                        key={sec}
                        disabled={routineAllDone}
                        onClick={() => startRest(sec)}
                        className={`rounded-lg py-1.5 text-xs font-mono font-semibold border transition-all ${
                          restSecondsLeft > 0 && restTotal === sec
                            ? 'bg-amber-500 text-slate-950 border-amber-400'
                            : 'bg-white/5 border-white/10 text-slate-300 hover:border-amber-500/40'
                        }`}
                      >
                        {sec}s
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Exercise Checklist */}
              <div>
                <div className="text-xs font-mono uppercase tracking-wider text-slate-400 mb-2.5">
                  Tap each exercise as you finish your sets:
                </div>
                <ul className="space-y-2">
                  {activeRoutine.exercises.map((exercise, idx) => {
                    const checked = !!doneExercises[idx];
                    const demoId = matchExerciseDemoId(exercise);
                    return (
                      <li key={idx} className="flex items-center gap-2">
                        <button
                          aria-pressed={checked}
                          onClick={() =>
                            setDoneExercises((prev) => ({ ...prev, [idx]: !prev[idx] }))
                          }
                          className={`flex-1 text-left flex items-start gap-3 rounded-xl border px-4 py-3 transition-all ${
                            checked
                              ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-200'
                              : 'border-white/10 bg-[#0B0E14] text-slate-200 hover:border-white/25'
                          }`}
                        >
                          {checked ? (
                            <CheckCircle2 className="w-5 h-5 text-emerald-400 flex-shrink-0 mt-0.5" />
                          ) : (
                            <Circle className="w-5 h-5 text-slate-400 flex-shrink-0 mt-0.5" />
                          )}
                          <span className={`text-sm ${checked ? 'line-through opacity-75' : ''}`}>
                            {exercise}
                          </span>
                        </button>
                        {demoId && (
                          <button
                            onClick={() => setActiveDemoId(demoId)}
                            className="rounded-xl border border-orange-500/35 bg-orange-500/10 hover:bg-orange-500 hover:text-slate-950 text-orange-300 px-3 py-3 font-mono text-[11px] font-semibold flex items-center gap-1 transition-colors flex-shrink-0"
                            title="Watch form clip"
                          >
                            <Play className="w-3 h-3 fill-current" />
                            Form
                          </button>
                        )}
                      </li>
                    );
                  })}
                </ul>
              </div>

              {routineAllDone && (
                <div className="rounded-xl border border-emerald-500/40 bg-emerald-500/15 p-4 flex flex-wrap items-center justify-between gap-3 animate-scale-in">
                  <div className="flex items-center gap-3">
                    <Trophy className="w-7 h-7 text-amber-400 flex-shrink-0" />
                    <div>
                      <div className="font-bold text-white text-sm">Session Done!</div>
                      <div className="text-xs text-emerald-200">
                        Finished in {formatTime(elapsedSec)}. Turning up is the hardest bit.
                      </div>
                    </div>
                  </div>
                  <Button
                    size="sm"
                    onClick={() => {
                      closeRoutineSession();
                      setMateModalOpen(true);
                    }}
                    className="rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs"
                  >
                    Invite a Mate
                  </Button>
                </div>
              )}
            </div>
          </div>
        </Modal>
      )}

      {/* Call to Action */}
      <section className="py-16 lg:py-24 px-4">
        <div className="container mx-auto">
          <div className="relative rounded-3xl border border-orange-500/25 bg-gradient-to-br from-[#1C1410] via-[#141112] to-[#0A0C10] p-8 sm:p-14 text-center overflow-hidden">
            <div className="absolute inset-0 bg-dot-pattern opacity-35 pointer-events-none" />
            <div className="relative max-w-3xl mx-auto">
              <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold uppercase text-white mb-4">
                Find Something You&apos;ll Stick To
              </h2>
              <p className="text-lg sm:text-xl text-slate-300 mb-8">
                You don&apos;t need to be perfect. Just pick a routine you don&apos;t hate and try to get it done every couple of days.
              </p>
              <Button asChild
                size="lg"
                className="bg-orange-500 hover:bg-orange-400 text-slate-950 font-bold px-8 py-6 rounded-full shadow-lg shadow-orange-500/20 text-base"
              >
                <a href="https://www.youtube.com/@BullyJuice/videos" target="_blank" rel="noopener noreferrer">
                  <Dumbbell className="mr-2 w-5 h-5" />
                  BullyJuice on YouTube
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <MateCheckInModal
        isOpen={mateModalOpen}
        onClose={() => setMateModalOpen(false)}
        initialTab="mate"
        initialTemplate="train"
      />

      {/* Floating Hover Preview Clip */}
      {!activeDemoId && (
        <ExerciseHoverPreview
          exerciseId={hoveredDemo.id}
          rect={hoveredDemo.rect}
        />
      )}

      {/* Full Interactive Form Demo Player Modal */}
      <ExerciseDemoModal
        exerciseId={activeDemoId}
        onClose={() => setActiveDemoId(null)}
        onSelectExercise={(id) => setActiveDemoId(id)}
      />
    </div>
  );
}
