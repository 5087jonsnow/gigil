import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface Question {
  id: number;
  text: string;
  type: 'multiple-choice' | 'text';
  options?: string[];
}

interface ConversationalQuestionnaireProps {
  onComplete: (answers: Record<string, string>) => void;
}

const questions: Question[] = [
  {
    id: 1,
    text: "Who are you shopping for?",
    type: "multiple-choice",
    options: ["Friend", "Family", "Partner", "Colleague"]
  },
  {
    id: 2,
    text: "What's your budget range?",
    type: "multiple-choice",
    options: ["Under $25", "$25-$50", "$50-$100", "$100+"]
  },
  {
    id: 3,
    text: "What are their interests?",
    type: "text"
  },
  {
    id: 4,
    text: "Any special occasion?",
    type: "multiple-choice",
    options: ["Birthday", "Anniversary", "Holiday", "Just Because"]
  }
];

export const ConversationalQuestionnaire: React.FC<ConversationalQuestionnaireProps> = ({ onComplete }) => {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [isTyping, setIsTyping] = useState(false);

  const handleAnswer = (answer: string) => {
    setAnswers(prev => ({
      ...prev,
      [questions[currentQuestionIndex].id]: answer
    }));
    
    setIsTyping(true);
    setTimeout(() => {
      setIsTyping(false);
      if (currentQuestionIndex < questions.length - 1) {
        setCurrentQuestionIndex(prev => prev + 1);
      } else {
        onComplete(answers);
      }
    }, 1000);
  };

  const currentQuestion = questions[currentQuestionIndex];

  return (
    <div className="max-w-md mx-auto p-4 min-h-[400px] flex flex-col">
      <div className="flex-1 overflow-y-auto mb-4">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentQuestionIndex}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="space-y-4"
          >
            <div className="bg-white rounded-lg p-4 shadow-sm">
              <p className="text-gray-800 text-lg font-medium">
                {currentQuestion.text}
              </p>
            </div>

            {isTyping && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex space-x-2 p-4"
              >
                <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce" />
                <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce delay-100" />
                <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce delay-200" />
              </motion.div>
            )}

            {!isTyping && currentQuestion.type === 'multiple-choice' && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="grid grid-cols-2 gap-3"
              >
                {currentQuestion.options?.map((option) => (
                  <button
                    key={option}
                    onClick={() => handleAnswer(option)}
                    className="bg-white p-3 rounded-lg shadow-sm hover:shadow-md transition-shadow
                             border border-gray-100 hover:border-blue-200 text-gray-700
                             focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50"
                  >
                    {option}
                  </button>
                ))}
              </motion.div>
            )}

            {!isTyping && currentQuestion.type === 'text' && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex flex-col space-y-3"
              >
                <input
                  type="text"
                  placeholder="Type your answer..."
                  className="w-full p-3 rounded-lg border border-gray-200 focus:outline-none
                           focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  onKeyPress={(e) => {
                    if (e.key === 'Enter') {
                      handleAnswer((e.target as HTMLInputElement).value);
                    }
                  }}
                />
                <button
                  onClick={() => {
                    const input = document.querySelector('input');
                    if (input) handleAnswer(input.value);
                  }}
                  className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600
                           transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500
                           focus:ring-opacity-50"
                >
                  Continue
                </button>
              </motion.div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="flex justify-center space-x-2">
        {questions.map((_, index) => (
          <div
            key={index}
            className={`w-2 h-2 rounded-full ${
              index === currentQuestionIndex
                ? 'bg-blue-500'
                : 'bg-gray-300'
            }`}
          />
        ))}
      </div>
    </div>
  );
}; 