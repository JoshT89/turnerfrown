'use client';

import { useState, useEffect, useRef } from 'react';
import Modal from '@/components/Modal';
import { siteUrl, contactEmail } from '@/lib/site';
import Link from 'next/link';
import { X, Copy, Check, MessageSquare, Share2, Mail, Instagram, Send, Users } from 'lucide-react';
import { Button } from '@/components/ui/button';

const MESSAGE_TEMPLATES = [
  {
    id: 'walk',
    label: 'Walk / Coffee',
    tag: 'Low pressure',
    build: (name) =>
      `Alright ${name || 'mate'}, been a minute — fancy a walk, coffee, or a quick catch-up this week? No agenda, just good to get out.`,
  },
  {
    id: 'share-site',
    label: 'Pass On Site',
    tag: 'Helpful share',
    build: (name, url) =>
      `Alright ${name || 'mate'}, came across this free site a bloke built about sorting your head out, simple home workouts and cheap high-protein meals. Worth a look: ${url}`,
  },
  {
    id: 'honest',
    label: 'Proper Check-In',
    tag: 'Real talk',
    build: (name) =>
      `Hey ${name || 'mate'}, just checking in properly — how's your head been lately? No need to say you're fine if you're not, always here for a chat or a brew.`,
  },
  {
    id: 'train',
    label: 'Train Together',
    tag: 'Action',
    build: (name) =>
      `Yo ${name || 'mate'}, thinking of getting a quick session or run in this week — fancy joining? Always easier to turn up when there's two of us.`,
  },
];

const JOSH_SUBJECTS = [
  { id: 'feedback', label: 'Site Feedback', subject: 'TurnerFrown website feedback' },
  { id: 'event', label: 'Event / Meetup Idea', subject: 'TurnerFrown Event / Meetup Idea' },
  { id: 'hello', label: 'Just Saying Hi', subject: 'Just saying hi — TurnerFrown' },
];

export default function MateCheckInModal({ isOpen, onClose, initialTab = 'mate', contextNote = '', initialTemplate = 'walk' }) {
  return isOpen ? <CheckIn onClose={onClose} initialTab={initialTab} contextNote={contextNote} initialTemplate={initialTemplate} /> : null;
}

