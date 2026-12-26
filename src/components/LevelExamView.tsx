import { useMemo, useRef, useState } from 'react';
import { Award, CheckCircle2, XCircle, Download, RotateCcw, ArrowRight } from 'lucide-react';
import { ALL_MODULES } from '../data/curriculum';
import type { LevelId } from '../types/nahwu';
import { saveExamBadge } from '../utils/activityStore';

interface LevelExamViewProps {
  onEarnXp: (key: string, amount: number) => void;
}

export function LevelExamView({ onEarnXp }: LevelExamViewProps) {
  const [level, setLevel] = useState<LevelId>(1);
  const [started, setStarted] = useState(false);
  const [idx, setIdx] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);
  const [studentName, setStudentName] = useState('');
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const questions = useMemo(() => {
    const pool = ALL_MODULES.filter((m) => m.level === level).flatMap((m) =>
      m.quiz.map((q) => ({ ...q, moduleTitle: m.titleId }))
    );
    return pool.slice(0, 12);
  }, [level]);

  const current = questions[idx];
  const passed = finished && score / Math.max(1, questions.length) >= 0.7;

  const drawCertificate = (nameToDraw: string) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const w = 1200;
    const h = 840;
    canvas.width = w;
    canvas.height = h;

    // Parchment background
    ctx.fillStyle = '#FFFDF7';
    ctx.fillRect(0, 0, w, h);

    // Outer Indigo border
    ctx.strokeStyle = '#3730A3';
    ctx.lineWidth = 18;
    ctx.strokeRect(28, 28, w - 56, h - 56);

    // Inner Gold border
    ctx.strokeStyle = '#D97706';
    ctx.lineWidth = 4;
    ctx.strokeRect(52, 52, w - 104, h - 104);

    // Corner diamonds
    ctx.fillStyle = '#D97706';
    for (const [cx, cy] of [[68, 68], [w - 68, 68], [68, h - 68], [w - 68, h - 68]]) {
      ctx.beginPath();
      ctx.moveTo(cx, cy - 10);
      ctx.lineTo(cx + 10, cy);
      ctx.lineTo(cx, cy + 10);
      ctx.lineTo(cx - 10, cy);
      ctx.closePath();
      ctx.fill();
    }

    // Header Arabic
    ctx.textAlign = 'center';
    ctx.fillStyle = '#312E81';
    ctx.font = 'bold 52px "Amiri", Georgia, serif';
    ctx.fillText('شَهَادَةُ إِتْمَامِ الْمُسْتَوَى', w / 2, 175);

    ctx.fillStyle = '#B45309';
    ctx.font = 'bold 20px "Plus Jakarta Sans", system-ui, sans-serif';
    ctx.fillText('NAHWU LAB • ENSIKLOPEDIA NAHWU SYAMILAH', w / 2, 225);

    // Divider line
    ctx.strokeStyle = '#E5E7EB';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(260, 260);
    ctx.lineTo(w - 260, 260);
    ctx.stroke();

    ctx.fillStyle = '#475569';
    ctx.font = '24px "Plus Jakarta Sans", system-ui, sans-serif';
    ctx.fillText('Diberikan dengan penuh penghargaan kepada:', w / 2, 330);

    // Student Name
    ctx.fillStyle = '#0F172A';
    ctx.font = 'bold 58px "Plus Jakarta Sans", system-ui, sans-serif';
    ctx.fillText(nameToDraw.trim() || 'Thalib al-‘Ilm', w / 2, 415);

    ctx.strokeStyle = '#D97706';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(300, 440);
    ctx.lineTo(w - 300, 440);
    ctx.stroke();

    // Level achievement
    const levelName =
      level === 1 ? 'Level 1 — Mubtadi’ (Al-Ajurrumiyyah & Pondasi)' :
      level === 2 ? 'Level 2 — Mutawassith (Qatr an-Nada & Nawasikh)' :
      'Level 3 — Mutaqaddim (Audah al-Masalik, Alfiyyah & Khilaf)';

    ctx.fillStyle = '#334155';
    ctx.font = '24px "Plus Jakarta Sans", system-ui, sans-serif';
    ctx.fillText('Telah berhasil lulus Ujian Komprehensif Ilmu Nahwu', w / 2, 505);

    ctx.fillStyle = '#3730A3';
    ctx.font = 'bold 30px "Plus Jakarta Sans", system-ui, sans-serif';
    ctx.fillText(levelName, w / 2, 558);

    const pct = Math.round((score / Math.max(1, questions.length)) * 100);
    ctx.fillStyle = '#059669';
    ctx.font = 'bold 26px "Plus Jakarta Sans", system-ui, sans-serif';
    ctx.fillText(`Skor Kelulusan: ${score}/${questions.length} (${pct}%)`, w / 2, 615);

    const dateStr = new Date().toLocaleDateString('id-ID', {
      day: 'numeric', month: 'long', year: 'numeric',
    });
    ctx.fillStyle = '#64748B';
    ctx.font = '20px "Plus Jakarta Sans", system-ui, sans-serif';
    ctx.fillText(`Diterbitkan secara digital pada ${dateStr}`, w / 2, 710);

    ctx.fillStyle = '#312E81';
    ctx.font = 'bold 26px "Amiri", serif';
    ctx.fillText('مختبر النحو — Barakallahu fi ‘ilmik', w / 2, 755);
  };

  const handleDownloadPng = () => {
    const finalName = studentName.trim() || 'Thalib al-‘Ilm';
    drawCertificate(finalName);
    saveExamBadge({
      level,
      score,
      total: questions.length,
      date: new Date().toISOString(),
      name: finalName,
    });
    const url = canvasRef.current?.toDataURL('image/png');
    if (!url) return;
    const a = document.createElement('a');
    a.href = url;
    a.download = `Syahadah-Nahwu-Lab-Level-${level}.png`;
    a.click();
  };

  const resetExam = (targetLevel: LevelId = level) => {
    setLevel(targetLevel);
    setStarted(false);
    setIdx(0);
    setSelected(null);
    setScore(0);
    setFinished(false);
  };

  return (
    <div className="space-y-4 rounded-3xl border border-stone-200 bg-white p-4 shadow-sm sm:p-6 dark:border-slate-800 dark:bg-slate-900">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-2.5 py-0.5 text-[11px] font-bold text-amber-900 dark:bg-amber-950 dark:text-amber-300">
            <Award className="h-3 w-3" />
            Ujian Akhir Level & Sertifikat Syahadah PNG
          </span>
          <h3 className="mt-1.5 text-base font-extrabold text-slate-900 sm:text-lg dark:text-white">
            Uji Kelulusan Komprehensif (Lulus ≥ 70%)
          </h3>
        </div>
        <div className="flex gap-1">
          {([1, 2, 3] as const).map((lv) => (
            <button
              key={lv}
              type="button"
              onClick={() => resetExam(lv)}
              className={`cursor-pointer rounded-xl border px-3 py-1 text-xs font-bold ${
                level === lv
                  ? 'border-indigo-600 bg-indigo-600 text-white'
                  : 'border-stone-200 bg-[#FAF9F6] text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
              }`}
            >
              L{lv}
            </button>
          ))}
        </div>
      </div>

      {!started && !finished && (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-stone-200 bg-[#FAF9F6] p-4 dark:border-slate-800 dark:bg-slate-950">
          <div className="text-xs text-slate-600 dark:text-slate-300">
            <span className="font-bold text-slate-900 dark:text-white">{questions.length} soal komprehensif Level {level}</span>. Raih skor minimal 70% untuk membuka & mengunduh Syahadah digital bergaya kaligrafi (.png).
          </div>
          <button
            type="button"
            onClick={() => setStarted(true)}
            className="cursor-pointer inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-4 py-2 text-xs font-bold text-white hover:bg-indigo-700"
          >
            Mulai Ujian Level {level} <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>
      )}

      {started && !finished && current && (
        <div className="space-y-3 rounded-2xl border border-stone-200 bg-[#FAF9F6] p-4 dark:border-slate-800 dark:bg-slate-950">
          <div className="flex justify-between text-[11px] font-bold text-slate-500">
            <span>Soal {idx + 1}/{questions.length} ({current.moduleTitle})</span>
            <span className="text-emerald-700 dark:text-emerald-400">Benar: {score}</span>
          </div>
          <p className="text-sm font-bold text-slate-900 dark:text-white">{current.questionId}</p>
          {current.arabicSnippet && (
            <div dir="rtl" className="font-arabic rounded-xl bg-white p-3 text-center text-2xl font-bold text-slate-900 dark:bg-slate-900 dark:text-white">
              {current.arabicSnippet}
            </div>
          )}
          <div className="grid gap-2 sm:grid-cols-2">
            {current.options.map((opt, i) => {
              const isSel = selected === i;
              const isCor = i === current.correctIndex;
              return (
                <button
                  key={opt}
                  type="button"
                  disabled={selected !== null}
                  onClick={() => {
                    setSelected(i);
                    if (isCor) setScore((s) => s + 1);
                  }}
                  className={`cursor-pointer flex items-center justify-between gap-2 rounded-xl border-2 px-3 py-2 text-left text-xs font-semibold ${
                    selected !== null && isCor
                      ? 'border-emerald-500 bg-emerald-50 text-emerald-900 dark:bg-emerald-950/60 dark:text-emerald-200'
                      : isSel && !isCor
                        ? 'border-rose-500 bg-rose-50 text-rose-900 dark:bg-rose-950/60 dark:text-rose-200'
                        : 'border-stone-200 bg-white text-slate-800 hover:border-indigo-400 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100'
                  }`}
                >
                  <span>{opt}</span>
                  {selected !== null && isCor && <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />}
                  {isSel && !isCor && <XCircle className="h-4 w-4 shrink-0 text-rose-600" />}
                </button>
              );
            })}
          </div>
          {selected !== null && (
            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => {
                  if (idx + 1 < questions.length) {
                    setIdx((i) => i + 1);
                    setSelected(null);
                  } else {
                    setFinished(true);
                    setStarted(false);
                    if (score / Math.max(1, questions.length) >= 0.7) {
                      onEarnXp(`exam-pass-l${level}`, 100);
                      setTimeout(() => drawCertificate(studentName), 50);
                    }
                  }
                }}
                className="cursor-pointer inline-flex items-center gap-1 rounded-xl bg-indigo-600 px-3.5 py-1.5 text-xs font-bold text-white"
              >
                {idx + 1 < questions.length ? 'Soal Berikutnya' : 'Selesaikan Ujian'}
              </button>
            </div>
          )}
        </div>
      )}

      {finished && (
        <div className="space-y-4 rounded-2xl border border-stone-200 bg-[#FAF9F6] p-4 dark:border-slate-800 dark:bg-slate-950">
          <div className="text-center">
            <div className={`text-lg font-extrabold ${passed ? 'text-emerald-700 dark:text-emerald-400' : 'text-rose-700 dark:text-rose-400'}`}>
              {passed
                ? `Mabruk! Anda Lulus Level ${level} (${score}/${questions.length})`
                : `Skor ${score}/${questions.length} — Belum mencapai 70%`}
            </div>
          </div>

          {passed && (
            <div className="space-y-3">
              <div className="flex flex-col gap-2 sm:flex-row">
                <input
                  type="text"
                  value={studentName}
                  onChange={(e) => {
                    setStudentName(e.target.value);
                    drawCertificate(e.target.value);
                  }}
                  placeholder="Ketik nama Anda untuk sertifikat..."
                  aria-label="Nama penerima sertifikat"
                  className="flex-1 rounded-xl border border-stone-300 bg-white px-3 py-2 text-xs font-bold text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                />
                <button
                  type="button"
                  onClick={handleDownloadPng}
                  className="cursor-pointer inline-flex items-center justify-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-2 text-xs font-bold text-white hover:bg-emerald-700"
                >
                  <Download className="h-3.5 w-3.5" /> Unduh PNG
                </button>
              </div>
              <canvas
                ref={canvasRef}
                className="mx-auto w-full max-w-xl rounded-xl border border-stone-200 shadow-sm"
              />
            </div>
          )}

          <div className="flex justify-center">
            <button
              type="button"
              onClick={() => resetExam(level)}
              className="cursor-pointer inline-flex items-center gap-1 rounded-xl border border-stone-300 bg-white px-3.5 py-1.5 text-xs font-bold text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
            >
              <RotateCcw className="h-3.5 w-3.5" /> Ulangi Ujian
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
