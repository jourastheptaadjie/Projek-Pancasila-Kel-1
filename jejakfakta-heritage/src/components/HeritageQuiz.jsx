import React, { useState } from 'react';
import {
  MapPin,
  CheckCircle2,
  XCircle,
  ArrowRight,
  RotateCcw,
  Award,
  HelpCircle,
} from 'lucide-react';
import { QUIZ_QUESTIONS } from '../data/quizData';
import { STATUS_CONFIG } from '../data/statusConfig';
import StatusBadge from './StatusBadge';

const STATUS_OPTIONS = Object.entries(STATUS_CONFIG);

function getPredicate(score, total) {
  const ratio = total > 0 ? score / total : 0;
  if (ratio >= 0.85) {
    return {
      title: 'Penjaga Jejak Kritis',
      message:
        'Luar biasa! Anda sudah sangat peka membedakan bukti sejarah primer, rekayasa AI, hoaks viral, serta kekayaan cerita rakyat Nusantara.',
    };
  }
  if (ratio >= 0.5) {
    return {
      title: 'Penelaah Budaya Peka',
      message:
        'Bagus! Anda memahami prinsip dasar verifikasi sejarah yang etis. Terus latih kepekaan terhadap anakronisme visual dan konteks tradisi lisan.',
    };
  }
  return {
    title: 'Penjelajah Literasi Awal',
    message:
      'Langkah awal yang baik! Anda bisa meninjau kembali panduan deteksi AI dan glosarium di atas, lalu mencoba simulasi ini sekali lagi.',
  };
}

