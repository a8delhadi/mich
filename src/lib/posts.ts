import fs from "fs";
import matter from "gray-matter";
import path from "path";
import readingTime from "reading-time";

export type Post = {
  slug: string;
  title: string;
  description: string;
  date: Date;
  minutes: string;
  content: string;
};

const folder = path.join(process.cwd(), "posts");

/** Markdown files of posts/, newest first. */
export function getPosts(): Post[] {
  if (!fs.existsSync(folder)) return [];
  return fs
    .readdirSync(folder)
    .filter((file) => file.endsWith(".md"))
    .map((file) => {
      const { data, content } = matter(fs.readFileSync(path.join(folder, file), "utf8"));
      return {
        slug: file.replace(/\.md$/, ""),
        title: data.title,
        description: data.description,
        date: new Date(data.date),
        minutes: readingTime(content).text,
        content,
      };
    })
    .sort((a, b) => b.date.getTime() - a.date.getTime());
}
