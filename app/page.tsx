"use client";

import { useState } from "react";

const STATS = {
  session: 1,
  messages: 41,
  totalTokens: "10.8k",
  activeDays: 1,
  currentStreak: 0,
  longestStreak: 1,
  lastActiveTime: "오후 10시",
  favoriteModel: "Sonnet 4.6",
};

function generateHeatmap() {
  const cells: { active: boolean; highlight: boolean }[] = [];
  for (let i = 0; i < 140; i++) {
    cells.push({ active: false, highlight: false });
  }
  cells[138] = { active: true, highlight: true };
  return cells;
}

export default function Home() {
  const [activeTab, setActiveTab] = useState<"overview" | "model">("overview");
  const [activePeriod, setActivePeriod] = useState<"all" | "30d" | "7d">("all");

  const heatmap = generateHeatmap();

  return (
    <div className="min-h-screen bg-white flex flex-col items-center justify-center px-4">
      <div className="w-full max-w-2xl">
        <h1 className="text-2xl font-semibold text-gray-900 mb-6 flex items-center gap-2">
          <span className="text-orange-500 text-3xl">✳</span>
          Majilju님, 다음 일정은 무엇인가요?
        </h1>

        <div className="border border-gray-200 rounded-xl overflow-hidden">
          <div className="flex items-center justify-between px-4 pt-3 pb-0 border-b border-gray-100">
            <div className="flex gap-1">
              {(["overview", "model"] as const).map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-3 py-2 text-sm transition-colors ${
                    activeTab === tab
                      ? "text-gray-900 font-medium border-b-2 border-gray-900"
                      : "text-gray-500 hover:text-gray-700"
                  }`}
                >
                  {tab === "overview" ? "개요" : "모델"}
                </button>
              ))}
            </div>
            <div className="flex gap-1">
              {(["all", "30d", "7d"] as const).map((p) => (
                <button
                  key={p}
                  onClick={() => setActivePeriod(p)}
                  className={`px-3 py-1.5 text-sm rounded transition-colors ${
                    activePeriod === p
                      ? "bg-gray-100 text-gray-900 font-medium"
                      : "text-gray-500 hover:text-gray-700"
                  }`}
                >
                  {p === "all" ? "전체" : p}
                </button>
              ))}
            </div>
          </div>

          <div className="p-4">
            <div className="grid grid-cols-4 gap-3 mb-4">
              <StatCell label="세션" value={STATS.session} />
              <StatCell label="메시지" value={STATS.messages} />
              <StatCell label="총 토큰" value={STATS.totalTokens} />
              <StatCell label="활성 일수" value={STATS.activeDays} />
              <StatCell label="현재 연속 일수" value={`${STATS.currentStreak}일`} />
              <StatCell label="최장 연속 일수" value={`${STATS.longestStreak}일`} />
              <StatCell label="최다 사용 시간" value={STATS.lastActiveTime} />
              <StatCell label="즐겨 사용한 모델" value={STATS.favoriteModel} />
            </div>

            <div className="grid gap-0.5" style={{ gridTemplateColumns: "repeat(20, 1fr)" }}>
              {heatmap.map((cell, i) => (
                <div
                  key={i}
                  className={`aspect-square rounded-sm ${
                    cell.highlight
                      ? "bg-blue-500"
                      : "bg-gray-100"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function StatCell({ label, value }: { label: string; value: string | number }) {
  return (
    <div className="bg-gray-50 rounded-lg p-3">
      <div className="text-xs text-gray-500 mb-1">{label}</div>
      <div className="text-sm font-semibold text-gray-900">{value}</div>
    </div>
  );
}
