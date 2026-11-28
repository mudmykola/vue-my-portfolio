import siteContent from '../public/data/site-content.json';
import resumeData from '../public/data/resume.json';
import portfolioFallback from '../public/data/portfolio.json';

export default defineAppConfig({
  content: {
    site: siteContent,
    resume: resumeData,
    portfolioFallback: {
      ...portfolioFallback,
      source: 'fallback',
    },
  },
});
