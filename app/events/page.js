'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  Calendar,
  MapPin,
  Users,
  Clock,
  Zap,
  Star,
  MessageSquare,
  Mail,
  Check,
  Compass,
} from 'lucide-react';
import MateCheckInModal from '@/components/MateCheckInModal';

const MEETUP_VIBES = [
  { id: 'walk', label: 'Sunday Walk & Coffee', desc: 'Low pressure, fresh air, good chat' },
  { id: 'workout', label: 'Outdoor Park Session', desc: 'Bodyweight circuit + post-session brew' },
  { id: 'live', label: 'Online Live Q&A', desc: 'Join from anywhere in the UK' },
  { id: 'social', label: 'Casual Pub / Non-Alc Social', desc: 'Meet local lads, zero awkwardness' },
];

export default function EventsPage() {
  const [isVisible, setIsVisible] = useState(false);
  const [mateModalOpen, setMateModalOpen] = useState(false);
  const [modalTab, setModalTab] = useState('mate');
  const [modalContext, setModalContext] = useState('');
  const [selectedVibe, setSelectedVibe] = useState('walk');

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const upcomingEvents = [
    {
      id: 1,
      title: 'Turner Frown Live: Mental Health Workshop',
      date: 'Coming Soon',
      time: 'TBD',
      location: 'Virtual Event',
      type: 'Workshop',
      capacity: '500 spots',
      price: 'Free',
      status: 'planning',
      description:
        "A relaxed online session with Josh to talk openly about mental health, share what's worked, and connect with other blokes.",
      highlights: [
        'Live Q&A with Josh',
        'Honest chat about what actually helps',
        'Meet like-minded lads',
        'Free simple resources',
      ],
    },
    {
      id: 2,
      title: '30-Day Fitness Challenge Launch',
      date: 'Coming Soon',
      time: 'TBD',
      location: 'Online Community',
      type: 'Challenge',
      capacity: '1000 participants',
      price: 'Free',
      status: 'planning',
      description:
        'A free 30-day group fitness push — simple home workouts, cheap meal ideas, and a bit of banter to keep each other going.',
      highlights: [
        'Simple workout videos',
        'Cheap everyday meal ideas',
        'Community support group',
        'Easy ways to stay on track',
      ],
    },
    {
      id: 3,
      title: 'Turner Frown Meetup Series',
      date: 'Coming Soon',
      time: 'TBD',
      location: 'Major Cities',
      type: 'Meetup',
      capacity: '50-100 per city',
      price: 'Free',
      status: 'planning',
      description:
        'Casual in-person meetups in major cities across the country. Connect with local lads and build proper friendships with like-minded people.',
      highlights: [
        'Face-to-face catch-ups',
        'Local community building',
        'Casual group activities (walks, coffee, etc.)',
        'Josh popping along (select cities)',
      ],
    },
  ];

  const getStatusStyle = (status) => {
    switch (status) {
      case 'planning':
        return 'bg-amber-500/15 text-amber-300 border-amber-500/35';
      case 'announced':
        return 'bg-sky-500/15 text-sky-300 border-sky-500/35';
      case 'open':
        return 'bg-emerald-500/15 text-emerald-300 border-emerald-500/35';
      case 'sold-out':
        return 'bg-red-500/15 text-red-300 border-red-500/35';
      default:
        return 'bg-slate-500/15 text-slate-300 border-slate-500/35';
    }
  };

  const getTypeIcon = (type) => {
    switch (type) {
      case 'Workshop':
        return Calendar;
      case 'Challenge':
        return Zap;
      case 'Meetup':
        return Users;
      default:
        return Calendar;
    }
  };

  const openModal = (tab, context = '') => {
    setModalTab(tab);
    setModalContext(context);
    setMateModalOpen(true);
  };

  const chosenVibe = MEETUP_VIBES.find((v) => v.id === selectedVibe) || MEETUP_VIBES[0];

  return (
    <div className="min-h-screen bg-[#0A0C10]">
      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-white/[0.06] bg-gradient-to-b from-[#16130C] via-[#100E0B] to-[#0A0C10] py-16 lg:py-24">
        <div className="absolute inset-0 bg-grid-pattern opacity-50 pointer-events-none" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[30rem] h-80 bg-amber-500/12 rounded-full blur-3xl pointer-events-none" />

        <div className="relative container mx-auto px-4">
          <div className={`text-center max-w-4xl mx-auto transition-all duration-700 ${isVisible ? 'animate-slide-up' : 'opacity-0'}`}>
            <div className="inline-flex items-center gap-2 rounded-full border border-amber-500/35 bg-amber-500/10 px-3.5 py-1 text-xs font-mono uppercase tracking-widest text-amber-300 mb-5">
              <Users className="w-3.5 h-3.5" />
              Community &amp; Meetups
            </div>

            <h1 className="font-display text-6xl sm:text-7xl lg:text-8xl font-extrabold uppercase leading-[0.9] tracking-tight text-white mb-6">
              <span className="text-gradient">EVENTS</span>
            </h1>

            <p className="text-lg lg:text-2xl text-slate-300 mb-8">
              Get out the house, have a proper chat, and meet sound lads.
            </p>

            <div className="flex flex-wrap justify-center gap-3">
              <div className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-4 py-2.5 text-sm font-medium text-slate-200">
                <Users className="w-4 h-4 text-amber-400" />
                <span>Community</span>
              </div>
              <div className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-4 py-2.5 text-sm font-medium text-slate-200">
                <Zap className="w-4 h-4 text-orange-400" />
                <span>Good Chat</span>
              </div>
              <div className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-4 py-2.5 text-sm font-medium text-slate-200">
                <Star className="w-4 h-4 text-sky-400" />
                <span>No Awkwardness</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Community Building Message */}
      <section className="py-16 lg:py-20 border-b border-white/[0.06]">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <span className="font-mono text-xs uppercase tracking-[0.22em] text-amber-400 block mb-2">
              Ground Floor
            </span>
            <h2 className="font-display text-4xl sm:text-5xl font-extrabold uppercase text-white mb-5">
              We&apos;re Just <span className="text-gradient">Getting Started</span>
            </h2>
            <p className="text-lg text-slate-300 mb-10 leading-relaxed">
              We&apos;re a startup with big dreams. If you&apos;re enjoying this app, please share it with other gents who might need it.
              As we grow, we want to host real events, meetups, and hope to partner with mental health charities to make an even bigger impact.
            </p>

            <div className="surface-card rounded-2xl border-amber-500/25 p-7 sm:p-9 text-left relative overflow-hidden">
              <div className="absolute right-0 top-0 w-56 h-56 bg-amber-500/10 blur-3xl pointer-events-none" />
              <div className="relative grid md:grid-cols-12 gap-6 items-center">
                <div className="md:col-span-8">
                  <h3 className="font-display text-3xl font-bold uppercase text-white mb-2">
                    Help Us Grow
                  </h3>
                  <p className="text-slate-300 mb-4 leading-relaxed">
                    Share this platform with your friends, family, and anyone who might benefit.
                    The more men we reach, the more events and meetups we can organise.
                  </p>
                  <p className="text-xs font-mono text-amber-300/90 bg-amber-500/10 border border-amber-500/25 rounded-xl px-3.5 py-2.5 inline-block">
                    There is no waitlist or booking system yet. Future events will be announced on this page.
                  </p>
                </div>
                <div className="md:col-span-4 flex flex-col gap-2.5">
                  <Button
                    onClick={() => openModal('mate')}
                    className="w-full rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold py-5"
                  >
                    <MessageSquare className="w-4 h-4 mr-2" />
                    Share With a Mate
                  </Button>
                  <Button
                    variant="outline"
                    onClick={() => openModal('josh', 'Event / Community Suggestion')}
                    className="w-full rounded-xl border-white/15 bg-white/5 hover:bg-white/10 text-white font-semibold py-5"
                  >
                    <Mail className="w-4 h-4 mr-2 text-amber-400" />
                    Suggest a City
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Upcoming Events */}
      <section className="py-16 lg:py-20 bg-[#0C1017]">
        <div className="container mx-auto px-4">
          <div className="text-center mb-14 max-w-2xl mx-auto">
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-amber-400 block mb-2">
              On the Horizon
            </span>
            <h2 className="font-display text-4xl sm:text-5xl font-extrabold uppercase text-white mb-3">
              What&apos;s <span className="text-gradient">Coming</span>
            </h2>
            <p className="text-lg text-slate-400">
              Here&apos;s what we&apos;re dreaming of building as our community grows.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 xl:grid-cols-3 gap-7 max-w-7xl mx-auto">
            {upcomingEvents.map((event) => {
              const IconComponent = getTypeIcon(event.type);
              return (
                <div
                  key={event.id}
                  className="surface-card surface-card-hover rounded-2xl overflow-hidden flex flex-col justify-between"
                >
                  <div>
                    <div className="bg-gradient-to-r from-[#19150E] to-[#12161E] border-b border-white/[0.08] p-6">
                      <div className="flex items-start justify-between gap-3">
                        <div className="w-11 h-11 rounded-xl bg-amber-500/15 border border-amber-500/35 flex items-center justify-center flex-shrink-0 text-amber-400">
                          <IconComponent className="w-5 h-5" />
                        </div>
                        <Badge className={`border font-mono text-[11px] ${getStatusStyle(event.status)}`}>
                          {event.status === 'planning' ? 'In Planning' : event.status}
                        </Badge>
                      </div>
                      <h3 className="font-display text-2xl sm:text-3xl font-bold uppercase tracking-wide text-white mt-4 leading-tight">
                        {event.title}
                      </h3>
                    </div>

                    <div className="p-6">
                      <div className="grid grid-cols-2 gap-2.5 mb-5 text-xs font-mono text-slate-300">
                        <div className="flex items-center gap-2 rounded-lg bg-[#0B0E14] border border-white/[0.06] px-3 py-2">
                          <Calendar className="w-3.5 h-3.5 text-amber-400 flex-shrink-0" />
                          <span>{event.date}</span>
                        </div>
                        <div className="flex items-center gap-2 rounded-lg bg-[#0B0E14] border border-white/[0.06] px-3 py-2">
                          <Clock className="w-3.5 h-3.5 text-amber-400 flex-shrink-0" />
                          <span>{event.time}</span>
                        </div>
                        <div className="flex items-center gap-2 rounded-lg bg-[#0B0E14] border border-white/[0.06] px-3 py-2">
                          <MapPin className="w-3.5 h-3.5 text-sky-400 flex-shrink-0" />
                          <span>{event.location}</span>
                        </div>
                        <div className="flex items-center gap-2 rounded-lg bg-[#0B0E14] border border-white/[0.06] px-3 py-2">
                          <Users className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0" />
                          <span>{event.capacity}</span>
                        </div>
                      </div>

                      <p className="text-sm text-slate-300 mb-6 leading-relaxed">
                        {event.description}
                      </p>

                      <div className="mb-6">
                        <h4 className="font-mono text-[11px] uppercase tracking-widest text-slate-500 mb-3">
                          Event Highlights:
                        </h4>
                        <ul className="space-y-2">
                          {event.highlights.map((highlight, idx) => (
                            <li key={idx} className="flex items-start gap-2.5 text-sm text-slate-300">
                              <Star className="w-4 h-4 text-amber-400 mt-0.5 flex-shrink-0" />
                              <span>{highlight}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>

                  <div className="px-6 pb-6 pt-3 border-t border-white/[0.06] flex items-center justify-between gap-3">
                    <div>
                      <span className="text-[10px] font-mono uppercase text-slate-500 block">Entry</span>
                      <span className="font-display text-3xl font-extrabold text-emerald-400">
                        {event.price}
                      </span>
                    </div>
                    <Button
                      onClick={() => openModal('josh', `Interested in: ${event.title}`)}
                      className="rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold px-5"
                    >
                      Get Notified
                    </Button>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Fun Sociable Extra: Pick Your Ideal Meetup Format */}
          <div className="max-w-4xl mx-auto mt-14">
            <div className="surface-card rounded-2xl p-6 sm:p-8">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
                <div>
                  <span className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-widest text-amber-400 mb-1">
                    <Compass className="w-3.5 h-3.5" />
                    Shape the First Meetup
                  </span>
                  <h3 className="font-display text-3xl font-bold uppercase text-white">
                    What Would You Actually Turn Up To?
                  </h3>
                </div>
              </div>

              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3 mb-5">
                {MEETUP_VIBES.map((vibe) => {
                  const active = vibe.id === selectedVibe;
                  return (
                    <button
                      key={vibe.id}
                      onClick={() => setSelectedVibe(vibe.id)}
                      className={`text-left rounded-xl border p-3.5 transition-all ${
                        active
                          ? 'border-amber-500/70 bg-amber-500/10 text-white'
                          : 'border-white/10 bg-[#0B0E14] text-slate-300 hover:border-white/25'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-1">
                        <span className="font-semibold text-sm">{vibe.label}</span>
                        {active && <Check className="w-4 h-4 text-amber-400 flex-shrink-0" />}
                      </div>
                      <p className="text-xs text-slate-400 mt-1">{vibe.desc}</p>
                    </button>
                  );
                })}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-white/[0.08]">
                <p className="text-sm text-slate-400">
                  Picked: <strong className="text-white">{chosenVibe.label}</strong> — drop Josh your city so we know where the lads are.
                </p>
                <Button
                  size="sm"
                  onClick={() => openModal('josh', `Meetup Vote: ${chosenVibe.label}`)}
                  className="rounded-xl bg-white/10 hover:bg-amber-500 hover:text-slate-950 text-white font-semibold transition-all"
                >
                  <Mail className="w-3.5 h-3.5 mr-1.5" />
                  Tell Josh Your City
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Community Stats */}
      <section className="py-16 lg:py-20 border-t border-white/[0.06] bg-[#080A0E]">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="font-display text-4xl sm:text-5xl font-extrabold uppercase text-white mb-3">
              Every Man Counts
            </h2>
            <p className="text-lg text-slate-400 max-w-2xl mx-auto">
              We&apos;re building this community one man at a time. Every share, every connection, every story matters.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            <div className="surface-card rounded-2xl p-8 text-center">
              <div className="font-display text-5xl font-extrabold uppercase text-amber-400 mb-1">Growing</div>
              <div className="font-mono text-xs uppercase tracking-widest text-slate-400">Community</div>
            </div>
            <div className="surface-card rounded-2xl p-8 text-center">
              <div className="font-display text-5xl font-extrabold uppercase text-sky-400 mb-1">Real</div>
              <div className="font-mono text-xs uppercase tracking-widest text-slate-400">Stories</div>
            </div>
            <div className="surface-card rounded-2xl p-8 text-center">
              <div className="font-display text-5xl font-extrabold uppercase text-emerald-400 mb-1">Future</div>
              <div className="font-mono text-xs uppercase tracking-widest text-slate-400">Events</div>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 lg:py-24 px-4">
        <div className="container mx-auto">
          <div className="relative rounded-3xl border border-amber-500/25 bg-gradient-to-br from-[#19150E] via-[#121319] to-[#0A0C10] p-8 sm:p-14 text-center overflow-hidden">
            <div className="absolute inset-0 bg-dot-pattern opacity-35 pointer-events-none" />
            <div className="relative max-w-3xl mx-auto">
              <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold uppercase text-white mb-4">
                Help Us Build This
              </h2>
              <p className="text-lg sm:text-xl text-slate-300 mb-6">
                Share this platform with men who need it. The more we grow, the more we can do together.
                Let&apos;s build something that actually helps.
              </p>
              <div className="flex justify-center mb-5">
                <Button
                  size="lg"
                  onClick={() => openModal('mate')}
                  className="bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold px-8 py-6 rounded-full shadow-lg shadow-amber-500/20 text-base"
                >
                  <MessageSquare className="mr-2 w-5 h-5" />
                  Pass TurnerFrown On
                </Button>
              </div>
              <p className="text-xs font-mono text-slate-400">
                Updates will be posted here when plans are confirmed.
              </p>
            </div>
          </div>
        </div>
      </section>

      <MateCheckInModal
        isOpen={mateModalOpen}
        onClose={() => setMateModalOpen(false)}
        initialTab={modalTab}
        contextNote={modalContext}
      />
    </div>
  );
}
