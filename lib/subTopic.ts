export type SubTopicSection = {
  title: string;
  paragraphs?: string[];
  items?: string[];
};

export type SubTopic = {
  slug: string;
  title: string;
  intro?: string;
  sections: SubTopicSection[];
};
