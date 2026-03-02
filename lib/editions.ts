import { Edition } from "@/types";

export async function getEditions(): Promise<Edition[]> {
  const editions: Edition[] = [
    // {
    //   year: "2025",
    //   location: "Paris",
    //   dates: "10-12 Juin 2025",
    //   url: "https://gdr-scilog.github.io/2025",
    // },
    // {
    //   year: "2024",
    //   location: "Lyon",
    //   dates: "12-14 Juin 2024",
    //   url: "https://gdr-scilog.github.io/2024",
    // },
  ];

  return editions.sort((a, b) => parseInt(b.year) - parseInt(a.year));
}

export async function getEditionsFromGitHub(): Promise<Edition[]> {
  try {
    const response = await fetch(
      "https://api.github.com/orgs/jn-gdr-scilog/repos",
      {
        headers: {
          Accept: "application/vnd.github.v3+json",
        },
        next: { revalidate: 3600 },
      },
    );

    if (!response.ok) {
      console.error("GitHub API error:", response.status, response.statusText);
      throw new Error("Failed to fetch repos");
    }

    console.log("GitHub API response status:", response.status);
    const repos = await response.json();

    const editions = repos
      .filter((repo: any) => /^\d{4}$/.test(repo.name))
      .map((repo: any) => {
        const parts = (repo.description || "")
          .split("|")
          .map((s: string) => s.trim());

        console.log(parts);

        return {
          year: repo.name,
          location: parts[0] || "À venir",
          dates: parts[1],
          url: repo.homepage || `https://jn-gdr-scilog.github.io/${repo.name}`,
        };
      })
      .sort((a: Edition, b: Edition) => parseInt(b.year) - parseInt(a.year));

    return editions;
  } catch (error) {
    console.error("Error fetching editions:", error);
    return [];
  }
}
