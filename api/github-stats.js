const GITHUB_USERNAME = "kjuhi-18";

export async function GET() {
  try {
    const headers = {
      Accept: "application/vnd.github+json",
      "X-GitHub-Api-Version": "2026-03-10",
      "User-Agent": "Kunal-Jhindal-Portfolio"
    };

    // Optional GitHub token.
    // If you add GITHUB_TOKEN in Vercel, API limits are much higher.
    if (process.env.GITHUB_TOKEN) {
      headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
    }

    // Get profile
    const profileResponse = await fetch(
      `https://api.github.com/users/${GITHUB_USERNAME}`,
      { headers }
    );

    if (!profileResponse.ok) {
      throw new Error("Failed to fetch GitHub profile");
    }

    const profile = await profileResponse.json();

    // Get repositories
    const reposResponse = await fetch(
      `https://api.github.com/users/${GITHUB_USERNAME}/repos?per_page=100&sort=updated`,
      { headers }
    );

    if (!reposResponse.ok) {
      throw new Error("Failed to fetch repositories");
    }

    const repos = await reposResponse.json();

    // Remove forks from language calculations
    const ownRepos = repos.filter(repo => !repo.fork);

    // ----------------------------------------
    // Calculate stars
    // ----------------------------------------

    const totalStars = ownRepos.reduce(
      (total, repo) => total + (repo.stargazers_count || 0),
      0
    );

    // ----------------------------------------
    // Calculate languages
    // ----------------------------------------

    const languageTotals = {};

    // Fetch languages for repositories
    const languageResults = await Promise.all(
      ownRepos.slice(0, 30).map(async repo => {
        try {
          const response = await fetch(
            `https://api.github.com/repos/${GITHUB_USERNAME}/${repo.name}/languages`,
            { headers }
          );

          if (!response.ok) return {};

          return await response.json();
        } catch {
          return {};
        }
      })
    );

    languageResults.forEach(languages => {
      Object.entries(languages).forEach(([language, bytes]) => {
        languageTotals[language] =
          (languageTotals[language] || 0) + bytes;
      });
    });

    const totalLanguageBytes = Object.values(languageTotals).reduce(
      (sum, value) => sum + value,
      0
    );

    const languages = Object.entries(languageTotals)
      .map(([name, bytes]) => ({
        name,
        bytes,
        percentage:
          totalLanguageBytes > 0
            ? ((bytes / totalLanguageBytes) * 100).toFixed(1)
            : "0.0"
      }))
      .sort((a, b) => b.bytes - a.bytes)
      .slice(0, 6);

    // ----------------------------------------
    // Recent GitHub activity
    // ----------------------------------------

    let recentActivity = [];

    try {
      const eventsResponse = await fetch(
        `https://api.github.com/users/${GITHUB_USERNAME}/events/public?per_page=10`,
        { headers }
      );

      if (eventsResponse.ok) {
        const events = await eventsResponse.json();

        recentActivity = events.map(event => ({
          type: event.type,
          repo: event.repo?.name || "",
          date: event.created_at
        }));
      }
    } catch {
      recentActivity = [];
    }

    // ----------------------------------------
    // Repository information
    // ----------------------------------------

    const repositories = ownRepos
      .sort(
        (a, b) =>
          new Date(b.updated_at) - new Date(a.updated_at)
      )
      .slice(0, 6)
      .map(repo => ({
        name: repo.name,
        description: repo.description,
        language: repo.language,
        stars: repo.stargazers_count,
        forks: repo.forks_count,
        url: repo.html_url,
        updated: repo.updated_at
      }));

    // ----------------------------------------
    // Final response
    // ----------------------------------------

    const data = {
      username: profile.login,
      name: profile.name,
      avatar: profile.avatar_url,
      profileUrl: profile.html_url,

      followers: profile.followers,
      following: profile.following,
      publicRepos: profile.public_repos,

      totalStars,

      languages,

      repositories,

      recentActivity,

      fetchedAt: new Date().toISOString()
    };

    return new Response(JSON.stringify(data), {
      status: 200,
      headers: {
        "Content-Type": "application/json",

        // Cache on Vercel/CDN for 30 minutes
        "Cache-Control":
          "s-maxage=1800, stale-while-revalidate=3600"
      }
    });

  } catch (error) {
    console.error(error);

    return new Response(
      JSON.stringify({
        error: "Unable to load GitHub statistics"
      }),
      {
        status: 500,
        headers: {
          "Content-Type": "application/json"
        }
      }
    );
  }
}