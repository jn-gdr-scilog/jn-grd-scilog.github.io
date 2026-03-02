import { MDXRemote } from "next-mdx-remote/rsc"
import { MDXComponents } from "@/components/mdx/MDXComponents"
import fs from "fs"
import path from "path"
import matter from "gray-matter"

export default async function HomePage() {
  const filePath = path.join(process.cwd(), "content", "home.mdx")
  const fileContents = fs.readFileSync(filePath, "utf8")
  const { content } = matter(fileContents)

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container max-w-5xl mx-auto px-4 py-12">
        <MDXRemote source={content} components={MDXComponents} />
      </div>
    </div>
  )
}