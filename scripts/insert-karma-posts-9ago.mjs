// Carica in dashboard i 5 post karma pronti da copiare (batch 9 ago 2026)
// Run: node scripts/insert-karma-posts-9ago.mjs
import { readFileSync } from "fs";
const envFile = readFileSync(".env.local", "utf-8");
const dbUrl = envFile.split("\n").find(l => l.startsWith("DATABASE_URL="))?.replace("DATABASE_URL=", "")?.trim();
process.env.DATABASE_URL = dbUrl;
import { neon } from "@neondatabase/serverless";

const sql = neon(process.env.DATABASE_URL);

// Testo PRONTO da copiare. Nessuna istruzione: regola in feedback-reddit-karma-strategy.md
const posts = [
  {
    subreddit: "CasualConversation",
    title: "I finally sorted 12 years of photos and found stuff I'd completely forgotten",
    body: `Spent last weekend going through about 40,000 photos that had piled up across three old phones and two laptops. Found a video of my grandmother cooking that I didn't know existed. Also roughly 800 nearly identical shots of the same sunset.

The weird part was realising I remembered the trips I have fewer photos of much more clearly than the ones I documented obsessively.

Anyone else been through a big photo cleanup? Did you find anything you'd forgotten about?`,
  },
  {
    subreddit: "NoStupidQuestions",
    title: "Why do phone photos take up so much more space than they used to?",
    body: `A photo from my phone is now around 4MB. Ten years ago the same kind of shot was maybe 800KB and honestly looked fine on the screens we had.

I get that sensors got better, but I'm not printing any of this — it all ends up on Instagram at a fraction of the resolution anyway. Is there an actual reason beyond "storage got cheap so nobody optimises anymore"?`,
  },
  {
    subreddit: "DoesAnybodyElse",
    title: "DAE keep screenshots for years without ever looking at them again",
    body: `I have around 3,000 screenshots going back to 2019. Recipes, addresses, things someone said, error messages. I have opened maybe fifteen of them ever.

I keep taking them anyway. It feels like saving something even when I know I'll never go back.`,
  },
  {
    subreddit: "AskReddit",
    title: "What's a piece of software you use constantly that hasn't changed in ten years and doesn't need to?",
    body: `(post solo titolo — r/AskReddit non accetta corpo)`,
  },
  {
    subreddit: "CasualConversation",
    title: "The three-second rule I use for photos has saved me hours",
    body: `Someone told me this years ago and it stuck: when going through photos, if you can't decide within three seconds whether to keep one, delete it.

Sounds harsh but it works. The ones actually worth keeping are obvious instantly. Went from 40,000 photos to about 6,000 and I haven't missed a single one.

Do you have a rule like this for anything? Files, clothes, whatever.`,
  },
];

let inserted = 0;
for (const [i, p] of posts.entries()) {
  const redditId = `karma-9ago-${i + 1}`;
  try {
    await sql`
      INSERT INTO growth_reddit_posts
        (reddit_id, title, subreddit, url, comments_count, relevance_score, status, draft_comment)
      VALUES (
        ${redditId},
        ${"📝 POST KARMA — " + p.title},
        ${p.subreddit},
        ${"https://www.reddit.com/r/" + p.subreddit + "/submit?type=TEXT"},
        0,
        ${100 - i},
        'to_comment',
        ${p.body}
      )
      ON CONFLICT (reddit_id) DO UPDATE
        SET title = EXCLUDED.title, draft_comment = EXCLUDED.draft_comment
    `;
    inserted++;
    console.log(`✅ r/${p.subreddit} — ${p.title.slice(0, 60)}...`);
  } catch (err) {
    console.error(`❌ r/${p.subreddit}:`, err.message);
  }
}
console.log(`\n${inserted}/${posts.length} post caricati in dashboard growth → Reddit`);
