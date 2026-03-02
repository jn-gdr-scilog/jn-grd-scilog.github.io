import { getPage, getSiteConfig } from "@/lib/mdx";
import { MDXRemote } from "next-mdx-remote/rsc";
import { MDXComponents } from "@/components/mdx/MDXComponents";
import { Hero } from "@/components/home/Hero";

export default async function HomePage() {
  const pageData = await getPage("home");
  const config = await getSiteConfig();

  if (!pageData) {
    return <div>Page not found</div>;
  }

  const { frontMatter, content } = pageData;

  return (
    <div className="min-h-screen">
      <Hero />
      <section className="container mx-auto px-4 py-12">
        <div className="prose prose-lg max-w-none">
          <MDXRemote source={content} components={MDXComponents} />
        </div>
      </section>
    </div>
  );
}
