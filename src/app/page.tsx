import Header from '@/components/header';
import ChartCard from '@/components/dashboard/chart-card';
import RecommendationCard from '@/components/dashboard/recommendation-card';
import NewsCard from '@/components/dashboard/news-card';
import AlertsCard from '@/components/dashboard/alerts-card';
import GithubAgentCard from '@/components/dashboard/github-agent-card';

export default function Home() {
  return (
    <div className="flex min-h-screen w-full flex-col bg-background">
      <Header />
      <main className="flex-1 space-y-4 p-4 md:space-y-8 md:p-8">
        <div className="grid grid-cols-1 gap-4 md:gap-8 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <ChartCard />
          </div>
          <div className="space-y-4 md:space-y-8">
            <AlertsCard />
          </div>
        </div>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-8">
          <NewsCard />
          <RecommendationCard />
        </div>
        <div className="grid grid-cols-1 gap-4 md:gap-8">
            <GithubAgentCard />
        </div>
      </main>
    </div>
  );
}
