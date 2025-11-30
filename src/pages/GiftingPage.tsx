import { GiftingQuiz } from '../components/GiftingQuiz';
import { Header } from '../components/layout/Header';

const GiftingPage = () => {
  return (
    <div className="min-h-screen bg-gray-900">
      <Header />
      <GiftingQuiz />
    </div>
  );
};

export default GiftingPage;
