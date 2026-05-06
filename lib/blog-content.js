import "server-only";
import fs from "node:fs";
import path from "node:path";

const CATEGORY_BY_SLUG = {
  "emergency-plumber-luton": "Emergency",
  "drain-unblocking-luton": "Maintenance",
  "boiler-repair-installation-luton": "Maintenance",
  "leak-detection-luton": "Tips & Tricks",
  "bathroom-installation-luton": "Installation",
  "kitchen-plumbing-luton": "Installation",
  "central-heating-services-luton": "Maintenance",
  "shower-installation-repair-luton": "Installation",
  "plumbing-maintenance-checklist-luton": "Tips & Tricks",
  "plumber-cost-luton": "How-To Guides"
};

function parseMetadata(block, label) {
  const match = block.match(new RegExp(`\\*\\*${label}:\\*\\*\\s*([\\s\\S]*?)(?=\\n\\*\\*|\\n###|$)`));
  return match ? match[1].replace(/\s+/g, " ").trim() : "";
}

function parseFaqs(content) {
  const faqMatches = [...content.matchAll(/\*\*(.+?)\*\*\s*\n([^\n]+(?:\n(?!\*\*).+)*)/g)];
  return faqMatches.map(([, question, answer]) => ({
    question: question.trim(),
    answer: answer.replace(/\s+/g, " ").trim()
  }));
}

function parseSections(content) {
  const chunks = content.split(/\n### /).filter(Boolean);
  const sections = [];
  let faqs = [];
  let callToAction = "";

  for (const chunk of chunks) {
    const [headingLine, ...rest] = chunk.split("\n");
    const heading = headingLine.trim();
    const body = rest.join("\n").trim();

    if (heading === "FAQs") {
      faqs = parseFaqs(body);
      continue;
    }

    if (heading === "Call to Action") {
      callToAction = body.replace(/\*\*/g, "").replace(/\s+/g, " ").trim();
      continue;
    }

    const paragraphs = body
      .split(/\n\s*\n/)
      .map((paragraph) => paragraph.replace(/\*\*/g, "").replace(/\s+/g, " ").trim())
      .filter(Boolean);

    sections.push({ heading, paragraphs });
  }

  return { sections, faqs, callToAction };
}

function loadBlogsFromMarkdown() {
  const filePath = path.join(process.cwd(), "luton_plumb_plagiarism_free_blogs.md");
  const markdown = fs.readFileSync(filePath, "utf8");
  const entries = markdown
    .split(/\n---\n/)
    .filter((block) => block.trim().startsWith("## Blog"));

  return entries.map((entry) => {
    const titleMatch = entry.match(/^## Blog \d+:\s+(.+)$/m);
    const slug = parseMetadata(entry, "Slug");
    const { sections, faqs, callToAction } = parseSections(entry);

    return {
      slug,
      title: titleMatch ? titleMatch[1].trim() : slug,
      seoTitle: parseMetadata(entry, "SEO Title"),
      metaDescription: parseMetadata(entry, "Meta Description"),
      primaryKeyword: parseMetadata(entry, "Primary Keyword"),
      secondaryKeywords: parseMetadata(entry, "Secondary Keywords")
        .split(",")
        .map((item) => item.trim())
        .filter(Boolean),
      category: CATEGORY_BY_SLUG[slug] || "How-To Guides",
      date: "May 4, 2026",
      author: "LutonPlumb Team",
      excerpt: sections[0]?.paragraphs[0] || "",
      body: sections,
      faqs,
      callToAction
    };
  });
}

const blogs = loadBlogsFromMarkdown();

export { blogs };

export function getBlogBySlug(slug) {
  return blogs.find((item) => item.slug === slug);
}
