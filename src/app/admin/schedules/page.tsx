"use client";

import { useEffect, useState } from "react";
import { Calendar, ClipboardList, Utensils } from "lucide-react";

interface ScheduleItem {
  _id: string;
  day: string;
  subjects: string[];
  picket: string[];
  mbg?: string;
}

export default function AdminSchedulesPage() {
  const [schedules, setSchedules] = useState<ScheduleItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/schedules")
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data)) {
          setSchedules(data);
        }
      })
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-white mb-2">Manajemen Jadwal</h1>
        <p className="text-gray-400">Data jadwal pelajaran, piket, dan MBG per hari.</p>
      </div>

      {loading ? (
        <div className="glass-panel rounded-2xl p-6 text-gray-300">Memuat data jadwal...</div>
      ) : schedules.length === 0 ? (
        <div className="glass-panel rounded-2xl p-6 text-gray-400">Belum ada data jadwal.</div>
      ) : (
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
          {schedules.map((schedule) => (
            <div
              key={schedule._id}
              className="glass-panel rounded-2xl p-6 border border-white/10"
            >
              <h2 className="text-xl font-bold text-primary mb-5">{schedule.day}</h2>

              <div className="space-y-5">
                <div>
                  <div className="flex items-center gap-2 text-white mb-2">
                    <Calendar className="w-4 h-4 text-blue-400" />
                    <h3 className="font-semibold">Mata Pelajaran</h3>
                  </div>
                  {schedule.subjects.length > 0 ? (
                    <div className="flex flex-wrap gap-2">
                      {schedule.subjects.map((subject, index) => (
                        <span
                          key={`${schedule._id}-subject-${index}`}
                          className="px-2.5 py-1 rounded-md text-xs bg-white/5 border border-white/10 text-gray-300"
                        >
                          {subject}
                        </span>
                      ))}
                    </div>
                  ) : (
                    <p className="text-sm text-gray-500">Belum ada mata pelajaran.</p>
                  )}
                </div>

                <div>
                  <div className="flex items-center gap-2 text-white mb-2">
                    <ClipboardList className="w-4 h-4 text-green-400" />
                    <h3 className="font-semibold">Jadwal Piket</h3>
                  </div>
                  {schedule.picket.length > 0 ? (
                    <ul className="list-disc list-inside text-sm text-gray-300 space-y-1">
                      {schedule.picket.map((person, index) => (
                        <li key={`${schedule._id}-picket-${index}`}>{person}</li>
                      ))}
                    </ul>
                  ) : (
                    <p className="text-sm text-gray-500">Belum ada jadwal piket.</p>
                  )}
                </div>

                <div>
                  <div className="flex items-center gap-2 text-white mb-2">
                    <Utensils className="w-4 h-4 text-orange-400" />
                    <h3 className="font-semibold">Info MBG</h3>
                  </div>
                  <p className="text-sm text-gray-300 bg-orange-500/10 border border-orange-500/20 rounded-lg px-3 py-2">
                    {schedule.mbg || "Belum ada informasi MBG."}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
