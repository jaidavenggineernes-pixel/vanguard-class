"use client";

import { useEffect, useState } from "react";
import { Users } from "lucide-react";

interface MemberItem {
  _id: string;
  name: string;
  role: string;
  bio?: string;
}

export default function AdminMembersPage() {
  const [members, setMembers] = useState<MemberItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/members")
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data)) {
          setMembers(data);
        }
      })
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-white mb-2">Data Anggota</h1>
        <p className="text-gray-400">Daftar anggota yang tersimpan di database.</p>
      </div>

      {loading ? (
        <div className="glass-panel rounded-2xl p-6 text-gray-300">Memuat data anggota...</div>
      ) : members.length === 0 ? (
        <div className="glass-panel rounded-2xl p-6 text-gray-400">Belum ada data anggota.</div>
      ) : (
        <div className="glass-panel rounded-2xl p-4 md:p-6 border border-white/10">
          <div className="flex items-center gap-2 mb-5">
            <Users className="w-5 h-5 text-primary" />
            <h2 className="text-xl font-bold text-white">Daftar Anggota</h2>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-white/10 text-sm text-gray-400">
                  <th className="py-3 px-3 font-medium">Nama</th>
                  <th className="py-3 px-3 font-medium">Role</th>
                  <th className="py-3 px-3 font-medium">Bio</th>
                </tr>
              </thead>
              <tbody className="text-sm">
                {members.map((member) => (
                  <tr key={member._id} className="border-b border-white/5 hover:bg-white/5">
                    <td className="py-3 px-3 text-white font-medium">{member.name}</td>
                    <td className="py-3 px-3 text-primary">{member.role}</td>
                    <td className="py-3 px-3 text-gray-400">{member.bio || "-"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
