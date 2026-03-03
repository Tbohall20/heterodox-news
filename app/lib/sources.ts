export type Lean = 'left' | 'right' | 'center';

export interface Source {
  name: string;
  rss: string;
  lean: Lean;
  url: string;
}

export const SOURCES: Source[] = [
  // LEFT
  { name: 'ProPublica', rss: 'https://feeds.propublica.org/propublica/main', lean: 'left', url: 'https://www.propublica.org' },
  { name: 'The Guardian', rss: 'https://www.theguardian.com/world/rss', lean: 'left', url: 'https://www.theguardian.com' },
  { name: 'NPR', rss: 'https://feeds.npr.org/1001/rss.xml', lean: 'left', url: 'https://www.npr.org' },
  { name: 'Politico', rss: 'https://rss.politico.com/politics-news.xml', lean: 'left', url: 'https://www.politico.com' },
  { name: 'NY Times', rss: 'https://rss.nytimes.com/services/xml/rss/nyt/HomePage.xml', lean: 'left', url: 'https://www.nytimes.com' },
  { name: 'CNN', rss: 'http://rss.cnn.com/rss/cnn_topstories.rss', lean: 'left', url: 'https://www.cnn.com' },
  { name: 'Slate', rss: 'https://feeds.slate.com/slate/all', lean: 'left', url: 'https://slate.com' },
  { name: 'Washington Post', rss: 'https://feeds.washingtonpost.com/rss/national', lean: 'left', url: 'https://www.washingtonpost.com' },
  { name: 'The Atlantic', rss: 'https://www.theatlantic.com/feed/all/', lean: 'left', url: 'https://www.theatlantic.com' },
  { name: 'MSNBC', rss: 'https://www.msnbc.com/feeds/latest', lean: 'left', url: 'https://www.msnbc.com' },
  { name: 'Bloomberg', rss: 'https://feeds.bloomberg.com/politics/news.rss', lean: 'left', url: 'https://www.bloomberg.com' },

  // RIGHT
  { name: 'Breitbart', rss: 'https://feeds.feedburner.com/breitbart', lean: 'right', url: 'https://www.breitbart.com' },
  { name: 'The Hill', rss: 'https://thehill.com/feed/', lean: 'right', url: 'https://thehill.com' },
  { name: 'National Review', rss: 'https://www.nationalreview.com/feed/', lean: 'right', url: 'https://www.nationalreview.com' },
  { name: 'Gateway Pundit', rss: 'https://www.thegatewaypundit.com/feed/', lean: 'right', url: 'https://www.thegatewaypundit.com' },
  { name: 'Red State', rss: 'https://redstate.com/feed/', lean: 'right', url: 'https://redstate.com' },
  { name: 'Washington Examiner', rss: 'https://www.washingtonexaminer.com/feed/', lean: 'right', url: 'https://www.washingtonexaminer.com' },
  { name: 'The Post Millennial', rss: 'https://thepostmillennial.com/feed', lean: 'right', url: 'https://thepostmillennial.com' },
  { name: 'The Daily Signal', rss: 'https://www.dailysignal.com/feed', lean: 'right', url: 'https://www.dailysignal.com' },
  { name: 'NY Post', rss: 'https://nypost.com/feed/', lean: 'right', url: 'https://nypost.com' },
  { name: 'The Daily Caller', rss: 'https://dailycaller.com/feed/', lean: 'right', url: 'https://dailycaller.com' },
  { name: 'Townhall', rss: 'https://townhall.com/feed/', lean: 'right', url: 'https://townhall.com' },
  { name: 'Fox Business', rss: 'https://feeds.foxbusiness.com/foxbusiness/latest', lean: 'right', url: 'https://www.foxbusiness.com' },
  { name: 'The Blaze', rss: 'https://www.theblaze.com/feeds/feed.rss', lean: 'right', url: 'https://www.theblaze.com' },
  { name: 'The Federalist', rss: 'https://thefederalist.com/feed/', lean: 'right', url: 'https://thefederalist.com' },
  { name: 'Daily Wire', rss: 'https://www.dailywire.com/feeds/all-articles.rss', lean: 'right', url: 'https://www.dailywire.com' },
  { name: 'The National Pulse', rss: 'https://thenationalpulse.com/feed/', lean: 'right', url: 'https://thenationalpulse.com' },
  { name: 'The Western Journal', rss: 'https://www.westernjournal.com/feed/', lean: 'right', url: 'https://www.westernjournal.com' },
  { name: 'Epoch Times', rss: 'https://rsshub.app/epochtimes/us', lean: 'right', url: 'https://www.theepochtimes.com' },
  { name: 'Citizen Free Press', rss: 'https://citizenfreepress.com/feed/', lean: 'right', url: 'https://citizenfreepress.com' },

  // CENTER
  { name: 'BBC News', rss: 'http://feeds.bbci.co.uk/news/rss.xml', lean: 'center', url: 'https://www.bbc.com/news' },
  { name: 'Reuters', rss: 'https://rsshub.app/reuters/world', lean: 'center', url: 'https://www.reuters.com' },
  { name: 'Associated Press', rss: 'https://rsshub.app/apnews/topics/apf-topnews', lean: 'center', url: 'https://apnews.com' },
  { name: 'TechCrunch', rss: 'https://techcrunch.com/feed/', lean: 'center', url: 'https://techcrunch.com' },
  { name: 'CNBC', rss: 'https://www.cnbc.com/id/100003114/device/rss/rss.html', lean: 'center', url: 'https://www.cnbc.com' },
  { name: 'Daily Mail', rss: 'https://www.dailymail.co.uk/articles.rss', lean: 'center', url: 'https://www.dailymail.co.uk' },
  { name: 'The Intercept', rss: 'https://theintercept.com/feed/?rss', lean: 'center', url: 'https://theintercept.com' },
  { name: 'The Independent', rss: 'https://www.independent.co.uk/rss', lean: 'center', url: 'https://www.independent.co.uk' },
  { name: 'USA Today', rss: 'https://rssfeeds.usatoday.com/usatoday-NewsTopStories', lean: 'center', url: 'https://www.usatoday.com' },
  { name: 'Newsweek', rss: 'https://www.newsweek.com/rss', lean: 'center', url: 'https://www.newsweek.com' },
  { name: 'Wall Street Journal', rss: 'https://feeds.a.djnews.net/rss/RSSWorldNews', lean: 'center', url: 'https://www.wsj.com' },
  { name: 'MarketWatch', rss: 'https://feeds.marketwatch.com/marketwatch/topstories/', lean: 'center', url: 'https://www.marketwatch.com' },
];

