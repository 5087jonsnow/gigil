import React, { useState } from 'react';
import { ConversationalQuestionnaire } from './components/ConversationalQuestionnaire';
import { GiftCard } from './components/GiftCard';
import { GiftDetailModal } from './components/GiftDetailModal';

// Mock data for demonstration
const mockGifts = [
  {
    id: 1,
    title: "Personalized Photo Album",
    description: "A beautiful custom photo album to capture your memories",
    price: "$49.99",
    imageUrl: "https://images.unsplash.com/photo-1513519245088-0e12902e5a38?w=500",
    features: [
      "Premium quality paper",
      "Up to 50 photos",
      "Custom cover design",
      "Free shipping"
    ]
  },
  {
    id: 2,
    title: "Smart Home Speaker",
    description: "Voice-controlled speaker with premium sound quality",
    price: "$129.99",
    imageUrl: "https://images.unsplash.com/photo-1543512214-318c7553f230?w=500",
    features: [
      "Voice assistant integration",
      "360° sound",
      "Smart home control",
      "Multi-room audio"
    ]
  }
];

function App() {
  const [step, setStep] = useState<'questionnaire' | 'results'>('questionnaire');
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [selectedGift, setSelectedGift] = useState<typeof mockGifts[0] | null>(null);

  const handleQuestionnaireComplete = (answers: Record<string, string>) => {
    setAnswers(answers);
    setStep('results');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <h1 className="text-2xl font-bold text-gray-800">GiftGPT</h1>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8">
        {step === 'questionnaire' ? (
          <div className="max-w-2xl mx-auto">
            <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center">
              Let's find the perfect gift
            </h2>
            <ConversationalQuestionnaire onComplete={handleQuestionnaireComplete} />
          </div>
        ) : (
          <div>
            <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center">
              Recommended Gifts
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {mockGifts.map((gift) => (
                <GiftCard
                  key={gift.id}
                  title={gift.title}
                  description={gift.description}
                  price={gift.price}
                  imageUrl={gift.imageUrl}
                  onSelect={() => setSelectedGift(gift)}
                />
              ))}
            </div>
          </div>
        )}
      </main>

      {selectedGift && (
        <GiftDetailModal
          isOpen={!!selectedGift}
          onClose={() => setSelectedGift(null)}
          gift={selectedGift}
        />
      )}
    </div>
  );
}

export default App;
