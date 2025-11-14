import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Type, Hash, Smile, HelpCircle, Target, Sparkles, TrendingUp, Link, Users } from "lucide-react";

interface AnalysisSectionProps {
  text: string;
}

export const AnalysisSection = ({ text }: AnalysisSectionProps) => {
  // Advanced analysis based on text characteristics
  const wordCount = text.split(/\s+/).filter(Boolean).length;
  const hasHashtags = /#\w+/.test(text);
  const hashtagCount = (text.match(/#\w+/g) || []).length;
  const hasEmojis = /[\u{1F600}-\u{1F64F}\u{1F300}-\u{1F5FF}\u{1F680}-\u{1F6FF}\u{1F700}-\u{1F77F}\u{1F780}-\u{1F7FF}\u{1F800}-\u{1F8FF}\u{1F900}-\u{1F9FF}\u{1FA00}-\u{1FA6F}\u{1FA70}-\u{1FAFF}\u{2600}-\u{26FF}\u{2700}-\u{27BF}]/u.test(text);
  const emojiCount = (text.match(/[\u{1F600}-\u{1F64F}\u{1F300}-\u{1F5FF}\u{1F680}-\u{1F6FF}\u{1F700}-\u{1F77F}\u{1F780}-\u{1F7FF}\u{1F800}-\u{1F8FF}\u{1F900}-\u{1F9FF}\u{1FA00}-\u{1FA6F}\u{1FA70}-\u{1FAFF}\u{2600}-\u{26FF}\u{2700}-\u{27BF}]/gu) || []).length;
  const hasQuestion = /\?/.test(text);
  const questionCount = (text.match(/\?/g) || []).length;
  const hasCallToAction = /\b(click|visit|check out|learn more|sign up|subscribe|follow|join|download|buy|shop|get|try|swipe|tap|comment|share|tag|dm|message)\b/i.test(text);
  const hasNumbers = /\d+/.test(text);
  const hasUrls = /https?:\/\/[^\s]+/.test(text);
  const hasMentions = /@\w+/.test(text);
  const mentionCount = (text.match(/@\w+/g) || []).length;
  const sentenceCount = text.split(/[.!?]+/).filter(s => s.trim().length > 0).length;
  const avgWordsPerSentence = sentenceCount > 0 ? wordCount / sentenceCount : 0;

  const suggestions = [
    {
      icon: Type,
      title: "Content Length",
      description: wordCount >= 20 && wordCount <= 100 
        ? `Perfect length with ${wordCount} words. Ideal for engagement!`
        : wordCount < 20 
          ? `Too short at ${wordCount} words. Add more context (aim for 20-100 words).`
          : `Consider shortening from ${wordCount} words to 20-100 for better engagement.`,
      status: wordCount >= 20 && wordCount <= 100 ? "good" : "improve",
    },
    {
      icon: Hash,
      title: "Hashtags",
      description: hasHashtags
        ? hashtagCount >= 2 && hashtagCount <= 5
          ? `Perfect! Using ${hashtagCount} hashtags for optimal reach.`
          : hashtagCount > 5
            ? `Good use of hashtags, but ${hashtagCount} might be too many. Stick to 2-5 most relevant ones.`
            : `Using ${hashtagCount} hashtag. Consider adding 1-2 more for better reach.`
        : "Add 2-5 relevant hashtags to boost reach and discoverability.",
      status: hasHashtags && hashtagCount >= 2 && hashtagCount <= 5 ? "good" : "improve",
    },
    {
      icon: Smile,
      title: "Emojis",
      description: hasEmojis
        ? emojiCount >= 1 && emojiCount <= 3
          ? `Great! Using ${emojiCount} emoji(s) adds personality without overwhelming.`
          : emojiCount > 3
            ? `${emojiCount} emojis might be excessive. Aim for 1-3 for best impact.`
            : `Good use of emojis to add visual appeal.`
        : "Add 1-3 emojis to make your post more engaging and expressive.",
      status: hasEmojis && emojiCount >= 1 && emojiCount <= 3 ? "good" : "improve",
    },
    {
      icon: HelpCircle,
      title: "Questions",
      description: hasQuestion
        ? questionCount === 1
          ? "Excellent! One question encourages comments and interaction."
          : `${questionCount} questions detected. One focused question often works best.`
        : "Consider adding a question to boost engagement and comments.",
      status: hasQuestion && questionCount === 1 ? "good" : "improve",
    },
    {
      icon: Target,
      title: "Call to Action",
      description: hasCallToAction
        ? "Strong CTA detected. Clear direction for your audience."
        : "Add a clear call-to-action (click, visit, check out, etc.).",
      status: hasCallToAction ? "good" : "improve",
    },
    {
      icon: Sparkles,
      title: "Readability",
      description: avgWordsPerSentence > 0 && avgWordsPerSentence <= 20
        ? `Great readability! Average ${Math.round(avgWordsPerSentence)} words per sentence.`
        : avgWordsPerSentence > 20
          ? `Sentences are a bit long (avg ${Math.round(avgWordsPerSentence)} words). Break into shorter sentences for better flow.`
          : "Keep sentences concise for better readability.",
      status: avgWordsPerSentence > 0 && avgWordsPerSentence <= 20 ? "good" : "improve",
    },
  ];

  // Add bonus suggestions for advanced features
  if (hasNumbers) {
    suggestions.push({
      icon: TrendingUp,
      title: "Data-Driven",
      description: "Great! Including numbers/stats increases credibility and engagement.",
      status: "good",
    });
  }

  if (hasUrls) {
    suggestions.push({
      icon: Link,
      title: "Link Included",
      description: "Good! Link detected. Make sure it's relevant and working.",
      status: "good",
    });
  }

  if (hasMentions) {
    suggestions.push({
      icon: Users,
      title: "User Mentions",
      description: mentionCount === 1
        ? "Perfect! Mentioning one user can boost engagement."
        : `${mentionCount} mentions detected. Great for collaboration and reach!`,
      status: "good",
    });
  }

  const goodCount = suggestions.filter(s => s.status === "good").length;
  const score = Math.round((goodCount / suggestions.length) * 100);

  return (
    <div className="space-y-6">
      <Card className="shadow-lg border-t-4 border-t-primary">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-gradient-accent rounded-lg">
                <Sparkles className="w-5 h-5 text-accent-foreground" />
              </div>
              <div>
                <CardTitle className="text-xl">Engagement Analysis</CardTitle>
                <CardDescription className="mt-1">
                  Advanced AI-powered insights to maximize your social media performance
                </CardDescription>
              </div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold bg-gradient-primary bg-clip-text text-transparent">
                {score}%
              </div>
              <p className="text-xs text-muted-foreground">Score</p>
            </div>
          </div>
        </CardHeader>
      </Card>

      <div className="grid gap-4 md:grid-cols-2">
        {suggestions.map((suggestion, index) => {
          const Icon = suggestion.icon;
          return (
            <Card 
              key={index} 
              className="transition-all duration-300 hover:shadow-md hover:scale-[1.02]"
            >
              <CardContent className="pt-6">
                <div className="flex items-start gap-4">
                  <div className={`p-2 rounded-lg ${
                    suggestion.status === "good" 
                      ? "bg-primary/10 text-primary" 
                      : "bg-accent/10 text-accent"
                  }`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <h3 className="font-semibold">{suggestion.title}</h3>
                      <Badge 
                        variant={suggestion.status === "good" ? "default" : "secondary"}
                        className="text-xs"
                      >
                        {suggestion.status === "good" ? "✓ Good" : "⚠ Improve"}
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      {suggestion.description}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
};
