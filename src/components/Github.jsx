
import { useState, useEffect } from "react";

function GitHub({theme}) {
  const [repositories, setRepositories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchRepositories() {
      try {
        const response = await fetch(
          "https://api.github.com/users/dhyeytrivediljcca-gif/repos?sort=updated"
        );

        if (!response.ok) {
          throw new Error("Failed to fetch GitHub repositories");
        }

        const data = await response.json();

        setRepositories(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    fetchRepositories();
  }, []);

  return (
    <section className="min-h-screen py-20 px-8">
      <h1 className="text-4xl font-bold text-center mb-10">
        My GitHub Repositories
      </h1>

      {loading && (
        <p className="text-center">Loading repositories...</p>
      )}

      {error && (
        <p className="text-center text-red-500">{error}</p>
      )}

      {!loading && !error && repositories.length === 0 && (
        <p className="text-center">No repositories found.</p>
      )}

      <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
        {repositories.map((repo) => (
          <div
            key={repo.id}
            className={`p-6 rounded-xl border rounded-xl ${
  theme === "dark"
    ? "bg-slate-900 border-slate-700 text-white"
    : "bg-white border-slate-200 text-slate-900 shadow-md"
}`}          >
            <h2 className="text-xl font-bold mb-3">
              {repo.name}
            </h2>

            <p className={`mb-4 ${
  theme === "dark" ? "text-slate-400" : "text-slate-600"
}`}>
              {repo.description || "No description available."}
            </p>

            <p className="text-sm text-blue-400 mb-4">
              Language: {repo.language || "Not specified"}
            </p>
            <div className="flex gap-4 text-sm text-slate-400 mb-4">
  <span>⭐ {repo.stargazers_count}</span>
  <span>🍴 {repo.forks_count}</span>
</div>

<p className="text-xs text-slate-500 mb-4">
  Updated: {new Date(repo.updated_at).toLocaleDateString()}
</p>

            <a
              href={repo.html_url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-400 hover:text-blue-300"
            >
              View Repository →
            </a>
          </div>
        ))}
      </div>
    </section>
  );
}

export default GitHub;
