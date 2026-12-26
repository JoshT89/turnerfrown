'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import {
  Brain,
  Target,
  Shield,
  Heart,
  ArrowRight,
  CheckCircle2,
  Circle,
  RefreshCw,
  Wind,
  Play,
  Pause,
  RotateCcw,
  Sparkles,
  MessageSquare,
  Shuffle,
  Compass,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';
import BrainModel from '@/components/BrainModel';
import MateCheckInModal from '@/components/MateCheckInModal';

const SPIRAL_PRESETS = [
  {
    id: 'future',
    thought: 'What if something goes wrong next?',
    reframe:
      'That’s just my head guessing the worst about the future, not what’s actually happening right now. What do I need right now, and who could I ask for help?',
    anchor: 'PRESENT',
  },
  {
    id: 'broken',
    thought: 'Something is broken in me.',
    reframe:
      'I’m not broken. Feeling like this is rough, yeah, but it’s normal when you’re under pressure — and it can get better.',
    anchor: 'FIXABLE',
  },
  {
    id: 'behind',
    thought: 'Everyone else has it figured out except me.',
    reframe:
      'Comparing myself to everyone else never helps (half of them are winging it too). All that matters is feeling a bit steadier than last month.',
    anchor: 'STEADY',
  },
  {
    id: 'noise',
    thought: 'My head won’t switch off tonight.',
    reframe:
      'Overthinking at night solves nothing. Better to get up, grab a glass of water, breathe slowly, and break the loop.',
    anchor: 'CALM',
  },
];

const BREATH_PHASES = [
  { label: 'Inhale', hint: 'Through your nose', seconds: 4, scale: 'scale-110' },
  { label: 'Hold', hint: 'Keep shoulders dropped', seconds: 4, scale: 'scale-110' },
  { label: 'Exhale', hint: 'Slow and controlled', seconds: 4, scale: 'scale-90' },
  { label: 'Hold', hint: 'Only if comfortable', seconds: 4, scale: 'scale-90' },
];

const COMFORT_ZONE_IDEAS = [
  {
    tag: 'Style',
    idea: 'Wear an item of clothing you bought but have never actually worn.',
  },
  {
    tag: 'Sport',
    idea: "Try a sport or class you've never tried before.",
  },
  {
    tag: 'Outdoors',
    idea: 'Get outside more — head somewhere new without headphones in.',
  },
  {
    tag: 'Weather',
    idea: 'Go for a walk in the rain and embrace it instead of hiding indoors.',
  },
  {
    tag: 'Social',
    idea: "Compliment a random person (not in a creepy way!) — or just smile, say 'have a great day' and walk on.",
  },
  {
    tag: 'Solo',
    idea: 'Go grab a coffee or bite to eat on your own without scrolling your phone.',
  },
  {
    tag: 'Chat',
    idea: 'Strike up a quick bit of small talk with the barista, barber, or someone in the queue.',
  },
  {
    tag: 'Mindset',
    idea: "Say yes to an invite or plan you'd normally make an excuse to dodge.",
  },
  {
    tag: 'Discipline',
    idea: 'Try leaving your phone in another room for the first ten minutes of the day.',
  },
  {
    tag: 'Brotherhood',
    idea: "Message a mate you haven't caught up with in months and suggest a walk or a brew.",
  },
];

