import { useEffect, useState } from "react";
import "./App.css";

const API = "https://api.github.com/users/";

const App = () => {
  const [input, setInput] = useState("ankitaLakde");
  const [username, setUsername] = useState("ankitaLakde");
  const [user, setUser] = useState(null);
  const [repos, setRepos] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const controller = new AbortController();
    (async () => {
      try {
        setIsLoading(true);
        setError(null);
        const opts = { signal: controller.signal };
        const [u, r] = await Promise.all([
          fetch(API + username, opts),
          fetch(`${API}${username}/repos?per_page=100&sort=updated`, opts),
        ]);
        if (!u.ok)
          throw new Error(
            u.status === 404
              ? "User not found"
              : `Request failed (${u.status})`,
          );
        setUser(await u.json());
        setRepos(r.ok ? await r.json() : []);
      } catch (err) {
        if (err.name !== "AbortError") setError(err.message);
      } finally {
        if (!controller.signal.aborted) setIsLoading(false);
      }
    })();
    return () => controller.abort();
  }, [username]);

  const onSubmit = (e) => {
    e.preventDefault();
    if (input.trim()) setUsername(input.trim());
  };

  const top = [...repos]
    .sort((a, b) => b.stargazers_count - a.stargazers_count)
    .slice(0, 6);
  const stars = repos.reduce((s, r) => s + r.stargazers_count, 0);
  const langs = Object.entries(
    repos.reduce(
      (m, r) => (r.language && (m[r.language] = (m[r.language] || 0) + 1), m),
      {},
    ),
  )
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5);
  const langTotal = langs.reduce((s, [, n]) => s + n, 0);

  return (
    <div className="app">
      <header className="nav">
        <span className="brand">
          <span className="dot" />
          GitView
        </span>
        <form className="search" onSubmit={onSubmit}>
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Search GitHub username…"
            aria-label="GitHub username"
          />
          <button className="btn">Search</button>
        </form>
      </header>

      {isLoading && <div className="loader" />}
      {!isLoading && error && <p className="error">⚠ {error}</p>}

      {!isLoading && !error && user && (
        <main className="layout">
          <aside className="card profile">
            <img src={user.avatar_url} alt={user.login} className="avatar" />
            <h1>{user.name || user.login}</h1>
            <a
              className="handle"
              href={user.html_url}
              target="_blank"
              rel="noreferrer"
            >
              @{user.login}
            </a>
            {user.bio && <p className="bio">{user.bio}</p>}
            <ul className="meta">
              {user.company && <li>🏢 {user.company}</li>}
              {user.location && <li>📍 {user.location}</li>}
              {user.blog && (
                <li>
                  🔗{" "}
                  <a
                    href={
                      user.blog.startsWith("http")
                        ? user.blog
                        : `https://${user.blog}`
                    }
                    target="_blank"
                    rel="noreferrer"
                  >
                    {user.blog}
                  </a>
                </li>
              )}
              <li>
                📅 Joined{" "}
                {new Date(user.created_at).toLocaleDateString(undefined, {
                  month: "short",
                  year: "numeric",
                })}
              </li>
            </ul>
            <a
              className="btn full"
              href={user.html_url}
              target="_blank"
              rel="noreferrer"
            >
              View on GitHub
            </a>
          </aside>

          <section className="content">
            <div className="stats">
              {[
                ["Followers", user.followers],
                ["Following", user.following],
                ["Repos", user.public_repos],
                ["Stars", stars],
              ].map(([label, n]) => (
                <div key={label} className="card stat">
                  <span className="num">{n.toLocaleString()}</span>
                  <span className="label">{label}</span>
                </div>
              ))}
            </div>

            {langs.length > 0 && (
              <div className="card">
                <h2>Top languages</h2>
                <div className="bar">
                  {langs.map(([l, n], i) => (
                    <span
                      key={l}
                      style={{ flex: n, opacity: 1 - i * 0.17 }}
                      title={l}
                    />
                  ))}
                </div>
                <div className="legend">
                  {langs.map(([l, n], i) => (
                    <span key={l}>
                      <i style={{ opacity: 1 - i * 0.17 }} />
                      {l} {Math.round((n / langTotal) * 100)}%
                    </span>
                  ))}
                </div>
              </div>
            )}

            <h2 className="section-title">Top repositories</h2>
            <div className="repos">
              {top.map((r) => (
                <a
                  key={r.id}
                  className="card repo"
                  href={r.html_url}
                  target="_blank"
                  rel="noreferrer"
                >
                  <h3>{r.name}</h3>
                  <p>{r.description || "No description provided."}</p>
                  <div className="repo-foot">
                    {r.language && (
                      <span>
                        <i />
                        {r.language}
                      </span>
                    )}
                    <span>★ {r.stargazers_count}</span>
                    <span>⑂ {r.forks_count}</span>
                  </div>
                </a>
              ))}
              {top.length === 0 && (
                <p className="muted">No public repositories.</p>
              )}
            </div>
          </section>
        </main>
      )}
    </div>
  );
};

export default App;
