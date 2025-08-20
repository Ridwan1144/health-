import React, { useState, useEffect } from "react";
import Header from "../components/Header";
import { Button } from "../components/ui/button";
import { Card, CardContent } from "../components/ui/card";
import { Timer, Trophy, MapPin, RefreshCw } from "lucide-react";

const GuessAndPlay = () => {
  const [gameState, setGameState] = useState("menu"); // menu, playing, result
  const [timeLeft, setTimeLeft] = useState(60);
  const [score, setScore] = useState(0);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);

  const gameQuestions = [
    {
      image: "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      correct: "Tokyo",
      options: ["Tokyo", "Seoul", "Beijing", "Bangkok"]
    },
    {
      image: "https://images.unsplash.com/photo-1502602898536-47ad22581b52?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      correct: "Paris",
      options: ["Paris", "Rome", "London", "Madrid"]
    },
    {
      image: "https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      correct: "New York",
      options: ["New York", "Chicago", "Los Angeles", "Miami"]
    },
    {
      image: "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      correct: "London",
      options: ["London", "Dublin", "Edinburgh", "Manchester"]
    },
    {
      image: "https://images.unsplash.com/photo-1539037116277-4db20889f2d4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      correct: "Barcelona",
      options: ["Barcelona", "Madrid", "Valencia", "Seville"]
    }
  ];

  useEffect(() => {
    let timer;
    if (gameState === "playing" && timeLeft > 0) {
      timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
    } else if (timeLeft === 0 && gameState === "playing") {
      endGame();
    }
    return () => clearTimeout(timer);
  }, [timeLeft, gameState]);

  const startGame = () => {
    setGameState("playing");
    setTimeLeft(60);
    setScore(0);
    setCurrentQuestion(0);
    setSelectedAnswer(null);
  };

  const selectAnswer = (answer) => {
    setSelectedAnswer(answer);
    if (answer === gameQuestions[currentQuestion].correct) {
      setScore(score + 10);
    }
    
    setTimeout(() => {
      if (currentQuestion < gameQuestions.length - 1) {
        setCurrentQuestion(currentQuestion + 1);
        setSelectedAnswer(null);
      } else {
        endGame();
      }
    }, 1500);
  };

  const endGame = () => {
    setGameState("result");
  };

  const resetGame = () => {
    setGameState("menu");
    setTimeLeft(60);
    setScore(0);
    setCurrentQuestion(0);
    setSelectedAnswer(null);
  };

  if (gameState === "menu") {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-600 via-blue-600 to-teal-600">
        <Header />
        
        <section className="pt-32 pb-16">
          <div className="max-w-4xl mx-auto px-6 text-center text-white">
            <h1 className="text-6xl font-bold mb-6">
              🎮 Guess the City!
            </h1>
            <p className="text-2xl mb-12 opacity-90">
              Test your world knowledge! Can you identify these famous cities?
            </p>
            
            <Card className="bg-white bg-opacity-10 backdrop-blur-md border-white border-opacity-20 max-w-2xl mx-auto">
              <CardContent className="p-12">
                <div className="space-y-6 text-white">
                  <div className="flex items-center justify-center space-x-3">
                    <Timer className="w-8 h-8" />
                    <span className="text-xl font-semibold">60 seconds</span>
                  </div>
                  <div className="flex items-center justify-center space-x-3">
                    <MapPin className="w-8 h-8" />
                    <span className="text-xl font-semibold">5 Cities to guess</span>
                  </div>
                  <div className="flex items-center justify-center space-x-3">
                    <Trophy className="w-8 h-8" />
                    <span className="text-xl font-semibold">10 points per correct answer</span>
                  </div>
                </div>
                
                <Button
                  onClick={startGame}
                  className="mt-8 bg-pink-500 hover:bg-pink-600 text-white font-bold text-xl px-12 py-4 rounded-full shadow-lg transform hover:scale-105 transition-all duration-300"
                >
                  Start Game!
                </Button>
              </CardContent>
            </Card>
          </div>
        </section>
      </div>
    );
  }

  if (gameState === "playing") {
    return (
      <div className="min-h-screen bg-gray-900">
        <Header />
        
        <section className="pt-24 pb-8">
          <div className="max-w-4xl mx-auto px-6">
            {/* Game Header */}
            <div className="flex items-center justify-between mb-8 text-white">
              <div className="flex items-center space-x-4">
                <Timer className="w-6 h-6" />
                <span className="text-2xl font-bold">{timeLeft}s</span>
              </div>
              <div className="text-center">
                <span className="text-lg opacity-75">Question</span>
                <div className="text-2xl font-bold">{currentQuestion + 1} / {gameQuestions.length}</div>
              </div>
              <div className="flex items-center space-x-4">
                <Trophy className="w-6 h-6" />
                <span className="text-2xl font-bold">{score} pts</span>
              </div>
            </div>

            {/* Question Image */}
            <Card className="mb-8 overflow-hidden">
              <div className="relative h-64 md:h-96">
                <img
                  src={gameQuestions[currentQuestion].image}
                  alt="Guess this city"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent">
                  <div className="absolute bottom-6 left-6 text-white">
                    <h2 className="text-3xl font-bold">Which city is this?</h2>
                  </div>
                </div>
              </div>
            </Card>

            {/* Answer Options */}
            <div className="grid grid-cols-2 gap-4">
              {gameQuestions[currentQuestion].options.map((option, index) => (
                <Button
                  key={index}
                  onClick={() => selectAnswer(option)}
                  disabled={selectedAnswer !== null}
                  className={`p-6 text-xl font-semibold rounded-xl transition-all duration-300 ${
                    selectedAnswer === null
                      ? "bg-white hover:bg-gray-100 text-gray-800 hover:shadow-lg transform hover:-translate-y-1"
                      : selectedAnswer === option
                        ? option === gameQuestions[currentQuestion].correct
                          ? "bg-green-500 text-white"
                          : "bg-red-500 text-white"
                        : option === gameQuestions[currentQuestion].correct
                          ? "bg-green-500 text-white"
                          : "bg-gray-400 text-gray-600"
                  }`}
                >
                  {option}
                </Button>
              ))}
            </div>
          </div>
        </section>
      </div>
    );
  }

  // Result screen
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-500 via-blue-500 to-purple-600">
      <Header />
      
      <section className="pt-32 pb-16">
        <div className="max-w-4xl mx-auto px-6 text-center text-white">
          <h1 className="text-6xl font-bold mb-6">
            🎉 Game Over!
          </h1>
          
          <Card className="bg-white bg-opacity-10 backdrop-blur-md border-white border-opacity-20 max-w-2xl mx-auto">
            <CardContent className="p-12">
              <div className="text-white space-y-6">
                <Trophy className="w-20 h-20 mx-auto text-yellow-400" />
                <div>
                  <div className="text-5xl font-bold mb-2">{score}</div>
                  <div className="text-xl opacity-90">Final Score</div>
                </div>
                <div>
                  <div className="text-3xl font-bold mb-2">{Math.round((score / (gameQuestions.length * 10)) * 100)}%</div>
                  <div className="text-lg opacity-90">Accuracy</div>
                </div>
                
                <div className="flex flex-col sm:flex-row gap-4 mt-8">
                  <Button
                    onClick={resetGame}
                    className="flex-1 bg-blue-500 hover:bg-blue-600 text-white font-bold py-3 px-6 rounded-full"
                  >
                    <RefreshCw className="w-5 h-5 mr-2" />
                    Play Again
                  </Button>
                  <Button
                    onClick={() => window.location.href = '/'}
                    variant="outline"
                    className="flex-1 border-white text-white hover:bg-white hover:text-gray-800 font-bold py-3 px-6 rounded-full"
                  >
                    Back Home
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
};

export default GuessAndPlay;