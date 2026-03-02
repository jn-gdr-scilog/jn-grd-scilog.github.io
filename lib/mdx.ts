import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { Page, SiteConfig } from "@/types";

const contentDirectory = path.join(process.cwd(), "content");

// ========================================
// HELPERS
// ========================================

function readMDXFile(filePath: string) {
  if (!fs.existsSync(filePath)) {
    throw new Error(`File not found: ${filePath}`);
  }
  const fileContents = fs.readFileSync(filePath, "utf8");
  return matter(fileContents);
}

function readMDXDirectory(dirPath: string) {
  if (!fs.existsSync(dirPath)) {
    return [];
  }
  return fs
    .readdirSync(dirPath)
    .filter((fileName) => fileName.endsWith(".mdx"));
}

// ========================================
// PAGES
// ========================================

export async function getPage(
  slug: string,
): Promise<{ frontMatter: Page; content: string } | null> {
  const fullPath = path.join(contentDirectory, "pages", `${slug}.mdx`);

  try {
    const { data, content } = readMDXFile(fullPath);
    return {
      frontMatter: data as Page,
      content,
    };
  } catch (error) {
    return null;
  }
}

// ========================================
// SITE CONFIG
// ========================================

export async function getSiteConfig(): Promise<SiteConfig> {
  const configPath = path.join(contentDirectory, "config", "site.mdx");

  try {
    const { data, content } = readMDXFile(configPath);
    return {
      content,
      ...data,
    } as SiteConfig;
  } catch (error) {
    console.warn("Site config not found, using default values.");
    return {
      siteName: "GDR Scilog",
      tagline: "Conférence annuelle",
      dates: "Next dates to be annonced",
      venueName: "Polytech Lille",
      venueAddress: "Avenue Paul Langevin, 59655 Villeneuve-d'Ascq",
      venueCity: "Villeneuve-d'Ascq",
      email: "contact@gdrscilog2026.fr",
      phone: "+33 3 28 76 73 00",
    };
  }
}
