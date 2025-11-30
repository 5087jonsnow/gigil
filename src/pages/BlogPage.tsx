import { Header } from "../components/layout/Header";

const BlogPage = () => {
  return (
    <div className="min-h-screen bg-gray-900">
      <Header />

      <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20">
        {/* Blog Section Header */}
        <div className="mb-16 text-center max-w-3xl mx-auto">
          <h2 className="font-serif text-5xl md:text-6xl font-bold text-white mb-6 leading-tight">
            Stories Worth Reading
          </h2>
          <p className="text-lg text-gray-300 leading-relaxed">
            Discover captivating narratives, insightful perspectives, and beautiful design inspiration from our curated collection of articles.
          </p>
        </div>

        {/* Placeholder for Blog Posts */}
        <div className="text-center py-12">
          <p className="text-gray-400 mb-4">Blog posts will appear here.</p>
          <p className="text-sm text-gray-500">
            Connect to your backend to display blog content.
          </p>
        </div>
      </main>
    </div>
  );
};

export default BlogPage;
