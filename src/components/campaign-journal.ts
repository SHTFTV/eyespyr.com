import entries from "./campaign-journal.json";

export interface CampaignArticle {
  slug: string;
  title: string;
  description: string;
  date: string;
  publishedAt?: string;
  image: string;
  shareImage: string;
  imageAlt: string;
  imageCredit: string;
  imageWidth?: number;
  imageHeight?: number;
  sections: string[][];
  faq: { question: string; answer: string }[];
  sources: { title: string; url: string }[];
}

const campaignJournal: CampaignArticle[] = entries;
export default campaignJournal;