function CheckIn({ onClose, initialTab, contextNote, initialTemplate }) {
  const [activeTab, setActiveTab] = useState(initialTab);
  const [selectedTemplate, setSelectedTemplate] = useState(initialTemplate);
  const [mateName, setMateName] = useState('');
  const [copiedKey, setCopiedKey] = useState(null);
  const [selectedSubject, setSelectedSubject] = useState(contextNote ? JOSH_SUBJECTS[1] : JOSH_SUBJECTS[0]);
  const [error, setError] = useState('');
  const resetTimer = useRef(null);

  useEffect(() => () => clearTimeout(resetTimer.current), []);

  const template = MESSAGE_TEMPLATES.find((t) => t.id === selectedTemplate) || MESSAGE_TEMPLATES[0];
  const messageText = template.build(mateName.trim(), siteUrl);

  const clearFeedback = () => {
    clearTimeout(resetTimer.current);
    setCopiedKey(null);
    setError('');
  };

  const copyText = async (text, key) => {
    clearFeedback();
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      resetTimer.current = setTimeout(() => setCopiedKey(null), 2200);
    } catch {
      setError('Copy unavailable. Select the message or email address to copy it manually.');
    }
  };

  const handleNativeShare = async () => {
    clearFeedback();
    try {
      await navigator.share({ text: messageText });
    } catch (error) {
      if (error.name !== 'AbortError') setError('Sharing unavailable. Try Copy Message instead.');
    }
  };

  const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(messageText)}`;
  const mailtoUrl = `mailto:${contactEmail}?subject=${encodeURIComponent(
    selectedSubject.subject
  )}&body=${encodeURIComponent(
    contextNote && selectedSubject.id === 'event'
      ? `Hi Josh,\r\n\r\nRe: ${contextNote}\r\n\r\n`
      : `Hi Josh,\r\n\r\nFound TurnerFrown and wanted to get in touch...\r\n\r\n`
  )}`;

  return (
    <Modal label="Check in or contact Josh" onClose={onClose}>
      <div
        className="relative w-full max-w-xl rounded-2xl border border-white/15 bg-[#11151C] text-[#F4F2ED] shadow-2xl max-h-[92dvh] overflow-y-auto animate-scale-in"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Accent Strip */}
        <div className="h-1 w-full bg-gradient-to-r from-amber-500 via-orange-500 to-sky-500" />

        {/* Header */}
        <div className="flex items-start justify-between p-6 pb-4 border-b border-white/10">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-amber-400 mb-1">
              <Users className="w-3.5 h-3.5" />
              Quick Mate Check-In
            </div>
            <h2 className="font-display text-3xl font-bold uppercase tracking-wide text-white">
              Check In &amp; Pass It On
            </h2>
            <p className="text-sm text-slate-400 mt-1">
              Blokes don&apos;t always know how to start the conversation. Pick a low-pressure line and send it in 10 seconds.
            </p>
          </div>
          <button
            onClick={onClose}
            className="rounded-lg p-2 text-slate-400 hover:bg-white/10 hover:text-white transition-colors"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tabs */}
        <div className="grid grid-cols-2 gap-2 p-4 pb-0 bg-[#0D1016]">
          <button
            aria-pressed={activeTab === 'mate'}
            onClick={() => { clearFeedback(); setActiveTab('mate'); }}
            className={`flex items-center justify-center gap-2 rounded-xl py-2.5 px-4 text-sm font-semibold transition-all ${
              activeTab === 'mate'
                ? 'bg-amber-500 text-slate-950 shadow-lg shadow-amber-500/20'
                : 'bg-white/5 text-slate-300 hover:bg-white/10'
            }`}
          >
            <MessageSquare className="w-4 h-4" />
            Text a Mate
          </button>
          <button
            aria-pressed={activeTab === 'josh'}
            onClick={() => { clearFeedback(); setActiveTab('josh'); }}
            className={`flex items-center justify-center gap-2 rounded-xl py-2.5 px-4 text-sm font-semibold transition-all ${
              activeTab === 'josh'
                ? 'bg-amber-500 text-slate-950 shadow-lg shadow-amber-500/20'
                : 'bg-white/5 text-slate-300 hover:bg-white/10'
            }`}
          >
            <Mail className="w-4 h-4" />
            Reach Out to Josh
          </button>
        </div>

        <div className="p-4 sm:p-6 space-y-5">
          {activeTab === 'mate' ? (
            <>
              {/* Mate Name Input */}
              <div>
                <label htmlFor="mate-name" className="block text-xs font-mono uppercase tracking-wider text-slate-400 mb-2">
                  Mate&apos;s Name (optional)
                </label>
                <input
                  type="text" id="mate-name" autoComplete="off" spellCheck={false} maxLength={50}
                  value={mateName}
                  onChange={(e) => { clearFeedback(); setMateName(e.target.value); }}
                  placeholder="e.g. Dave, Sam, Tom..."
                  className="w-full rounded-xl border border-white/10 bg-[#0B0E13] px-4 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-amber-500/60 focus:outline-none focus:ring-1 focus:ring-amber-500/40"
                />
              </div>

              {/* Template Picker */}
              <div>
                <label className="block text-xs font-mono uppercase tracking-wider text-slate-400 mb-2">
                  Pick the Vibe
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {MESSAGE_TEMPLATES.map((item) => (
                    <button
                      key={item.id}
                      aria-pressed={selectedTemplate === item.id}
                      onClick={() => { clearFeedback(); setSelectedTemplate(item.id); }}
                      className={`text-left rounded-xl border p-3 transition-all ${
                        selectedTemplate === item.id
                          ? 'border-amber-500/70 bg-amber-500/10 text-white'
                          : 'border-white/10 bg-[#0D1016] text-slate-300 hover:border-white/20'
                      }`}
                    >
                      <div className="font-semibold text-sm">{item.label}</div>
                      <div className="text-[11px] font-mono text-slate-400 mt-0.5">{item.tag}</div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Live Message Preview */}
              <div className="rounded-xl border border-white/10 bg-[#0B0E13] p-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[11px] font-mono uppercase tracking-wider text-amber-400">
                    Ready to Send
                  </span>
                  <button
                    onClick={() => copyText(messageText, 'message')}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-300 hover:text-amber-400 transition-colors"
                  >
                    {copiedKey === 'message' ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-400" />
                        <span className="text-emerald-400">Copied!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        Copy text
                      </>
                    )}
                  </button>
                </div>
                <p className="text-sm text-slate-200 [overflow-wrap:anywhere] leading-relaxed select-all">{messageText}</p>
                <p className="mt-2 text-xs text-slate-400">Opening WhatsApp passes the draft and any name to WhatsApp before you send. The link may appear in browser history.</p>
              </div>

              {/* Action Buttons */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white font-semibold py-2.5 px-4 text-sm transition-colors"
                >
                  <Send className="w-4 h-4" />
                  WhatsApp
                </a>
                <Button
                  onClick={() => copyText(messageText, 'btn')}
                  variant="outline"
                  className="rounded-xl border-white/15 bg-white/5 hover:bg-white/10 text-white py-2.5"
                >
                  {copiedKey === 'btn' ? (
                    <>
                      <Check className="w-4 h-4 mr-1.5 text-emerald-400" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4 mr-1.5" />
                      Copy Message
                    </>
                  )}
                </Button>
                <Button
                  onClick={handleNativeShare}
                  className="rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold py-2.5"
                >
                  <Share2 className="w-4 h-4 mr-1.5" />
                  Share
                </Button>
              </div>
            </>
          ) : (
            <div className="space-y-5">
              {contextNote && selectedSubject.id === 'event' && (
                <div className="rounded-xl border border-amber-500/30 bg-amber-500/10 px-4 py-3 text-sm text-amber-200">
                  Topic: <span className="font-semibold text-white">{contextNote}</span>
                </div>
              )}

              <div>
                <label className="block text-xs font-mono uppercase tracking-wider text-slate-400 mb-2">
                  What&apos;s it about?
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  {JOSH_SUBJECTS.map((item) => (
                    <button
                      key={item.id}
                      aria-pressed={selectedSubject.id === item.id}
                      onClick={() => setSelectedSubject(item)}
                      className={`rounded-xl border p-3 text-left text-sm font-semibold transition-all ${
                        selectedSubject.id === item.id
                          ? 'border-amber-500/70 bg-amber-500/10 text-white'
                          : 'border-white/10 bg-[#0D1016] text-slate-300 hover:border-white/20'
                      }`}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="rounded-xl border border-white/10 bg-[#0B0E13] p-4 space-y-3">
                <p className="text-sm text-slate-300 leading-relaxed">
                  Email opens a draft in your mail app. Check it before sending. For general enquiries only, please leave out private health details. Josh cannot offer urgent support.{' '}
                  <Link href="/privacy-policy" onClick={onClose} className="underline text-amber-400">Privacy policy</Link>
                </p>
                <div className="flex flex-col gap-2.5 pt-1">
                  <a
                    href={mailtoUrl}
                    className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold py-2.5 px-4 text-sm transition-colors"
                  >
                    <Mail className="w-4 h-4" />
                    Email {contactEmail}
                  </a>
                  <a
                    href="https://instagram.com/turnerfrown"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 hover:bg-white/10 text-white font-semibold py-2.5 px-4 text-sm transition-colors"
                  >
                    <Instagram className="w-4 h-4" />
                    @turnerfrown
                  </a>
                </div>
              </div>

              <div className="flex items-center flex-wrap gap-3 justify-between rounded-xl border border-white/10 bg-[#0D1016] px-4 py-3">
                <button onClick={() => copyText(contactEmail, 'email')} className="text-xs text-amber-400 hover:underline">
                  {copiedKey === 'email' ? 'Email address copied' : 'Copy email address'}
                </button>
                <button
                  onClick={() => copyText(siteUrl, 'url')}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-400 hover:text-amber-300 flex-shrink-0"
                >
                  {copiedKey === 'url' ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-400" />
                      <span className="text-emerald-400">Link Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      Copy Site Link
                    </>
                  )}
                </button>
              </div>
            </div>
          )}
          <p role="status" className="text-sm text-amber-300 empty:hidden">{error}</p>
        </div>
      </div>
    </Modal>
  );
}
