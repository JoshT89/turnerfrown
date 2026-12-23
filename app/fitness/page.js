'use client';

import { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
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
  const [isVisible, setIsVisible] = useState(false);
  const [activeTab, setActiveTab] = useState('bullyjuice');
  const [playingVideos, setPlayingVideos] = useState({});
  const [highlightedId, setHighlightedId] = useState(null);
  const [mateModalOpen, setMateModalOpen] = useState(false);

  // Live Workout Session State
  const [activeRoutine, setActiveRoutine] = useState(null);
  const [doneExercises, setDoneExercises] = useState({});
  const [elapsedSec, setElapsedSec] = useState(0);
  const [stopwatchRunning, setStopwatchRunning] = useState(false);
  const [restSecondsLeft, setRestSecondsLeft] = useState(0);
  const [restTotal, setRestTotal] = useState(90);
  const [mounted, setMounted] = useState(false);

  // Exercise Form Clip Hover & Modal state
  const [hoveredDemo, setHoveredDemo] = useState({ id: null, rect: null });
  const [activeDemoId, setActiveDemoId] = useState(null);

  useEffect(() => {
    setIsVisible(true);
    setMounted(true);
  }, []);

  // Workout stopwatch
  useEffect(() => {
    if (!activeRoutine || !stopwatchRunning) return;
    const id = setInterval(() => setElapsedSec((s) => s + 1), 1000);
    return () => clearInterval(id);
  }, [activeRoutine, stopwatchRunning]);

  // Rest countdown timer
  useEffect(() => {
    if (restSecondsLeft <= 0) return;
    const id = setInterval(() => {
      setRestSecondsLeft((s) => (s <= 1 ? 0 : s - 1));
    }, 1000);
    return () => clearInterval(id);
  }, [restSecondsLeft]);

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

  const getYouTubeThumbnail = (url) => {
    const videoId = getYouTubeVideoId(url);
    return videoId ? `https://img.youtube.com/vi/${videoId}/maxresdefault.jpg` : null;
  };

  const bullyJuiceVideos = [
    {
      id: 1,
      title: '10-Minute Morning Power Routine',
      duration: '10:32',
      difficulty: 'Beginner',
      url: 'https://www.youtube.com/watch?v=uTo2m16eJqI&t=10s',
      description: 'Quick 10-minute session to wake up and get the blood moving.',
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
      title: 'HIIT Fat Burner Challenge with weights',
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
        'Squats: 3 sets as many as possible',
        'Push-ups: 3 sets as many as posible',
        '1 to 2 minute rest between sets',
        'Repeat if you have time',
        'Purchase weights, squat wedge and stands',
      ],
      description: "Good place to start if you're getting back into it — simple bodyweight basics.",
    },
    {
      id: 2,
      title: 'Energy and Strength Builder',
      type: 'HIIT',
      duration: '20-30 min',
      exercises: [
        'Burpees: 3 sets as many as possible',
        'Push-ups: legs raised 3 sets as many as possible',
        'Jump Squats: 3 sets as many as possible',
        'Push-ups: 4 sets as many as posible',
      ],
      description: 'A step up when you want to get a proper sweat on and build strength.',
    },
    {
      id: 3,
      title: 'Become the Beast',
      type: 'Intense',
      duration: '30-40 min',
      exercises: [
        'Burpees: 3 sets as many as possible',
        'Lateral Raise: 4 sets as many as possible',
        'Jump Squats: 3 sets as many as possible',
        'Bent Over Row: 3 sets as many as possible',
        'Calph Raises: 4 sets as many as possible',
        'Push-ups: 4 sets as many as possible',
      ],
      description: 'Push yourself, be inventive if you need more weight.',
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

  const toggleVideoPlay = (videoId) => {
    setPlayingVideos((prev) => ({ ...prev, [videoId]: !prev[videoId] }));
  };

  const stopVideo = (videoId) => {
    setPlayingVideos((prev) => ({ ...prev, [videoId]: false }));
  };

  const startRoutineSession = (routine) => {
    setActiveRoutine(routine);
    setDoneExercises({});
    setElapsedSec(0);
    setStopwatchRunning(true);
    setRestSecondsLeft(0);
  };

  const closeRoutineSession = () => {
    setActiveRoutine(null);
    setStopwatchRunning(false);
    setRestSecondsLeft(0);
  };

  const startRest = (seconds) => {
    setRestTotal(seconds);
    setRestSecondsLeft(seconds);
  };

  const pickRandomSession = () => {
    const pool = [
      ...bullyJuiceVideos.map((v) => ({ tab: 'bullyjuice', key: `video-${v.id}` })),
      ...joshRoutines.map((r) => ({ tab: 'josh', key: `routine-${r.id}` })),
    ];
    const pick = pool[Math.floor(Math.random() * pool.length)];
    setActiveTab(pick.tab);
    setHighlightedId(pick.key);
    setTimeout(() => {
      const el = document.getElementById(pick.key);
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 100);
  };

  // Preserve exact Amazon UK gear links
  const renderExerciseText = (exercise) => {
    if (exercise.includes('Purchase weights, squat wedge and stands')) {
      return (
        <>
          Purchase{' '}
          <a
            href="https://www.amazon.co.uk/Yaheetech-Dumbbells-Adjustable-Dumbbell-Strength/dp/B0CHJ69WWD/ref=sr_1_7?crid=ASUK41SMGVBX&dib=eyJ2IjoiMSJ9.9kqQTYtwEaeihJOjAI5KVcJ7gSbBaCuSDmVw7hUZaRlUgIx6Ze0YsdQhZPJRGblfZhOHDC-MetkAvexJbqsTLvTs5EccSHOgfTFQShUsqw7b42nRJTFU681d-dHnkhZUUsvR5hTnsJSjxkVm_T9eEme9Dqm0gPJ_-VnuoWXgawtXKgu5c-ZnR7wu9ZbYt2E_gz-FELUoFhP3cDPpHHLWMrCAh4CghULtwNX9U1h4TmdWhyEBwX8H_tLW_yTx3uPoM8ePJp4qi1PIi0cP0ceoqJPwQoQuRXKF2OO5RqmVQjc.JpQ9EFdMlg45mq3aL3RFq3VSM8YHUpek0EsUgp5OQOg&dib_tag=se&keywords=dumbbells&qid=1754417952&sprefix=dumbells%2Caps%2C84&sr=8-7&th=1"
            target="_blank"
            rel="noopener noreferrer"
            className="text-amber-400 hover:text-amber-300 underline underline-offset-2 font-medium"
          >
            weights
          </a>
          ,{' '}
          <a
            href="https://www.amazon.co.uk/omolly-Stretcher-Balance-Elevated-15x12x5cm/dp/B0DP2JVSNP/ref=sr_1_9?crid=F9VAZXNQ7R10&dib=eyJ2IjoiMSJ9.JdN26wwb1-eKqZYnQdSw2G6Kk41ESeVSQji-2Vyp1ZWnBS7iELk6cz2xO4BJDuP3m1_wWEW4sTDigWfOxv15ximsQjDwIOSOHDsqAdcqRa-7UxGOEfzuPrRB8eetTA9q11irFPQXpPFw8Jq0pk6SRMk2uZABPMsWmpK7VWY4zO8KMTTjxo1HehaxB6400iBM4LNoRq0S58l_33DzaL4nhy18SJ0u2JorWvyPCi-aOMZuYYQ_DfQHoWXf7jRtupI5mRoOnRe2P0U3NY_G_rb5Pix9Xyhw2G1q_586X-XsOns.HTCwb0M1s7hO-FGYRmosa8bpUOyW68bcc1zfb-I5N-s&dib_tag=se&keywords=squat+wedge+block&qid=1754417832&sprefix=squat+wedge%2Caps%2C77&sr=8-9"
            target="_blank"
            rel="noopener noreferrer"
            className="text-amber-400 hover:text-amber-300 underline underline-offset-2 font-medium"
          >
            squat wedge
          </a>{' '}
          and{' '}
          <a
            href="https://www.amazon.co.uk/Readaeer-Pushup-Handles-Workout-Exercise-Training/dp/B07B8LQ6HR/ref=sr_1_6?crid=1MQY834EPYG79&dib=eyJ2IjoiMSJ9.tsEBhpeOt_FtuTtKUW_ytm76KKfQXEQ72eWazuY2rcNjKOaMKjW1E7URNjIcyi300sNk5c0Dvu1f530LX68BHcVsulo6vJ-GHOGLdiLqj9gU4SqudAoWTlfKhUcfRWyST7vVP8_xb_EwJKCEDcXu_SafiRA8vMFXtfLldlsP1qZ2AYoaiRigA2H6QRvPmZVWouNIVtHumZ-49WTXj2MOFjOZ7a0I8FDgP8IJsdmASPhQULtByZcT2x3i9NRe8Re_Rg-1xSs9LWEenmuswYth_yz-aCBLyk1Mud3WMmBENAI.fXOC2sLKsgCZp6iwajw5C7r3_h4coY7grG-ido6mojI&dib_tag=se&keywords=press%2Bup%2Bhandles&qid=1754418100&sprefix=press%2Bup%2Caps%2C97&sr=8-6&th=1"
            target="_blank"
            rel="noopener noreferrer"
            className="text-amber-400 hover:text-amber-300 underline underline-offset-2 font-medium"
          >
            stands
          </a>
        </>
      );
    }
    return exercise;
  };

  const routineAllDone =
    activeRoutine &&
    activeRoutine.exercises.every((_, idx) => doneExercises[idx]);

  return (
    <div className="min-h-screen bg-[#0A0C10]">
      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-white/[0.06] bg-gradient-to-b from-[#17110D] via-[#100D0B] to-[#0A0C10] py-16 lg:py-24">
        <div className="absolute inset-0 bg-grid-pattern opacity-50 pointer-events-none" />
        <div className="absolute top-0 left-1/3 w-96 h-96 bg-orange-500/12 rounded-full blur-3xl pointer-events-none" />

        <div className="relative container mx-auto px-4">
          <div className={`max-w-4xl mx-auto text-center transition-all duration-700 ${isVisible ? 'animate-slide-up' : 'opacity-0'}`}>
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
          <Tabs value={activeTab} onValueChange={setActiveTab} className="max-w-6xl mx-auto">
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
                    Proper good follow-along YouTube workouts that get your heart going without taking up your whole evening.
                  </p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-7">
                  {bullyJuiceVideos.map((video) => {
                    const videoId = getYouTubeVideoId(video.url);
                    const thumbnailUrl = getYouTubeThumbnail(video.url);
                    const isPlaying = playingVideos[video.id];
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
                                src={`https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0`}
                                title={video.title}
                                frameBorder="0"
                                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                allowFullScreen
                              />
                              <button
                                onClick={() => stopVideo(video.id)}
                                className="absolute top-2 right-2 bg-black/80 text-white p-1.5 rounded-full hover:bg-black transition-colors border border-white/20"
                                aria-label="Stop video"
                              >
                                <X className="w-4 h-4" />
                              </button>
                            </div>
                          ) : (
                            <div
                              className="aspect-video bg-cover bg-center cursor-pointer relative group"
                              style={{
                                backgroundImage: thumbnailUrl
                                  ? `url(${thumbnailUrl})`
                                  : 'linear-gradient(to bottom right, #111827, #1f2937)',
                              }}
                              onClick={() => toggleVideoPlay(video.id)}
                            >
                              <div className="absolute inset-0 bg-gradient-to-t from-[#0A0C10] via-black/35 to-black/20 group-hover:via-black/20 transition-all duration-300" />
                              <div className="absolute inset-0 flex items-center justify-center">
                                <div className="w-16 h-16 rounded-full bg-orange-500/90 group-hover:bg-orange-400 group-hover:scale-110 transition-all duration-300 flex items-center justify-center shadow-xl shadow-orange-500/30">
                                  <Play className="w-7 h-7 text-slate-950 fill-slate-950 ml-1" />
                                </div>
                              </div>
                            </div>
                          )}

                          <Badge className={`absolute top-3 left-3 border font-mono text-[11px] backdrop-blur-md ${getDifficultyStyle(video.difficulty)}`}>
                            {video.difficulty}
                          </Badge>
                          <div className="absolute bottom-3 right-3 bg-[#0A0C10]/85 border border-white/10 text-white px-2.5 py-1 rounded-lg font-mono text-xs flex items-center gap-1.5">
                            <Clock className="w-3 h-3 text-amber-400" />
                            {video.duration}
                          </div>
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
                                isPlaying ? stopVideo(video.id) : toggleVideoPlay(video.id)
                              }
                            >
                              <Play className="w-4 h-4 mr-2" />
                              {isPlaying ? 'Stop Video' : 'Watch Now'}
                            </Button>
                            <Button
                              variant="outline"
                              className="rounded-xl border-white/15 bg-white/5 hover:bg-white/10 text-slate-200 flex-shrink-0"
                              onClick={() => window.open(video.url, '_blank', 'noopener,noreferrer')}
                              aria-label="Open on YouTube"
                            >
                              <ExternalLink className="w-4 h-4" />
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
                      Browse All 8 Quick Form Clips (Hover any exercise or click)
                    </Button>
                  </div>
                  <p className="text-xs text-slate-500 max-w-2xl mx-auto mt-4 leading-relaxed">
                    <strong className="text-slate-400">Heads up:</strong> I&apos;m not a doctor or certified PT — these routines and quick form clips are simply what worked for me. Check with a medical professional before starting new exercise if you have injuries or health conditions, and stop immediately if anything hurts.{' '}
                    <Link href="/legal" className="text-amber-400/90 hover:underline">
                      Read full disclaimer
                    </Link>
                    .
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
                                        if (!demoId) return;
                                        setHoveredDemo({
                                          id: demoId,
                                          rect: e.currentTarget.getBoundingClientRect(),
                                        });
                                      }}
                                      onMouseLeave={() => {
                                        if (demoId) setHoveredDemo({ id: null, rect: null });
                                      }}
                                      onClick={() => {
                                        if (!demoId) return;
                                        setHoveredDemo({ id: null, rect: null });
                                        setActiveDemoId(demoId);
                                      }}
                                      className={`flex items-start justify-between gap-2.5 rounded-xl bg-[#0B0E14] border px-3.5 py-2.5 text-sm text-slate-200 transition-all ${
                                        demoId
                                          ? 'border-white/[0.08] hover:border-orange-500/50 hover:bg-orange-500/[0.06] cursor-pointer group/ex'
                                          : 'border-white/[0.06]'
                                      }`}
                                    >
                                      <div className="flex items-start gap-2.5">
                                        <Target className="w-4 h-4 mt-0.5 text-orange-400 flex-shrink-0" />
                                        <span>{renderExerciseText(exercise)}</span>
                                      </div>
                                      {demoId && (
                                        <span className="inline-flex items-center gap-1 rounded-md bg-orange-500/15 border border-orange-500/30 px-2 py-0.5 text-[10px] font-mono uppercase tracking-wider text-orange-300 flex-shrink-0 mt-0.5 group-hover/ex:bg-orange-500 group-hover/ex:text-slate-950 transition-colors">
                                          <Play className="w-2.5 h-2.5 fill-current" />
                                          Demo
                                        </span>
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
      {activeRoutine && mounted && createPortal(
        <div
          className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/85 backdrop-blur-md p-4"
          onClick={closeRoutineSession}
          role="dialog"
          aria-modal="true"
          aria-label="Live workout session"
        >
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
              <div className="grid grid-cols-2 gap-3">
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
                      onClick={() => setStopwatchRunning((r) => !r)}
                      className="flex-1 rounded-lg bg-white/10 hover:bg-white/20 text-white text-xs"
                    >
                      {stopwatchRunning ? (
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
                      onClick={() => setElapsedSec(0)}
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
                  <div className={`font-mono text-3xl font-bold mb-3 ${restSecondsLeft > 0 ? 'text-amber-400' : 'text-slate-500'}`}>
                    {restSecondsLeft > 0 ? formatTime(restSecondsLeft) : 'READY'}
                  </div>
                  <div className="grid grid-cols-3 gap-1.5">
                    {[60, 90, 120].map((sec) => (
                      <button
                        key={sec}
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
                            <Circle className="w-5 h-5 text-slate-500 flex-shrink-0 mt-0.5" />
                          )}
                          <span className={`text-sm ${checked ? 'line-through opacity-75' : ''}`}>
                            {renderExerciseText(exercise)}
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
                <div className="rounded-xl border border-emerald-500/40 bg-emerald-500/15 p-4 flex items-center justify-between gap-3 animate-scale-in">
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
                    Tell a Mate
                  </Button>
                </div>
              )}
            </div>
          </div>
        </div>,
        document.body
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
              <Button
                size="lg"
                className="bg-orange-500 hover:bg-orange-400 text-slate-950 font-bold px-8 py-6 rounded-full shadow-lg shadow-orange-500/20 text-base"
                onClick={() =>
                  window.open('https://www.youtube.com/@BullyJuice/videos', '_blank', 'noopener,noreferrer')
                }
              >
                <Dumbbell className="mr-2 w-5 h-5" />
                Start Your Journey
              </Button>
            </div>
          </div>
        </div>
      </section>

      <MateCheckInModal
        isOpen={mateModalOpen}
        onClose={() => setMateModalOpen(false)}
        initialTab="mate"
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
