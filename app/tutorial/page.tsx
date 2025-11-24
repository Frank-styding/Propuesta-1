"use client";

import { useState, useRef, useEffect } from 'react';
import tutorialData from '@/data/tutorial.json';

interface VideoSegment {
  id: number;
  startTime: number;
  endTime: number;
  question: string;
  correctAnswer: string;
}

export default function TutorialPage() {
  const [gameState, setGameState] = useState<'initial' | 'playing' | 'question' | 'incorrect' | 'completed'>('initial');
  const [currentSegmentIndex, setCurrentSegmentIndex] = useState(0);
  const [showIncorrectMessage, setShowIncorrectMessage] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  const segments: VideoSegment[] = tutorialData.videoSegments;
  const currentSegment = segments[currentSegmentIndex];
  const videoUrl = process.env.NEXT_PUBLIC_VIDEO_URL || '/video.mp4';

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const handleTimeUpdate = () => {
      if (gameState === 'playing' && currentSegment) {
        if (video.currentTime >= currentSegment.endTime) {
          video.pause();
          setGameState('question');
        }
      }
    };

    video.addEventListener('timeupdate', handleTimeUpdate);
    return () => video.removeEventListener('timeupdate', handleTimeUpdate);
  }, [gameState, currentSegment]);

  const handleStart = () => {
    setGameState('playing');
    setCurrentSegmentIndex(0);
    if (videoRef.current) {
      videoRef.current.currentTime = segments[0].startTime;
      videoRef.current.play();
    }
  };

  const handleAnswer = (answer: 'correcto' | 'incorrecto') => {
    if (answer === currentSegment.correctAnswer) {
      // Respuesta correcta
      if (currentSegmentIndex < segments.length - 1) {
        // Hay más segmentos
        const nextIndex = currentSegmentIndex + 1;
        setCurrentSegmentIndex(nextIndex);
        setGameState('playing');
        if (videoRef.current) {
          videoRef.current.currentTime = segments[nextIndex].startTime;
          videoRef.current.play();
        }
      } else {
        // Completado
        setGameState('completed');
      }
    } else {
      // Respuesta incorrecta
      setShowIncorrectMessage(true);
      setTimeout(() => {
        setShowIncorrectMessage(false);
      }, 2000);
    }
  };

  const handleRestart = () => {
    setGameState('initial');
    setCurrentSegmentIndex(0);
    setShowIncorrectMessage(false);
    if (videoRef.current) {
      videoRef.current.currentTime = 0;
      videoRef.current.pause();
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex flex-col">
      {/* Header */}
      <header className="bg-white shadow-md py-6">
        <h1 className="text-4xl font-bold text-center text-indigo-600">
          Tutorial
        </h1>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex flex-col items-center justify-center p-8">
        {/* Video Container */}
        <div className="w-full max-w-3xl mb-8">
          <div className="bg-black rounded-lg overflow-hidden shadow-2xl">
            <video
              ref={videoRef}
              className="w-full aspect-video"
              src={videoUrl}
              controls={false}
            >
              Tu navegador no soporta el elemento de video.
            </video>
          </div>
        </div>

        {/* Control Area */}
        <div className="w-full max-w-3xl">
          {gameState === 'initial' && (
            <div className="text-center">
              <button
                onClick={handleStart}
                className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-4 px-12 rounded-lg text-xl shadow-lg transform transition hover:scale-105"
              >
                Comenzar
              </button>
            </div>
          )}

          {gameState === 'question' && (
            <div className="bg-white rounded-lg shadow-xl p-8">
              <h2 className="text-2xl font-semibold text-gray-800 mb-6 text-center">
                {currentSegment.question}
              </h2>
              <div className="flex gap-4 justify-center">
                <button
                  onClick={() => handleAnswer('correcto')}
                  className="bg-green-500 hover:bg-green-600 text-white font-bold py-3 px-8 rounded-lg text-lg shadow-md transform transition hover:scale-105"
                >
                  Correcto
                </button>
                <button
                  onClick={() => handleAnswer('incorrecto')}
                  className="bg-red-500 hover:bg-red-600 text-white font-bold py-3 px-8 rounded-lg text-lg shadow-md transform transition hover:scale-105"
                >
                  Incorrecto
                </button>
              </div>
            </div>
          )}

          {gameState === 'completed' && (
            <div className="bg-white rounded-lg shadow-xl p-8 text-center">
              <h2 className="text-3xl font-bold text-green-600 mb-6">
                ¡Capacitación Finalizada!
              </h2>
              <p className="text-gray-700 mb-8 text-lg">
                Has completado exitosamente el tutorial.
              </p>
              <button
                onClick={handleRestart}
                className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 px-8 rounded-lg text-lg shadow-md transform transition hover:scale-105"
              >
                Reiniciar
              </button>
            </div>
          )}

          {showIncorrectMessage && (
            <div className="bg-red-100 border-l-4 border-red-500 text-red-700 p-4 rounded shadow-lg mt-4 animate-pulse">
              <p className="font-bold text-center text-lg">
                ❌ Respuesta Incorrecta
              </p>
              <p className="text-center">Por favor, intenta nuevamente.</p>
            </div>
          )}

          {gameState === 'playing' && (
            <div className="bg-white rounded-lg shadow-xl p-6 text-center">
              <p className="text-gray-600 text-lg">
                Reproduciendo segmento {currentSegmentIndex + 1} de {segments.length}
              </p>
              <div className="w-full bg-gray-200 rounded-full h-2.5 mt-4">
                <div
                  className="bg-indigo-600 h-2.5 rounded-full transition-all duration-300"
                  style={{ width: `${((currentSegmentIndex + 1) / segments.length) * 100}%` }}
                ></div>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
