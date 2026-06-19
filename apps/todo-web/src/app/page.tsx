'use client';
import {
  Button,
  Card,
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  DialogTrigger,
} from '@enerel-monorepo/shadcn';

import { useState } from 'react';

const Page = () => {
  const [todos] = useState<{ name: string }[]>([
    {
      name: 'hool hiih',
    },
  ]);
  const [level, _setLevel] = useState(0);
  const [xp, _setXp] = useState(0);
  const [_streak, _setStreak] = useState(0);

  const xpToNextLevel = 1000;
  const xpProgress = Math.min((xp / xpToNextLevel) * 100, 100);
  return (
    <div className="min-h-screen bg-[#0d0d14] flex text-white font-sans">
      {/* Sidebar */}
      <aside className="w-64 min-h-screen bg-[#0d0d14] flex flex-col px-4 py-6 border-r border-white/5 flex-shrink-0">
        <div className="mb-8 px-2">
          <span className="text-lg font-extrabold tracking-widest text-white">
            STUDYQUEST
          </span>
        </div>

        <div className="mb-6 px-2">
          <p className="text-indigo-400 font-bold text-xl">Level {level}</p>
          <p className="text-slate-400 text-sm">{xp} XP total</p>
        </div>

        <nav className="flex flex-col gap-1 flex-1">
          <a
            href="#"
            className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-slate-300 hover:bg-white/5 transition-colors text-sm font-medium"
          >
            <svg
              className="w-5 h-5 text-slate-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 4v16m8-8H4"
              />
            </svg>
            Summon Quest
          </a>
          <a
            href="#"
            className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-slate-300 hover:bg-white/5 transition-colors text-sm font-medium"
          >
            <svg
              className="w-5 h-5 text-slate-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
              />
            </svg>
            Statistics
          </a>
          <a
            href="#"
            className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-slate-300 hover:bg-white/5 transition-colors text-sm font-medium"
          >
            <svg
              className="w-5 h-5 text-slate-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z"
              />
            </svg>
            Achievements
          </a>
        </nav>

        <a
          href="#"
          className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-slate-400 hover:bg-white/5 transition-colors text-sm font-medium mt-auto"
        >
          <svg
            className="w-5 h-5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"
            />
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
            />
          </svg>
          Settings
        </a>
      </aside>

      {/* Main */}
      <div className="flex-1 flex flex-col">
        {/* Top bar */}
        <header className="h-16 flex items-center justify-end gap-4 px-8 border-b border-white/5">
          <button className="text-slate-400 hover:text-white transition-colors">
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"
              />
            </svg>
          </button>
          <button className="text-slate-400 hover:text-white transition-colors">
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M13 10V3L4 14h7v7l9-11h-7z"
              />
            </svg>
          </button>
          <div className="w-9 h-9 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 ring-2 ring-white/10" />
        </header>

        {/* Content */}
        <main className="flex-1 p-8 flex flex-col gap-6">
          {/* Profile card */}
          <Card className="bg-[#13131e] border border-white/8 rounded-2xl p-6 flex items-center gap-6">
            <div className="relative flex-shrink-0">
              <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-indigo-700 to-purple-900 flex items-center justify-center overflow-hidden ring-2 ring-indigo-500/30">
                <svg
                  className="w-12 h-12 text-indigo-300 opacity-60"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M12 12c2.7 0 4.8-2.1 4.8-4.8S14.7 2.4 12 2.4 7.2 4.5 7.2 7.2 9.3 12 12 12zm0 2.4c-3.2 0-9.6 1.6-9.6 4.8v2.4h19.2v-2.4c0-3.2-6.4-4.8-9.6-4.8z" />
                </svg>
              </div>
              <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 bg-indigo-600 text-white text-[10px] font-bold px-2 py-0.5 rounded-full">
                LVL {level}
              </span>
            </div>
            <div className="flex-1 min-w-0">
              <h2 className="text-xl font-bold text-white">Knowledge Seeker</h2>
              <p className="text-slate-400 text-sm mb-3">
                {xpToNextLevel - xp} XP away from next rank
              </p>
              <div className="relative h-2 rounded-full bg-white/10 overflow-hidden">
                <div
                  className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 transition-all"
                  style={{ width: `${xpProgress}%` }}
                />
              </div>
              <div className="flex justify-between mt-1.5">
                <span className="text-xs text-slate-500">{xp} XP</span>
                <span className="text-xs text-slate-500">
                  {xpToNextLevel} XP
                </span>
              </div>
            </div>
          </Card>

          {/* Active quests */}
          <Card className="bg-[#13131e] border border-white/8 rounded-2xl p-6">
            <div className="flex items-center justify-between mb-5">
              <h3 className="text-lg font-bold text-white">Active Quests</h3>
              <Dialog>
                <DialogTrigger asChild>
                  <Button className="h-9 px-4 rounded-xl text-xs font-semibold bg-white/8 hover:bg-white/12 text-white border border-white/10 shadow-none">
                    + ADD QUEST
                  </Button>
                </DialogTrigger>
                <DialogContent className="bg-[#1a1a2a] border border-white/10 text-slate-100 rounded-2xl p-6 max-w-md">
                  <DialogHeader>
                    <DialogTitle className="text-white text-xl font-bold">
                      Summon New Quest
                    </DialogTitle>
                  </DialogHeader>
                  <div className="mt-4 flex flex-col gap-5">
                    <div>
                      <p className="text-slate-400 text-xs font-semibold tracking-widest uppercase mb-2">
                        Quest Objective
                      </p>
                      <input
                        type="text"
                        placeholder="e.g., Defeat the Calculus Dragon..."
                        className="w-full rounded-xl border border-white/10 bg-white/[0.05] px-4 py-3 text-sm text-slate-100 placeholder:text-slate-500 outline-none focus:border-purple-500/50 focus:ring-2 focus:ring-purple-500/20 transition-colors"
                      />
                    </div>
                    <div>
                      <p className="text-slate-400 text-xs font-semibold tracking-widest uppercase mb-2">
                        Challenge Rating
                      </p>
                      <div className="grid grid-cols-3 gap-2">
                        <button className="py-3 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 text-slate-200 text-sm font-medium transition-colors">
                          Easy (+50)
                        </button>
                        <button className="py-3 rounded-xl border border-purple-500/60 bg-purple-600/30 text-white text-sm font-medium transition-colors">
                          Medium (+150)
                        </button>
                        <button className="py-3 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 text-slate-200 text-sm font-medium transition-colors">
                          Hard (+300)
                        </button>
                      </div>
                    </div>
                  </div>
                  <DialogFooter showCloseButton={false}>
                    <Button className="w-full mt-2 py-4 rounded-xl bg-gradient-to-r from-purple-500 to-pink-400 hover:from-purple-400 hover:to-pink-300 text-white text-sm font-semibold shadow-lg shadow-purple-500/30 transition-all flex items-center justify-center gap-2">
                      <svg
                        className="w-4 h-4"
                        fill="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path d="M12 2l1.5 4.5L18 8l-4.5 1.5L12 14l-1.5-4.5L6 8l4.5-1.5L12 2zm6 12l.75 2.25L21 17l-2.25.75L18 20l-.75-2.25L15 17l2.25-.75L18 14zM5 17l.5 1.5L7 19l-1.5.5L5 21l-.5-1.5L3 19l1.5-.5L5 17z" />
                      </svg>
                      Cast Quest
                    </Button>
                  </DialogFooter>
                </DialogContent>
              </Dialog>
            </div>

            <div className="flex flex-col gap-3">
              {todos.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-12 text-center">
                  <p className="text-slate-400 font-medium">No quests yet</p>
                  <p className="text-slate-600 text-sm mt-1">
                    Add your first quest above
                  </p>
                </div>
              ) : (
                todos.map((task, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-4 bg-[#0d0d14] rounded-xl px-5 py-4 hover:bg-white/[0.03] transition-colors group"
                  >
                    <button className="w-5 h-5 rounded-full border-2 border-slate-600 group-hover:border-indigo-400 transition-colors flex-shrink-0" />
                    <div className="flex-1 min-w-0">
                      <p className="text-slate-200 text-sm font-medium">
                        {task.name}
                      </p>
                      <div className="flex gap-1.5 mt-1.5">
                        <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full border border-indigo-400/40 text-indigo-400 tracking-wide">
                          ACADEMIC
                        </span>
                        <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full border border-slate-600 text-slate-400 tracking-wide">
                          MEDIUM
                        </span>
                      </div>
                    </div>
                    <span className="text-indigo-400 text-sm font-semibold flex-shrink-0">
                      +150 XP
                    </span>
                    <button className="opacity-0 group-hover:opacity-100 transition-opacity text-slate-600 hover:text-red-400 flex-shrink-0">
                      <svg
                        className="w-4 h-4"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M6 18L18 6M6 6l12 12"
                        />
                      </svg>
                    </button>
                  </div>
                ))
              )}
            </div>
          </Card>
        </main>
      </div>
    </div>
  );
};

export default Page;