export const LEAN_COLORS: Record<Lean, string> = {
  left: '#1a56db',
  right: '#c0392b',
  center: '#7e3af2',
};

export const LEAN_LABELS: Record<Lean, string> = {
  left: 'Left',
  right: 'Right',
  center: 'Center',
};

// Map source names to categories based on typical coverage
export function categorizeArticle(title: string, sourceName: string): string {
  const t = title.toLowerCase();
  const s = sourceName.toLowerCase();

  if (s.includes('techcrunch') || t.includes('tech') || t.includes('ai') || t.includes('software') || t.includes('apple') || t.includes('google') || t.includes('microsoft') || t.includes('openai')) return 'Technology';
  if (t.includes('entertain') || t.includes('movie') || t.includes('music') || t.includes('celebrity') || t.includes('hollywood') || t.includes('tv show') || t.includes('oscar') || t.includes('grammy')) return 'Entertainment';
  if (t.includes('market') || t.includes('stock') || t.includes('economy') || t.includes('gdp') || t.includes('fed') || t.includes('inflation') || t.includes('trade') || t.includes('business') || t.includes('dollar') || s.includes('cnbc') || s.includes('bloomberg') || s.includes('wsj') || s.includes('moneywise') || s.includes('fox business')) return 'Business';
  if (t.includes('trump') || t.includes('congress') || t.includes('senate') || t.includes('democrat') || t.includes('republican') || t.includes('elect') || t.includes('white house') || t.includes('biden') || t.includes('political') || t.includes('vote') || t.includes('legislation')) return 'Politics';
  return 'News';
}