export default function HeritageQuiz() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedStatus, setSelectedStatus] = useState(null);
  const [score, setScore] = useState(0);
  const [isFinished, setIsFinished] = useState(false);

  const totalQuestions = QUIZ_QUESTIONS.length;
  const currentQuestion = QUIZ_QUESTIONS[currentIndex];
  const isAnswered = selectedStatus !== null;
  const isCorrect = isAnswered && selectedStatus === currentQuestion.correctStatus;

  const handleSelectOption = (statusKey) => {
    if (isAnswered) return;
    setSelectedStatus(statusKey);
    if (statusKey === currentQuestion.correctStatus) {
      setScore((prev) => prev + 1);
    }
  };

  const handleNext = () => {
    if (currentIndex + 1 < totalQuestions) {
      setCurrentIndex((prev) => prev + 1);
      setSelectedStatus(null);
    } else {
      setIsFinished(true);
    }
  };

  const handleRestart = () => {
    setCurrentIndex(0);
    setSelectedStatus(null);
    setScore(0);
    setIsFinished(false);
  };

  if (isFinished) {
    const predicate = getPredicate(score, totalQuestions);
    return (
      <div
        className="bg-white rounded-2xl border border-stone-200 p-6 sm:p-8 text-center"
        role="status"
        aria-live="polite"
      >
        <div className="w-14 h-14 rounded-2xl bg-amber-100 text-amber-800 flex items-center justify-center mx-auto mb-4">
          <Award className="w-7 h-7" aria-hidden="true" />
        </div>
        <p className="text-xs font-bold uppercase tracking-wider text-amber-800 mb-1">
          Simulasi Selesai
        </p>
        <h3 className="text-2xl font-extrabold text-stone-900 mb-2">
          Skor Anda: {score} dari {totalQuestions}
        </h3>
        <span className="inline-block px-3 py-1 rounded-full bg-amber-50 border border-amber-200 text-amber-900 text-xs font-semibold mb-4">
          Predikat: {predicate.title}
        </span>
        <p className="text-sm text-stone-600 max-w-xl mx-auto leading-relaxed mb-6">
          {predicate.message}
        </p>
        <button
          type="button"
          onClick={handleRestart}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-amber-800 hover:bg-amber-900 text-white text-sm font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-amber-600/40"
        >
          <RotateCcw className="w-4 h-4" aria-hidden="true" />
          Ulangi Simulasi
        </button>
      </div>
    );
  }

  const progressPercent = Math.round(((currentIndex + (isAnswered ? 1 : 0)) / totalQuestions) * 100);

  return (
    <div className="bg-white rounded-2xl border border-stone-200 p-6 sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
        <div className="flex items-center gap-2">
          <HelpCircle className="w-5 h-5 text-amber-800" aria-hidden="true" />
          <span className="text-xs font-bold uppercase tracking-wider text-amber-800">
            Soal {currentIndex + 1} dari {totalQuestions}
          </span>
        </div>
        <span className="text-xs font-medium text-stone-500">
          Skor sementara: <strong className="text-stone-800">{score}</strong>
        </span>
      </div>

      {/* Progress bar */}
      <div
        className="w-full h-2 rounded-full bg-stone-100 overflow-hidden mb-6"
        role="progressbar"
        aria-label="Progres simulasi kuis"
        aria-valuemin={0}
        aria-valuemax={totalQuestions}
        aria-valuenow={currentIndex + (isAnswered ? 1 : 0)}
      >
        <div
          className="h-full bg-amber-700 transition-all duration-300"
          style={{ width: `${progressPercent}%` }}
        />
      </div>

      {/* Skenario Soal */}
      <div className="p-5 rounded-xl bg-stone-50 border border-stone-200 mb-6">
        <div className="flex items-center gap-1.5 text-xs font-medium text-stone-500 mb-2">
          <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
          Konteks Wilayah: {currentQuestion.region}
        </div>
        <p className="text-base sm:text-lg font-semibold text-stone-900 leading-relaxed">
          "{currentQuestion.claim}"
        </p>
      </div>

      {/* 4 Pilihan Label */}
      <fieldset className="mb-6">
        <legend className="text-xs font-semibold text-stone-600 mb-3">
          Bagaimana klasifikasi paling tepat menurut prinsip verifikasi etis?
        </legend>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {STATUS_OPTIONS.map(([key, cfg]) => {
            const isSelected = selectedStatus === key;
            const isAnswerKey = currentQuestion.correctStatus === key;

            let optionClasses =
              'border-stone-200 bg-white text-stone-800 hover:border-amber-400 hover:bg-amber-50/40';
            if (isAnswered) {
              if (isAnswerKey) {
                optionClasses = 'border-emerald-400 bg-emerald-50 text-emerald-950';
              } else if (isSelected) {
                optionClasses = 'border-rose-400 bg-rose-50 text-rose-950';
              } else {
                optionClasses = 'border-stone-200 bg-stone-50 text-stone-400 opacity-75';
              }
            }

            return (
              <button
                key={key}
                type="button"
                disabled={isAnswered}
                aria-pressed={isSelected}
                onClick={() => handleSelectOption(key)}
                className={`text-left p-4 rounded-xl border transition-all focus:outline-none focus:ring-2 focus:ring-amber-600/40 disabled:cursor-default ${optionClasses}`}
              >
                <div className="flex items-center gap-2 mb-1">
                  <span className={`w-2 h-2 rounded-full ${cfg.dot}`} aria-hidden="true" />
                  <span className="text-sm font-bold">{cfg.label}</span>
                </div>
                <p className="text-xs text-stone-600 leading-snug">{cfg.description}</p>
              </button>
            );
          })}
        </div>
      </fieldset>

      {/* Umpan Balik Jawaban */}
      {isAnswered && (
        <div
          role="status"
          aria-live="polite"
          className={`p-5 rounded-xl border mb-5 ${
            isCorrect
              ? 'bg-emerald-50/80 border-emerald-200'
              : 'bg-amber-50/80 border-amber-200'
          }`}
        >
          <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
            <div className="flex items-center gap-2 font-bold text-sm text-stone-900">
              {isCorrect ? (
                <>
                  <CheckCircle2 className="w-5 h-5 text-emerald-700" aria-hidden="true" />
                  Jawaban Tepat!
                </>
              ) : (
                <>
                  <XCircle className="w-5 h-5 text-rose-700" aria-hidden="true" />
                  Kurang Tepat — Mari Cermati Konteksnya
                </>
              )}
            </div>
            <StatusBadge status={currentQuestion.correctStatus} />
          </div>
          <p className="text-sm text-stone-700 leading-relaxed">
            {currentQuestion.explanation}
          </p>
        </div>
      )}

      {/* Tombol Lanjut */}
      {isAnswered && (
        <div className="flex justify-end">
          <button
            type="button"
            onClick={handleNext}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-amber-800 hover:bg-amber-900 text-white text-sm font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-amber-600/40"
          >
            {currentIndex + 1 < totalQuestions ? 'Lanjut ke Soal Berikutnya' : 'Lihat Hasil Simulasi'}
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      )}
    </div>
  );
}