export default function MentalHealthPage() {
  const [checkedItems, setCheckedItems] = useState({});
  const [mateModalOpen, setMateModalOpen] = useState(false);

  // Thought Circuit Breaker state
  const [selectedPreset, setSelectedPreset] = useState(SPIRAL_PRESETS[0]);
  const [customThought, setCustomThought] = useState('');
  const [flipped, setFlipped] = useState(false);
  const [anchorReps, setAnchorReps] = useState(0);

  // Box Breathing state
  const [breathingActive, setBreathingActive] = useState(false);
  const [breathSeconds, setBreathSeconds] = useState(0);
  const phaseIdx = Math.floor(breathSeconds / 4) % BREATH_PHASES.length;
  const phaseCountdown = 4 - (breathSeconds % 4);
  const completedCycles = Math.floor(breathSeconds / (4 * BREATH_PHASES.length));

  // Comfort Zone Challenge state (Step 4)
  const [comfortIdx, setComfortIdx] = useState(0);
  const [showAllComfortIdeas, setShowAllComfortIdeas] = useState(false);
  const [completedChallenges, setCompletedChallenges] = useState({});

  useEffect(() => {
    if (!breathingActive) return;
    const timer = setInterval(() => setBreathSeconds((seconds) => seconds + 1), 1000);
    const pauseWhenHidden = () => {
      if (document.hidden) setBreathingActive(false);
    };
    document.addEventListener('visibilitychange', pauseWhenHidden);
    return () => {
      clearInterval(timer);
      document.removeEventListener('visibilitychange', pauseWhenHidden);
    };
  }, [breathingActive]);

  const joshStory = {
    title: "From Struggle to Strength: Josh's Journey",
    sections: [
      {
        num: '01',
        tag: 'Struggle',
        title: 'The Root of My Anxiety',
        content:
          "In 2018, my mum was diagnosed with cancer for the second time. Thankfully, she's now healthy and happily retired, but the experience left me with something I didn't expect, crippling anxiety about the future. After she got the all-clear, I realised I wasn't clear at all. I couldn't stop thinking about what might come next for my family. For the next two years, I lived in a constant state of worry, hating my work, feeling unaccomplished, and even breaking down in tears. When I sought help, doctors immediately wanted to prescribe medication, which wasn't the path I wanted to take. I tried CBT therapy, but being told to write my worries on a 'worry tree' made me feel infantilised. Nothing seemed to work, and the constant 'Are you okay?' questions from loved ones only made me feel more broken.",
        emotion: 'struggle',
      },
      {
        num: '02',
        tag: 'Breakthrough',
        title: 'The Turning Point',
        content:
          "Everything changed when my mum introduced me to a life coach named Carmen. She was the first person in three years to tell me I wasn't broken, and that what I was experiencing was normal and fixable. This validation was the breakthrough I needed. I began reading mental health books and returning to exercise. Most importantly, I developed a simple but effective coping mechanism: whenever a negative thought entered my mind, I would immediately recognise it as negative and replace it with something positive. Sometimes this meant simply repeating a positive word in my head to interrupt the spiral before it could take control.",
        emotion: 'realization',
      },
      {
        num: '03',
        tag: 'Foundation',
        title: 'Building My Foundation',
        content:
          'I immersed myself in mental health literature, finding immense relief in relatable information. I committed to exercising at least every other day and improving my nutrition. I was fortunate enough to retrain in software development, which not only gave me a career I enjoy but also enabled me to create this platform. Finding a supportive boss made an incredible difference. I incorporated cold showers into my morning routine and focused on eating well, but most importantly, I learnt to prioritise what makes me happy. In those early days, I kept myself busy with activities like cleaning, cooking, gardening, gaming, walks, learning and exercise, anything to keep my mind occupied. When negative thoughts surfaced, I acted quickly to replace them with positive alternatives.',
        emotion: 'progress',
      },
      {
        num: '04',
        tag: 'Triumph',
        title: 'The Transformation',
        content:
          "Today, I wake up genuinely excited about life. The tools I learnt did not just help me survive, they helped me thrive. Now I share these same strategies that essentially saved my life. I realised how much time I spent worrying about what might happen next. Everyone experiences anxiety and depression differently. My advice is to reach out for help and support, and keep reaching until you find the right person. Surround yourself with positive people and learn to enjoy your own company. This is both key and incredibly powerful — learning to enjoy your own company generally makes you care less about what others think, and helps reduce the toxic people in your life if you have any. Finally, step outside your comfort zone regularly, it builds confidence in ways you can't imagine.",
        emotion: 'triumph',
      },
    ],
  };

  const stepGuide = [
    {
      step: 1,
      title: 'Be Honest With Yourself',
      description:
        "Stop pretending everything's fine when it isn't. Your mental health matters, and admitting you need a hand isn't weak — it takes real guts.",
      actionItems: [
        "Write down how you're actually feeling",
        'Spot what’s winding you up or stressing you out most',
        'Notice when negative thoughts start looping',
        "Accept it's time to try changing a few things",
      ],
      timeframe: 'Week 1-2',
      difficulty: 'Medium',
    },
    {
      step: 2,
      title: 'Get Some Basic Routine Going',
      description:
        'Nothing mad, just a bit of daily structure to lean on when your head feels heavy.',
      actionItems: [
        'Try to go to bed and wake up at roughly the same time',
        'Build a simple morning routine you can stick to',
        'Step back from people or habits that drain you',
        "Say no when you need to — don't stretch yourself thin",
      ],
      timeframe: 'Week 3-6',
      difficulty: 'Hard',
    },
    {
      step: 3,
      title: 'Find What Actually Works For You',
      description:
        'Pick up a few simple habits to handle stress, anxiety, and overthinking before they take over your day.',
      actionItems: [
        'Try 5–10 minutes of quiet time or breathing each day',
        'Swap out negative thoughts as soon as you catch them',
        'Keep your mind busy — walks, cooking, gaming, whatever helps',
        'Talk to someone you trust (or keep looking till you find the right person)',
      ],
      timeframe: 'Week 7-12',
      difficulty: 'Medium',
    },
    {
      step: 4,
      title: 'Get Comfortable in Your Own Skin',
      description:
        'Push yourself out of autopilot a bit. Learning to enjoy your own company generally makes you care less about what others think and helps reduce the toxic people in your life if you have any.',
      actionItems: [
        'Learn to enjoy your own company (care less what others think)',
        'Step outside your comfort zone now and then',
        'Notice the small good things in your day',
        'Set small doable goals and tick them off',
        'Look out for other lads going through a rough patch',
      ],
      timeframe: 'Week 13+',
      difficulty: 'Easy',
    },
    {
      step: 5,
      title: 'Keep It Ticking Over',
      description:
        "Looking after your head isn't a one-off fix. Keep the simple stuff going and pass on what helped.",
      actionItems: [
        'Check in with yourself now and again',
        'Keep reading or learning bits that resonate with you',
        'Be open about your own experiences if it helps a mate',
        'Keep showing up on the good days and the rough ones',
      ],
      timeframe: 'Ongoing',
      difficulty: 'Easy',
    },
  ];

  const totalActionItems = stepGuide.reduce((sum, s) => sum + s.actionItems.length, 0);
  const completedCount = Object.values(checkedItems).filter(Boolean).length;
  const overallProgress = Math.round((completedCount / totalActionItems) * 100);

  const toggleActionItem = (stepNum, idx) => {
    const key = `${stepNum}-${idx}`;
    setCheckedItems((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const getDifficultyStyle = (difficulty) => {
    switch (difficulty) {
      case 'Easy':
        return 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30';
      case 'Medium':
        return 'bg-amber-500/15 text-amber-300 border-amber-500/30';
      case 'Hard':
        return 'bg-red-500/15 text-red-300 border-red-500/30';
      default:
        return 'bg-slate-500/15 text-slate-300 border-slate-500/30';
    }
  };

  const getEmotionAccent = (emotion) => {
    switch (emotion) {
      case 'struggle':
        return {
          border: 'border-l-red-500',
          badge: 'bg-red-500/15 text-red-300 border-red-500/30',
          num: 'text-red-400/70',
        };
      case 'realization':
        return {
          border: 'border-l-amber-500',
          badge: 'bg-amber-500/15 text-amber-300 border-amber-500/30',
          num: 'text-amber-400/70',
        };
      case 'progress':
        return {
          border: 'border-l-sky-500',
          badge: 'bg-sky-500/15 text-sky-300 border-sky-500/30',
          num: 'text-sky-400/70',
        };
      case 'triumph':
        return {
          border: 'border-l-emerald-500',
          badge: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30',
          num: 'text-emerald-400/70',
        };
      default:
        return {
          border: 'border-l-slate-500',
          badge: 'bg-slate-500/15 text-slate-300 border-slate-500/30',
          num: 'text-slate-400/70',
        };
    }
  };

  const scrollToStep1 = () => {
    const step1Element = document.getElementById('step-1');
    if (step1Element) {
      const headerOffset = 96;
      const elementPosition = step1Element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
      window.scrollTo({ top: offsetPosition, behavior: 'auto' });
    }
  };

  const activeBreath = BREATH_PHASES[phaseIdx];

  return (
    <div className="min-h-screen bg-[#0A0C10]">
      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-white/[0.06] bg-gradient-to-b from-[#0D131F] via-[#0B0F17] to-[#0A0C10] py-16 lg:py-24">
        <div className="absolute inset-0 bg-grid-pattern opacity-50 pointer-events-none" />
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-sky-500/12 rounded-full blur-3xl pointer-events-none" />

        <div className="relative container mx-auto px-4">
          <div className="grid lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 transition-all duration-700 animate-slide-up">
              <div className="inline-flex items-center gap-2 rounded-full border border-sky-500/30 bg-sky-500/10 px-3.5 py-1 text-xs font-mono uppercase tracking-widest text-sky-300 mb-5">
                <Brain className="w-3.5 h-3.5" />
                Mental Health
              </div>

              <h1 className="font-display text-6xl sm:text-7xl lg:text-8xl font-extrabold uppercase leading-[0.9] tracking-tight text-white mb-6">
                MENTAL <span className="text-gradient-mind">HEALTH</span>
              </h1>

              <p className="text-lg lg:text-2xl text-slate-300 leading-relaxed mb-8 max-w-2xl">
                Looking after your head matters just as much as keeping fit. Here&apos;s what genuinely helped me get through a rough few years.
              </p>

              <div className="flex flex-wrap gap-3 mb-8">
                <div className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-4 py-2.5 text-sm font-medium text-slate-200">
                  <Shield className="w-4 h-4 text-sky-400" />
                  <span>Real Experience</span>
                </div>
                <div className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-4 py-2.5 text-sm font-medium text-slate-200">
                  <Target className="w-4 h-4 text-amber-400" />
                  <span>Simple Habits</span>
                </div>
                <div className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-4 py-2.5 text-sm font-medium text-slate-200">
                  <Heart className="w-4 h-4 text-emerald-400" />
                  <span>No Nonsense</span>
                </div>
              </div>

              <p className="mb-6 rounded-xl border border-amber-400/30 bg-amber-400/5 p-4 text-sm text-slate-200">
                These tools are for reflection. Nobody monitors your entries. If you or someone else is in immediate danger in the UK, call <a className="font-bold text-amber-300 underline" href="tel:999">999</a> or go to A&amp;E.
                {' '}<a className="underline" href="#support">Find someone to talk to</a>
              </p>
              <div className="flex flex-wrap gap-3">
                <Button
                  size="lg"
                  onClick={scrollToStep1}
                  className="rounded-full bg-sky-500 hover:bg-sky-400 text-slate-950 font-bold px-7 py-6 text-base shadow-lg shadow-sky-500/20"
                >
                  Jump to the 5 Steps
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
                <Button asChild
                    size="lg"
                    variant="outline"
                    className="rounded-full border-white/15 bg-white/[0.04] hover:bg-white/10 text-white font-semibold px-7 py-6 text-base"
                  >
                  <a href="#circuit-breaker">
                    <Wind className="mr-2 w-4 h-4 text-amber-400" />
                    Reset Your Head Now
                  </a>
                </Button>
              </div>
            </div>

            {/* Upgraded Interactive 3D Neural Sphere */}
            <div className="lg:col-span-5 transition-all duration-700 delay-150 animate-scale-in">
              <BrainModel />
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Toolkit: Thought Circuit Breaker + Box Breathing */}
      <section id="circuit-breaker" className="py-16 lg:py-20 border-b border-white/[0.06] bg-[#0C1017]">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mb-10">
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-amber-400 block mb-2">
              Quick Reset Tools
            </span>
            <h2 className="font-display text-4xl lg:text-5xl font-extrabold uppercase text-white mb-2">
              Break the <span className="text-gradient-mind">Spiral</span>
            </h2>
            <p className="text-slate-400">
              Whenever a negative thought crept in, I&apos;d catch it straight away and swap it out — sometimes just repeating one calm word in my head to stop it snowballing. Here&apos;s a quick version of that, plus simple box breathing.
            </p>
          </div>

          <div className="grid lg:grid-cols-12 gap-6">
            {/* Left: Thought Circuit Breaker */}
            <div className="min-w-0 lg:col-span-7 surface-card rounded-2xl p-6 sm:p-7 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-amber-400">
                    <Sparkles className="w-3.5 h-3.5" />
                    Thought Circuit Breaker
                  </span>
                  <button
                    onClick={() => {
                      setCustomThought('');
                      setSelectedPreset(SPIRAL_PRESETS[0]);
                      setFlipped(false);
                      setAnchorReps(0);
                    }}
                    className="text-xs font-mono text-slate-400 hover:text-white inline-flex items-center gap-1"
                  >
                    <RefreshCw className="w-3 h-3" /> Reset
                  </button>
                </div>

                <div className="flex flex-wrap gap-2 mb-4">
                  {SPIRAL_PRESETS.map((preset) => (
                    <button
                      key={preset.id}
                      aria-pressed={selectedPreset.id === preset.id && !customThought}
                      onClick={() => {
                        setSelectedPreset(preset);
                        setCustomThought('');
                        setFlipped(false);
                        setAnchorReps(0);
                      }}
                      className={`text-xs rounded-lg border px-3 py-1.5 transition-all ${
                        selectedPreset.id === preset.id && !customThought
                          ? 'border-sky-500/60 bg-sky-500/15 text-sky-200 font-semibold'
                          : 'border-white/10 bg-[#0B0E14] text-slate-400 hover:border-white/25 hover:text-slate-200'
                      }`}
                    >
                      &ldquo;{preset.thought}&rdquo;
                    </button>
                  ))}
                </div>

                <label htmlFor="thought" className="block text-sm text-slate-300 mb-2">Your own thought (optional)</label>
                <p className="text-xs text-slate-400 mb-2" id="thought-note">This stays on this page. The prompts are prewritten and cannot assess what you type. Reset clears your text.</p>
                <input
                  id="thought"
                  aria-describedby="thought-note"
                  autoComplete="off"
                  spellCheck={false}
                  autoCorrect="off"
                  maxLength={400}
                  type="text"
                  value={customThought}
                  onChange={(e) => {
                    setCustomThought(e.target.value);
                    setAnchorReps(0);
                    setFlipped(false);
                  }}
                  placeholder="Or type the thought looping in your head right now..."
                  className="w-full rounded-xl border border-white/10 bg-[#0B0E14] px-4 py-2.5 text-sm text-white placeholder:text-slate-400 focus:border-sky-500/60 focus:outline-none mb-5"
                />

                {/* Flip Display Box */}
                <div
                  className={`rounded-2xl border p-5 sm:p-6 transition-all duration-500 ${
                    flipped
                      ? 'border-emerald-500/40 bg-emerald-500/[0.08]'
                      : 'border-red-500/30 bg-red-500/[0.06]'
                  }`}
                >
                  {!flipped ? (
                    <div>
                      <span className="text-[11px] font-mono uppercase tracking-widest text-red-400 block mb-2">
                        A thought to reflect on
                      </span>
                      <p className="text-lg font-semibold text-white [overflow-wrap:anywhere]">
                        &ldquo;{customThought.trim() || selectedPreset.thought}&rdquo;
                      </p>
                      <p className="text-xs text-slate-400 mt-3">
                        What do you know for sure? Is there something you need help with?
                      </p>
                    </div>
                  ) : (
                    <div className="space-y-4 animate-fade-in">
                      <div className="flex items-center justify-between">
                        <span className="text-[11px] font-mono uppercase tracking-widest text-emerald-400">
                          A different perspective
                        </span>
                        <span className="font-mono text-xs px-2.5 py-0.5 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/30">
                          Anchor: {customThought.trim() ? 'PAUSE' : selectedPreset.anchor}
                        </span>
                      </div>
                      <p className="text-base sm:text-lg font-medium text-white leading-relaxed">
                        {customThought.trim()
                          ? 'I can take a moment to ask what would help me feel safe. I can reach out to someone I trust.'
                          : selectedPreset.reframe}
                      </p>
                      <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-white/10">
                        <span className="text-xs text-slate-300">
                          Repeat your anchor word in your head to lock out the noise:
                        </span>
                        <Button
                          size="sm"
                          onClick={() => setAnchorReps((r) => r + 1)}
                          className="rounded-full bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs px-4"
                        >
                          Say &ldquo;{customThought.trim() ? 'PAUSE' : selectedPreset.anchor}&rdquo; {anchorReps > 0 ? `×${anchorReps}` : ''}
                        </Button>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              <div className="mt-5">
                <Button
                  onClick={() => setFlipped((f) => !f)}
                  className={`w-full rounded-xl py-5 font-bold text-sm transition-all ${
                    flipped
                      ? 'bg-white/10 hover:bg-white/15 text-white'
                      : 'bg-sky-500 hover:bg-sky-400 text-slate-950 shadow-lg shadow-sky-500/20'
                  }`}
                >
                  <RefreshCw className="w-4 h-4 mr-2" />
                  {flipped ? 'Try Another Thought' : 'Interrupt the Spiral Now'}
                </Button>
              </div>
            </div>

            {/* Right: 4-4-4-4 Tactical Box Breathing */}
            <div className="lg:col-span-5 surface-card rounded-2xl p-6 sm:p-7 flex flex-col items-center justify-between text-center">
              <div className="w-full flex items-center justify-between mb-4">
                <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-sky-400">
                  <Wind className="w-3.5 h-3.5" />
                  4-4-4-4 Box Breathing
                </span>
                <span className="font-mono text-xs text-slate-400">
                  Cycles: <strong className="text-white">{completedCycles}</strong>
                </span>
              </div>

              <p className="text-sm text-slate-300">Keep breathing comfortably. Skip any hold that feels difficult. Stop if you feel dizzy or unwell. <a href="https://www.nhs.uk/mental-health/self-help/guides-tools-and-activities/breathing-exercises-for-stress/" className="text-sky-300 underline">Gentle NHS breathing exercise</a></p>
              {/* Animated Breathing Ring */}
              <div className="relative my-4 flex items-center justify-center w-48 h-48">
                <div
                  className={`absolute inset-0 rounded-full border-2 transition-all duration-1000 ${
                    breathingActive
                      ? `border-sky-400/70 bg-sky-500/10 ${activeBreath.scale}`
                      : 'border-white/15 bg-white/[0.02] scale-100'
                  }`}
                />
                <div
                  className={`absolute inset-4 rounded-full border border-amber-500/30 transition-all duration-1000 ${
                    breathingActive ? activeBreath.scale : 'scale-100'
                  }`}
                />
                <div className="relative z-10 text-center">
                  <div className="font-display text-4xl font-extrabold uppercase tracking-wider text-white">
                    {breathingActive ? activeBreath.label : 'READY'}
                  </div>
                  <div className="font-mono text-3xl font-bold text-amber-400 mt-1">
                    {breathingActive ? `${phaseCountdown}s` : '4·4·4·4'}
                  </div>
                  <div className="text-xs text-slate-400 mt-1">
                    {breathingActive ? activeBreath.hint : 'Go at your own pace'}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2.5 w-full mt-4">
                <Button
                  onClick={() => setBreathingActive((a) => !a)}
                  className="flex-1 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold py-5"
                >
                  {breathingActive ? (
                    <>
                      <Pause className="w-4 h-4 mr-2" /> Pause
                    </>
                  ) : (
                    <>
                      <Play className="w-4 h-4 mr-2" /> Start Breathing
                    </>
                  )}
                </Button>
                <Button
                  variant="outline"
                  onClick={() => {
                    setBreathingActive(false);
                    setBreathSeconds(0);
                  }}
                  className="rounded-xl border-white/15 bg-white/5 hover:bg-white/10 text-slate-200 py-5 px-4"
                  aria-label="Reset breathing timer"
                >
                  <RotateCcw className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </div>

          {/* Clear Personal-Opinion & Non-Medical Disclaimer Strip */}
          <div id="support" className="mt-6 rounded-xl border border-white/10 bg-[#0B0E14] px-5 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-slate-400">
            <p className="leading-relaxed">
              <strong className="text-slate-200">Personal opinion only — I&apos;m not a doctor or therapist.</strong>{' '}
              Please talk to a healthcare professional about treatment or medication. If you need to talk, contact your GP or call{' '}
              <a href="tel:116123" className="text-amber-400 underline underline-offset-2 font-mono">Samaritans (116 123)</a>,{' '}
              <a href="tel:0800585858" className="text-amber-400 underline underline-offset-2 font-mono">CALM (0800 58 58 58)</a>, or{' '}
              <a href="tel:111" className="text-amber-400 underline underline-offset-2 font-mono">NHS 111 in England</a>.
            </p>
            <Link
              href="/legal"
              className="text-sky-400 hover:text-sky-300 underline whitespace-nowrap font-medium flex-shrink-0"
            >
              Full Disclaimer
            </Link>
          </div>
        </div>
      </section>

      {/* Josh's Story */}
      <section id="josh-story" className="py-20 lg:py-24">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center mb-14">
            <span className="font-mono text-xs uppercase tracking-[0.22em] text-amber-400 block mb-3">
              My Story
            </span>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold uppercase text-white mb-4">
              {joshStory.title}
            </h2>
            <p className="text-lg text-slate-400">
              Here&apos;s my actual story — the rough patch, what finally clicked, and what helped turn things round. My experience of therapy and medication is personal. Your GP can help you explore your options.
            </p>
          </div>

          <div className="max-w-4xl mx-auto space-y-6">
            {joshStory.sections.map((section, index) => {
              const style = getEmotionAccent(section.emotion);
              return (
                <div
                  key={index}
                  className={`surface-card rounded-2xl border-l-4 ${style.border} p-7 sm:p-9 transition-all duration-300 hover:border-white/20`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                    <div className="flex items-center gap-3">
                      <span className={`font-display text-3xl font-extrabold ${style.num}`}>
                        {section.num}
                      </span>
                      <h3 className="font-display text-2xl sm:text-3xl font-bold uppercase tracking-wide text-white">
                        {section.title}
                      </h3>
                    </div>
                    <span className={`text-[11px] font-mono uppercase tracking-wider px-3 py-1 rounded-full border ${style.badge}`}>
                      {section.tag}
                    </span>
                  </div>
                  <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
                    {section.content}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Interactive 5-Step Transformation */}
      <section className="py-20 lg:py-24 bg-[#0C1017] border-t border-white/[0.06]">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
              <div className="max-w-2xl">
                <span className="font-mono text-xs uppercase tracking-[0.22em] text-sky-400 block mb-2">
                  Step by Step
                </span>
                <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold uppercase text-white mb-3">
                  5 Steps That <span className="text-gradient-mind">Helped Me</span>
                </h2>
                <p className="text-lg text-slate-400">
                  These are approaches I found helpful in my own life. Take what is useful and seek professional support when you need it.
                </p>
              </div>

              {/* Live Checklist Progress Box */}
              <div className="surface-card rounded-2xl p-4 sm:p-5 min-w-[260px]">
                <div className="flex items-center justify-between text-xs font-mono mb-2">
                  <span className="text-slate-400 uppercase">Your Checked Actions</span>
                  <span className="text-amber-400 font-bold">
                    {completedCount}/{totalActionItems} ({overallProgress}%)
                  </span>
                </div>
                <Progress aria-label="Overall checklist progress" value={overallProgress} className="h-2 bg-white/10" />
                <p className="text-[11px] text-slate-400 mt-2">
                  Tap action items below to track where you&apos;re at today.
                </p>
              </div>
            </div>

            <div className="space-y-6">
              {stepGuide.map((guide) => {
                const stepCheckedCount = guide.actionItems.filter(
                  (_, idx) => checkedItems[`${guide.step}-${idx}`]
                ).length;
                const stepPct = Math.round((stepCheckedCount / guide.actionItems.length) * 100);

                return (
                  <div
                    key={guide.step}
                    id={guide.step === 1 ? 'step-1' : undefined}
                    className="surface-card rounded-2xl overflow-hidden transition-all duration-300 hover:border-sky-500/35"
                  >
                    {/* Step Header */}
                    <div className="bg-gradient-to-r from-[#141B29] to-[#111622] border-b border-white/[0.08] px-6 sm:px-8 py-5">
                      <div className="flex flex-wrap items-center justify-between gap-4">
                        <div className="flex items-center gap-4">
                          <div className="w-12 h-12 rounded-xl bg-sky-500/15 border border-sky-500/40 flex items-center justify-center font-display text-3xl font-extrabold text-sky-400">
                            0{guide.step}
                          </div>
                          <div>
                            <h3 className="font-display text-2xl sm:text-3xl font-bold uppercase tracking-wide text-white">
                              {guide.title}
                            </h3>
                            <div className="flex flex-wrap items-center gap-2 mt-1.5">
                              <Badge className="bg-white/10 text-slate-200 border border-white/10 font-mono text-[11px]">
                                {guide.timeframe}
                              </Badge>
                              <Badge className={`border font-mono text-[11px] ${getDifficultyStyle(guide.difficulty)}`}>
                                {guide.difficulty}
                              </Badge>
                            </div>
                          </div>
                        </div>
                        <Target className="w-7 h-7 text-sky-400/60 hidden sm:block" />
                      </div>
                    </div>

                    {/* Step Body */}
                    <div className="p-6 sm:p-8">
                      <p className="text-base sm:text-lg text-slate-300 mb-6 leading-relaxed">
                        {guide.description}
                      </p>

                      <div className="grid md:grid-cols-12 gap-6 items-center">
                        <div className="md:col-span-8">
                          <h4 className="font-mono text-xs uppercase tracking-widest text-slate-400 mb-3">
                            Action Items (Tap to check off):
                          </h4>
                          <ul className="space-y-2.5">
                            {guide.actionItems.map((item, idx) => {
                              const checked = !!checkedItems[`${guide.step}-${idx}`];
                              return (
                                <li key={idx}>
                                  <button
                                    aria-pressed={checked}
                                    onClick={() => toggleActionItem(guide.step, idx)}
                                    className={`w-full text-left flex items-start gap-3 rounded-xl border px-3.5 py-2.5 transition-all ${
                                      checked
                                        ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-200'
                                        : 'border-white/[0.06] bg-[#0B0E14] text-slate-200 hover:border-white/20'
                                    }`}
                                  >
                                    {checked ? (
                                      <CheckCircle2 className="w-5 h-5 text-emerald-400 mt-0.5 flex-shrink-0" />
                                    ) : (
                                      <Circle className="w-5 h-5 text-slate-400 mt-0.5 flex-shrink-0" />
                                    )}
                                    <span className={`text-sm sm:text-base ${checked ? 'line-through opacity-80' : ''}`}>
                                      {item}
                                    </span>
                                  </button>
                                </li>
                              );
                            })}
                          </ul>
                        </div>

                        <div className="md:col-span-4 flex items-center justify-center">
                          <div className="w-full rounded-2xl border border-white/[0.07] bg-[#0B0E14] p-5 text-center">
                            <div className="text-[11px] font-mono uppercase tracking-widest text-slate-400 mb-1">
                              Step progress
                            </div>
                            <div className="font-display text-6xl font-extrabold text-sky-400 leading-none mb-2">
                              {stepPct}%
                            </div>
                            <p className="text-xs font-mono text-slate-400 mb-3">
                              {stepCheckedCount} of {guide.actionItems.length} done
                            </p>
                            <Progress
                              aria-label={guide.title}
                              value={stepPct}
                              className="h-2 bg-white/10"
                            />
                          </div>
                        </div>
                      </div>

                      {/* Step 4 Fun Extra: Comfort Zone Challenge Picker */}
                      {guide.step === 4 && (
                        <div className="mt-7 pt-6 border-t border-white/[0.08]">
                          <div className="rounded-2xl border border-amber-500/25 bg-gradient-to-br from-[#17140E] to-[#0D1016] p-5 sm:p-6">
                            <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                              <div>
                                <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-widest text-amber-400">
                                  <Compass className="w-3.5 h-3.5" />
                                  Step Outside Your Comfort Zone
                                </span>
                                <h4 className="font-display text-2xl font-bold uppercase tracking-wide text-white mt-0.5">
                                  Random Comfort Zone Challenge
                                </h4>
                              </div>
                              <div className="flex items-center gap-2">
                                <Button
                                  size="sm"
                                  onClick={() =>
                                    setComfortIdx((curr) => {
                                      let next = Math.floor(Math.random() * COMFORT_ZONE_IDEAS.length);
                                      if (next === curr) next = (curr + 1) % COMFORT_ZONE_IDEAS.length;
                                      return next;
                                    })
                                  }
                                  className="rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs"
                                >
                                  <Shuffle className="w-3.5 h-3.5 mr-1.5" />
                                  Spin Another Idea
                                </Button>
                                <Button
                                  size="sm"
                                  variant="outline"
                                  aria-expanded={showAllComfortIdeas}
                                  onClick={() => setShowAllComfortIdeas((v) => !v)}
                                  className="rounded-xl border-white/15 bg-white/5 hover:bg-white/10 text-slate-200 text-xs"
                                >
                                  {showAllComfortIdeas ? (
                                    <>
                                      Hide List <ChevronUp className="w-3.5 h-3.5 ml-1" />
                                    </>
                                  ) : (
                                    <>
                                      See All ({COMFORT_ZONE_IDEAS.length}){' '}
                                      <ChevronDown className="w-3.5 h-3.5 ml-1" />
                                    </>
                                  )}
                                </Button>
                              </div>
                            </div>

                            {/* Featured Random Idea */}
                            <div className="rounded-xl border border-white/10 bg-[#0B0E14] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                              <div className="space-y-1.5">
                                <span className="inline-block font-mono text-[10px] uppercase tracking-widest px-2.5 py-0.5 rounded-full bg-amber-500/15 text-amber-300 border border-amber-500/30">
                                  {COMFORT_ZONE_IDEAS[comfortIdx].tag}
                                </span>
                                <p className="text-base sm:text-lg font-medium text-white leading-snug">
                                  {COMFORT_ZONE_IDEAS[comfortIdx].idea}
                                </p>
                              </div>
                              <Button
                                size="sm"
                                onClick={() =>
                                  setCompletedChallenges((prev) => ({
                                    ...prev,
                                    [comfortIdx]: !prev[comfortIdx],
                                  }))
                                }
                                className={`flex-shrink-0 rounded-xl font-bold text-xs px-4 py-4 transition-all ${
                                  completedChallenges[comfortIdx]
                                    ? 'bg-emerald-500 hover:bg-emerald-400 text-slate-950'
                                    : 'bg-white/10 hover:bg-white/20 text-white'
                                }`}
                              >
                                <CheckCircle2 className="w-4 h-4 mr-1.5" />
                                {completedChallenges[comfortIdx] ? 'Challenge Done ✓' : 'Mark as Done'}
                              </Button>
                            </div>

                            {/* Expandable Full List */}
                            {showAllComfortIdeas && (
                              <div className="grid sm:grid-cols-2 gap-2.5 mt-4 animate-fade-in">
                                {COMFORT_ZONE_IDEAS.map((entry, idx) => {
                                  const done = !!completedChallenges[idx];
                                  return (
                                    <button
                                      key={idx}
                                      aria-pressed={done}
                                      onClick={() => {
                                        setComfortIdx(idx);
                                        setCompletedChallenges((prev) => ({
                                          ...prev,
                                          [idx]: !prev[idx],
                                        }));
                                      }}
                                      className={`text-left rounded-xl border p-3 flex items-start gap-2.5 transition-all ${
                                        done
                                          ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-200'
                                          : 'border-white/[0.07] bg-[#0B0E14] text-slate-300 hover:border-amber-500/40'
                                      }`}
                                    >
                                      {done ? (
                                        <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                                      ) : (
                                        <Circle className="w-4 h-4 text-slate-400 flex-shrink-0 mt-0.5" />
                                      )}
                                      <div>
                                        <span className="font-mono text-[10px] uppercase tracking-wider text-amber-400 block">
                                          {entry.tag}
                                        </span>
                                        <span className={`text-xs sm:text-sm leading-snug ${done ? 'line-through opacity-80' : ''}`}>
                                          {entry.idea}
                                        </span>
                                      </div>
                                    </button>
                                  );
                                })}
                              </div>
                            )}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 lg:py-24 px-4">
        <div className="container mx-auto">
          <div className="relative rounded-3xl border border-sky-500/25 bg-gradient-to-br from-[#101C2C] via-[#0E1522] to-[#0A0D14] p-8 sm:p-14 text-center overflow-hidden">
            <div className="absolute inset-0 bg-dot-pattern opacity-35 pointer-events-none" />
            <div className="relative max-w-3xl mx-auto">
              <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold uppercase text-white mb-4">
                Take One Small Step
              </h2>
              <p className="text-lg sm:text-xl text-slate-300 mb-8">
                Start with one small step. If you have feedback about this page, you can email me. Please leave personal health details out of your message.
              </p>
              <div className="flex flex-col sm:flex-row gap-3.5 justify-center">
                <Button
                  size="lg"
                  className="bg-sky-500 hover:bg-sky-400 text-slate-950 font-bold px-8 py-6 rounded-full shadow-lg shadow-sky-500/20 text-base"
                  onClick={scrollToStep1}
                >
                  <Brain className="mr-2 w-5 h-5" />
                  Begin Step 1
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  onClick={() => setMateModalOpen(true)}
                  className="border-white/20 bg-white/[0.05] text-white hover:bg-white/15 font-bold px-8 py-6 rounded-full text-base"
                >
                  <MessageSquare className="mr-2 w-4 h-4 text-amber-400" />
                  Send Site Feedback
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <MateCheckInModal
        isOpen={mateModalOpen}
        onClose={() => setMateModalOpen(false)}
        initialTab="josh"
      />
    </div>
  );
}
