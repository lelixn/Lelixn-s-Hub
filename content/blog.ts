export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  category: string;
  date: string;
  readTime: string;
  featured: boolean;
  externalUrl?: string;
}

export const FALLBACK_BLOG_POSTS: BlogPost[] = [
  {
    id: "bun-vs-deno-vs-npm-the-modern-javascript-runtime-and-package-manager-battle",
    slug: "bun-vs-deno-vs-npm-the-modern-javascript-runtime-and-package-manager-battle",
    title: "⚡ Bun vs Deno vs npm: The Modern JavaScript Runtime & Package Manager Battle",
    excerpt: "The JavaScript ecosystem has matured far beyond its early days. What once revolved entirely around Node.js and npm has expanded to include modern runtimes like Deno and Bun, each addressing long-standing issues such as performance, security, and developer experience.",
    content: "The JavaScript ecosystem has matured far beyond its early days. What once revolved entirely around Node.js and npm has expanded to include modern runtimes like Deno and Bun, each addressing long-standing issues such as performance, security, and developer experience.",
    category: "Bun",
    date: "Dec 17, 2025",
    readTime: "8 min read",
    featured: true,
    externalUrl: "https://nodejs-deno-bun.hashnode.dev/bun-vs-deno-vs-npm-the-modern-javascript-runtime-and-package-manager-battle"
  },
  {
    id: "nodejs-auth-stateless-vs-stateful",
    slug: "nodejs-auth-stateless-vs-stateful",
    title: "How to Build Node.js Auth: Exploring Stateless vs Stateful auth",
    excerpt: "Authentication is a fundamental pillar of web security. When designing authentication for Node.js applications, two primary methodologies dominate: stateful session-based authentication and stateless token-based authentication.",
    content: "Authentication is a fundamental pillar of web security. When designing authentication for Node.js applications, two primary methodologies dominate: stateful session-based authentication and stateless token-based authentication.",
    category: "Node.js",
    date: "Aug 18, 2025",
    readTime: "6 min read",
    featured: false,
    externalUrl: "https://nodejsauth.hashnode.dev/nodejs-auth-stateless-vs-stateful"
  },
  {
    id: "sql-vs-nosql",
    slug: "sql-vs-nosql",
    title: "Understanding the Key Differences Between SQL and NoSQL Databases",
    excerpt: "Choosing the right database is one of the most critical architectural decisions you will make when building an application. The choice typically comes down to SQL (Relational) versus NoSQL (Non-relational) databases.",
    content: "Choosing the right database is one of the most critical architectural decisions you will make when building an application. The choice typically comes down to SQL (Relational) versus NoSQL (Non-relational) databases.",
    category: "Databases",
    date: "Jul 4, 2025",
    readTime: "5 min read",
    featured: false,
    externalUrl: "https://key-difference-sql-vs-nosql.hashnode.dev/sql-vs-nosql"
  }
];

// In memory list that can be updated after fetch
export let BLOG_POSTS: BlogPost[] = [...FALLBACK_BLOG_POSTS];

function parseXmlItems(xmlText: string): any[] {
  const items: any[] = [];
  const itemRegex = /<item>([\s\S]*?)<\/item>/g;
  let match;
  while ((match = itemRegex.exec(xmlText)) !== null) {
    const itemContent = match[1];
    
    const getTagValue = (tag: string) => {
      const escapedTag = tag.replace(":", "\\:");
      const tagRegex = new RegExp(`<${escapedTag}>(?:<!\\[CDATA\\[([\\s\\S]*?)\\]\\]>|([^<]*?))<\/${escapedTag}>`);
      const tagMatch = itemContent.match(tagRegex);
      if (tagMatch) {
        return tagMatch[1] !== undefined ? tagMatch[1] : (tagMatch[2] || "");
      }
      return "";
    };

    const title = getTagValue("title").trim();
    const description = getTagValue("description").trim();
    const link = getTagValue("link").trim();
    const pubDate = getTagValue("pubDate").trim();
    const contentEncoded = getTagValue("content:encoded").trim();
    
    // Extract enclosure/image URL
    const enclosureRegex = /<enclosure[^>]*url="([^"]*)"/;
    const enclosureMatch = itemContent.match(enclosureRegex);
    const coverImage = enclosureMatch ? enclosureMatch[1] : "";

    // Extract categories
    const categories: string[] = [];
    const categoryRegex = /<category>(?:<!\[CDATA\[([\s\S]*?)\]\]>|([^<]*?))<\/category>/g;
    let catMatch;
    while ((catMatch = categoryRegex.exec(itemContent)) !== null) {
      categories.push(catMatch[1] || catMatch[2] || "");
    }

    items.push({
      title,
      description,
      link,
      pubDate,
      contentEncoded,
      coverImage,
      categories
    });
  }
  return items;
}

export async function fetchHashnodePosts(username: string = "lelienpanda"): Promise<BlogPost[]> {
  const publications = [
    "nodejs-deno-bun.hashnode.dev",
    "nodejsauth.hashnode.dev",
    "key-difference-sql-vs-nosql.hashnode.dev"
  ];

  try {
    const fetchPromises = publications.map(async (domain) => {
      const url = `https://${domain}/rss.xml`;
      try {
        const res = await fetch(url, {
          next: { revalidate: 3600 },
          headers: {
            "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36"
          }
        });
        if (!res.ok) throw new Error(`HTTP status ${res.status}`);
        const xmlText = await res.text();
        return parseXmlItems(xmlText);
      } catch (e: any) {
        console.error(`Failed to fetch Hashnode RSS from ${domain}:`, e.message || e);
        return [];
      }
    });

    const results = await Promise.all(fetchPromises);
    const parsedItems: any[] = [];
    results.forEach((items) => {
      parsedItems.push(...items);
    });

    if (parsedItems.length === 0) {
      return FALLBACK_BLOG_POSTS;
    }

    // Sort by publication date descending so newest blogs show first
    parsedItems.sort((a, b) => new Date(b.pubDate).getTime() - new Date(a.pubDate).getTime());

    const posts = parsedItems.map((item: any, index: number) => {
      let slug = "post";
      try {
        const urlObj = new URL(item.link);
        const pathSegments = urlObj.pathname.split("/").filter(Boolean);
        if (pathSegments.length > 0) {
          slug = pathSegments[pathSegments.length - 1];
        }
      } catch (e) {
        const matches = item.link.match(/\/([^/]+)\/?$/);
        if (matches) {
          slug = matches[1];
        }
      }

      // Calculate read time based on contentEncoded text word count
      const plainText = item.contentEncoded.replace(/<[^>]*>/g, "");
      const wordCount = plainText.split(/\s+/).filter(Boolean).length;
      const readTimeInMinutes = Math.max(1, Math.round(wordCount / 200));

      const category = item.categories[0] || "Tech Writing";

      return {
        id: slug,
        slug: slug,
        title: item.title,
        excerpt: item.description,
        content: item.contentEncoded || item.description,
        category: category,
        date: new Date(item.pubDate).toLocaleDateString("en-US", {
          month: "short",
          day: "numeric",
          year: "numeric",
        }),
        readTime: `${readTimeInMinutes} min read`,
        featured: index === 0,
        externalUrl: item.link,
      };
    });

    BLOG_POSTS = posts;
    return posts;
  } catch (err) {
    console.error("Failed to query Hashnode RSS feeds, using fallback:", err);
    return FALLBACK_BLOG_POSTS;
  }
}
