import { useState } from "react";

const courts = [
  { id: 1, name: "Revolution Park", neighborhood: "Wilmore", hoops: 4, lit: true, surface: "Asphalt", rating: 4.5, lat: 35.208, lng: -80.871, free: true },
  { id: 2, name: "Reedy Creek Park", neighborhood: "University City", hoops: 2, lit: false, surface: "Asphalt", rating: 4.2, lat: 35.334, lng: -80.734, free: true },
  { id: 3, name: "Veterans Park", neighborhood: "South End", hoops: 2, lit: true, surface: "Concrete", rating: 3.8, lat: 35.207, lng: -80.855, free: true },
  { id: 4, name: "Cordelia Park", neighborhood: "NoDa", hoops: 2, lit: false, surface: "Asphalt", rating: 4.0, lat: 35.247, lng: -80.821, free: true },
  { id: 5, name: "Renaissance Park", neighborhood: "Westover Hills", hoops: 4, lit: true, surface: "Asphalt", rating: 4.7, lat: 35.185, lng: -80.888, free: true },
  { id: 6, name: "Romare Bearden Park", neighborhood: "Uptown", hoops: 2, lit: true, surface: "Sport Court", rating: 4.9, lat: 35.227, lng: -80.843, free: true },
];

const games = [
  { id: 1, court: "Revolution Park", time: "Today 6:00 PM", level: "Casual", spots: 3, total: 10, host: "Marcus T.", players: ["Marcus T.", "DeShawn L.", "Chris W.", "Jamal K.", "Toya M.", "Ray B.", "Keisha N."] },
  { id: 2, court: "Romare Bearden Park", time: "Today 7:30 PM", level: "Competitive", spots: 1, total: 10, host: "Jordan P.", players: ["Jordan P.", "Terrell M.", "Bria J.", "Damon S.", "Nate C.", "Alicia R.", "Mike F.", "Simone D.", "Ben A."] },
  { id: 3, court: "Renaissance Park", time: "Sat 10:00 AM", level: "Intermediate", spots: 5, total: 10, host: "Kesha R.", players: ["Kesha R.", "Devon A.", "Lil C.", "Monique T.", "Mike J."] },
  { id: 4, court: "Cordelia Park", time: "Sun 4:00 PM", level: "Casual", spots: 6, total: 8, host: "Andre B.", players: ["Andre B.", "Tamika H."] },
];

const feed = [
  { id: 1, user: "Marcus T.", time: "2h ago", text: "Revolution Park courts are fresh after the resurfacing 🔥 Best they've looked in years. Run at 6 tonight!", avatar: "MT" },
  { id: 2, user: "Kesha R.", time: "4h ago", text: "Anyone know if Reedy Creek has lights? Trying to organize a late run this weekend", avatar: "KR" },
  { id: 3, user: "Jordan P.", time: "5h ago", text: "Bearden got that competitive energy tonight. We need ONE more serious player. No ballhogs lol 🏀", avatar: "JP" },
  { id: 4, user: "Andre B.", time: "1d ago", text: "Cordelia is slept on fr. Small court but the competition is real. Come Sunday 4pm", avatar: "AB" },
];

const levelColors = { Casual: "#22c55e", Intermediate: "#f59e0b", Competitive: "#ef4444" };

export default function HoopCharlotte() {
  const [activeTab, setActiveTab] = useState("home");
  const [joinedGames, setJoinedGames] = useState([]);
  const [showPostModal, setShowPostModal] = useState(false);
  const [selectedCourt, setSelectedCourt] = useState(null);
  const [postForm, setPostForm] = useState({ court: "", time: "", level: "Casual", spots: 5 });
  const [feedInput, setFeedInput] = useState("");
  const [feedPosts, setFeedPosts] = useState(feed);
  const [gamesList, setGamesList] = useState(games);
  const [likedPosts, setLikedPosts] = useState([]);

  const joinGame = (id) => setJoinedGames(prev => prev.includes(id) ? prev.filter(g => g !== id) : [...prev, id]);
  const toggleLike = (id) => setLikedPosts(prev => prev.includes(id) ? prev.filter(p => p !== id) : [...prev, id]);

  const postGame = () => {
    if (!postForm.court || !postForm.time) return;
    setGamesList(prev => [{
      id: Date.now(), court: postForm.court, time: postForm.time,
      level: postForm.level, spots: Number(postForm.spots), total: Number(postForm.spots) + 2,
      host: "You", players: ["You"]
    }, ...prev]);
    setShowPostModal(false);
    setPostForm({ court: "", time: "", level: "Casual", spots: 5 });
    setActiveTab("games");
  };

  const postToFeed = () => {
    if (!feedInput.trim()) return;
    setFeedPosts(prev => [{ id: Date.now(), user: "You", time: "Just now", text: feedInput, avatar: "YO" }, ...prev]);
    setFeedInput("");
  };

  return (
    <div style={{ fontFamily: "'Bebas Neue', 'Anton', sans-serif", background: "#0a0a0f", minHeight: "100vh", color: "#fff", maxWidth: 430, margin: "0 auto", position: "relative", overflow: "hidden" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=DM+Sans:wght@400;500;600&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        ::-webkit-scrollbar { width: 0; }
        .tab-btn { background: none; border: none; cursor: pointer; transition: all 0.2s; }
        .court-card:hover { transform: translateY(-2px); }
        .join-btn:active { transform: scale(0.96); }
        @keyframes slideUp { from { opacity:0; transform: translateY(30px); } to { opacity:1; transform: translateY(0); } }
        @keyframes fadeIn { from { opacity:0; } to { opacity:1; } }
        .slide-up { animation: slideUp 0.4s ease forwards; }
        .fade-in { animation: fadeIn 0.3s ease forwards; }
        input, select, textarea { font-family: 'DM Sans', sans-serif; }
      `}</style>

      {/* Header */}
      <div style={{ background: "linear-gradient(135deg, #0a0a0f 0%, #1a0a2e 100%)", padding: "20px 20px 0", borderBottom: "1px solid rgba(255,107,0,0.2)" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <span style={{ fontSize: 28, letterSpacing: 2, color: "#ff6b00" }}>HOOP</span>
              <span style={{ fontSize: 28, letterSpacing: 2 }}>CHARLOTTE</span>
              <span style={{ fontSize: 22 }}>🏀</span>
            </div>
            <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 11, color: "#888", letterSpacing: 1, textTransform: "uppercase" }}>Charlotte, NC · Find Your Run</div>
          </div>
          <div style={{ width: 40, height: 40, borderRadius: "50%", background: "linear-gradient(135deg, #ff6b00, #ff3d00)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16, fontFamily: "'DM Sans',sans-serif", fontWeight: 600 }}>YO</div>
        </div>

        {/* Tabs */}
        <div style={{ display: "flex", gap: 0 }}>
          {[["home","HOME"],["courts","COURTS"],["games","GAMES"],["feed","FEED"]].map(([key, label]) => (
            <button key={key} className="tab-btn" onClick={() => setActiveTab(key)}
              style={{ flex: 1, padding: "10px 0", fontSize: 12, letterSpacing: 1.5, color: activeTab === key ? "#ff6b00" : "#555", borderBottom: activeTab === key ? "2px solid #ff6b00" : "2px solid transparent" }}>
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* Content */}
      <div style={{ padding: "0 0 80px", overflowY: "auto", maxHeight: "calc(100vh - 130px)" }}>

        {/* HOME */}
        {activeTab === "home" && (
          <div className="fade-in">
            {/* Hero Banner */}
            <div style={{ margin: 16, borderRadius: 16, background: "linear-gradient(135deg, #ff6b00 0%, #ff3d00 50%, #c0392b 100%)", padding: 24, position: "relative", overflow: "hidden" }}>
              <div style={{ position: "absolute", right: -10, top: -10, fontSize: 90, opacity: 0.15 }}>🏀</div>
              <div style={{ fontSize: 32, letterSpacing: 1 }}>FIND YOUR</div>
              <div style={{ fontSize: 32, letterSpacing: 1 }}>NEXT RUN</div>
              <div style={{ fontFamily: "'DM Sans',sans-serif", fontSize: 13, opacity: 0.9, margin: "8px 0 16px" }}>Free courts. Real community. No membership.</div>
              <button onClick={() => setShowPostModal(true)}
                style={{ background: "#fff", color: "#ff3d00", border: "none", borderRadius: 8, padding: "10px 20px", fontFamily: "'Bebas Neue',sans-serif", fontSize: 16, letterSpacing: 1.5, cursor: "pointer" }}>
                + POST A GAME
              </button>
            </div>

            {/* Stats Row */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 10, margin: "0 16px 20px" }}>
              {[["6","FREE COURTS"],["4","GAMES TODAY"],["47","ACTIVE PLAYERS"]].map(([num, label]) => (
                <div key={label} style={{ background: "#111118", borderRadius: 12, padding: "14px 10px", textAlign: "center", border: "1px solid #1f1f2e" }}>
                  <div style={{ fontSize: 28, color: "#ff6b00" }}>{num}</div>
                  <div style={{ fontFamily: "'DM Sans',sans-serif", fontSize: 9, color: "#666", letterSpacing: 1, textTransform: "uppercase" }}>{label}</div>
                </div>
              ))}
            </div>

            {/* Upcoming Games */}
            <div style={{ padding: "0 16px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
                <span style={{ fontSize: 18, letterSpacing: 1 }}>TONIGHT'S RUNS</span>
                <button onClick={() => setActiveTab("games")} style={{ background: "none", border: "none", color: "#ff6b00", fontFamily: "'DM Sans',sans-serif", fontSize: 12, cursor: "pointer" }}>See all →</button>
              </div>
              {gamesList.slice(0,2).map((g, i) => (
                <div key={g.id} className="slide-up" style={{ animationDelay: `${i*0.1}s`, background: "#111118", borderRadius: 14, padding: 16, marginBottom: 12, border: "1px solid #1f1f2e" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 10 }}>
                    <div>
                      <div style={{ fontSize: 18, letterSpacing: 0.5 }}>{g.court}</div>
                      <div style={{ fontFamily: "'DM Sans',sans-serif", fontSize: 12, color: "#888", marginTop: 2 }}>{g.time} · Host: {g.host}</div>
                    </div>
                    <span style={{ background: levelColors[g.level] + "22", color: levelColors[g.level], border: `1px solid ${levelColors[g.level]}44`, borderRadius: 6, padding: "3px 8px", fontFamily: "'DM Sans',sans-serif", fontSize: 11, fontWeight: 600 }}>{g.level}</span>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <div style={{ fontFamily: "'DM Sans',sans-serif", fontSize: 12, color: "#888" }}>
                      <span style={{ color: g.spots <= 2 ? "#ef4444" : "#22c55e", fontWeight: 600 }}>{g.spots} spots left</span> of {g.total}
                    </div>
                    <button className="join-btn" onClick={() => joinGame(g.id)}
                      style={{ background: joinedGames.includes(g.id) ? "#1f1f2e" : "linear-gradient(135deg, #ff6b00, #ff3d00)", border: joinedGames.includes(g.id) ? "1px solid #ff6b00" : "none", color: joinedGames.includes(g.id) ? "#ff6b00" : "#fff", borderRadius: 8, padding: "7px 16px", fontFamily: "'Bebas Neue',sans-serif", fontSize: 14, letterSpacing: 1, cursor: "pointer", transition: "all 0.2s" }}>
                      {joinedGames.includes(g.id) ? "JOINED ✓" : "JOIN RUN"}
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Top Courts */}
            <div style={{ padding: "10px 16px 0" }}>
              <div style={{ fontSize: 18, letterSpacing: 1, marginBottom: 12 }}>TOP COURTS NEARBY</div>
              <div style={{ display: "flex", gap: 10, overflowX: "auto", paddingBottom: 8 }}>
                {courts.map(c => (
                  <div key={c.id} onClick={() => { setSelectedCourt(c); setActiveTab("courts"); }}
                    style={{ minWidth: 150, background: "#111118", borderRadius: 12, padding: 14, border: "1px solid #1f1f2e", cursor: "pointer", flexShrink: 0 }}>
                    <div style={{ fontSize: 24, marginBottom: 6 }}>🏀</div>
                    <div style={{ fontSize: 14, letterSpacing: 0.5, marginBottom: 4 }}>{c.name}</div>
                    <div style={{ fontFamily: "'DM Sans',sans-serif", fontSize: 11, color: "#888" }}>{c.neighborhood}</div>
                    <div style={{ display: "flex", alignItems: "center", gap: 4, marginTop: 6 }}>
                      <span style={{ color: "#f59e0b", fontSize: 12 }}>★</span>
                      <span style={{ fontFamily: "'DM Sans',sans-serif", fontSize: 12, color: "#ccc" }}>{c.rating}</span>
                      {c.lit && <span style={{ fontFamily: "'DM Sans',sans-serif", fontSize: 10, color: "#22c55e", marginLeft: 4 }}>💡 LIT</span>}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* COURTS */}
        {activeTab === "courts" && (
          <div className="fade-in" style={{ padding: 16 }}>
            <div style={{ fontSize: 22, letterSpacing: 1, marginBottom: 4 }}>FREE COURTS</div>
            <div style={{ fontFamily: "'DM Sans',sans-serif", fontSize: 12, color: "#888", marginBottom: 16 }}>Charlotte, NC · All free to play</div>

            {/* Map Placeholder */}
            <div style={{ background: "#111118", borderRadius: 14, height: 160, marginBottom: 16, border: "1px solid #1f1f2e", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", position: "relative", overflow: "hidden" }}>
              <div style={{ position: "absolute", inset: 0, backgroundImage: "radial-gradient(circle, #1f1f2e 1px, transparent 1px)", backgroundSize: "20px 20px", opacity: 0.5 }} />
              <div style={{ fontSize: 32, marginBottom: 8 }}>🗺️</div>
              <div style={{ fontFamily: "'DM Sans',sans-serif", fontSize: 13, color: "#888" }}>Interactive map — Charlotte, NC</div>
              <div style={{ display: "flex", gap: 6, marginTop: 10 }}>
                {courts.map(c => (
                  <div key={c.id} title={c.name}
                    style={{ width: 10, height: 10, borderRadius: "50%", background: "#ff6b00", border: "2px solid #fff", cursor: "pointer", opacity: selectedCourt?.id === c.id ? 1 : 0.6 }}
                    onClick={() => setSelectedCourt(c)} />
                ))}
              </div>
            </div>

            {courts.map((c, i) => (
              <div key={c.id} onClick={() => setSelectedCourt(selectedCourt?.id === c.id ? null : c)}
                className="court-card slide-up"
                style={{ animationDelay: `${i*0.07}s`, background: selectedCourt?.id === c.id ? "#1a0a2e" : "#111118", borderRadius: 14, padding: 16, marginBottom: 12, border: selectedCourt?.id === c.id ? "1px solid #ff6b00" : "1px solid #1f1f2e", cursor: "pointer", transition: "all 0.2s" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                  <div>
                    <div style={{ fontSize: 18, letterSpacing: 0.5 }}>{c.name}</div>
                    <div style={{ fontFamily: "'DM Sans',sans-serif", fontSize: 12, color: "#888", marginTop: 2 }}>{c.neighborhood}</div>
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
                    <span style={{ color: "#f59e0b" }}>★</span>
                    <span style={{ fontFamily: "'DM Sans',sans-serif", fontSize: 14, fontWeight: 600 }}>{c.rating}</span>
                  </div>
                </div>
                <div style={{ display: "flex", gap: 8, marginTop: 10, flexWrap: "wrap" }}>
                  {[`🏀 ${c.hoops} hoops`, `🏗 ${c.surface}`, c.lit ? "💡 Lights" : "🌙 No lights", "🆓 Free"].map(tag => (
                    <span key={tag} style={{ background: "#1f1f2e", borderRadius: 6, padding: "4px 8px", fontFamily: "'DM Sans',sans-serif", fontSize: 11, color: "#bbb" }}>{tag}</span>
                  ))}
                </div>
                {selectedCourt?.id === c.id && (
                  <div style={{ marginTop: 12, display: "flex", gap: 8 }}>
                    <button onClick={e => { e.stopPropagation(); setPostForm(f => ({...f, court: c.name})); setShowPostModal(true); }}
                      style={{ flex: 1, background: "linear-gradient(135deg,#ff6b00,#ff3d00)", border: "none", color: "#fff", borderRadius: 8, padding: "9px", fontFamily: "'Bebas Neue',sans-serif", fontSize: 14, letterSpacing: 1, cursor: "pointer" }}>
                      POST GAME HERE
                    </button>
                    <button style={{ flex: 1, background: "#1f1f2e", border: "none", color: "#ccc", borderRadius: 8, padding: "9px", fontFamily: "'Bebas Neue',sans-serif", fontSize: 14, letterSpacing: 1, cursor: "pointer" }}>
                      GET DIRECTIONS
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

        {/* GAMES */}
        {activeTab === "games" && (
          <div className="fade-in" style={{ padding: 16 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
              <div>
                <div style={{ fontSize: 22, letterSpacing: 1 }}>PICKUP GAMES</div>
                <div style={{ fontFamily: "'DM Sans',sans-serif", fontSize: 12, color: "#888" }}>{gamesList.length} games this week</div>
              </div>
              <button onClick={() => setShowPostModal(true)}
                style={{ background: "linear-gradient(135deg,#ff6b00,#ff3d00)", border: "none", color: "#fff", borderRadius: 8, padding: "8px 14px", fontFamily: "'Bebas Neue',sans-serif", fontSize: 14, letterSpacing: 1, cursor: "pointer" }}>
                + POST
              </button>
            </div>

            {gamesList.map((g, i) => (
              <div key={g.id} className="slide-up" style={{ animationDelay: `${i*0.08}s`, background: "#111118", borderRadius: 14, padding: 18, marginBottom: 14, border: "1px solid #1f1f2e" }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 10 }}>
                  <div>
                    <div style={{ fontSize: 19, letterSpacing: 0.5 }}>{g.court}</div>
                    <div style={{ fontFamily: "'DM Sans',sans-serif", fontSize: 12, color: "#888", marginTop: 2 }}>{g.time}</div>
                  </div>
                  <span style={{ background: levelColors[g.level] + "22", color: levelColors[g.level], border: `1px solid ${levelColors[g.level]}44`, borderRadius: 6, padding: "4px 10px", fontFamily: "'DM Sans',sans-serif", fontSize: 11, fontWeight: 600, height: "fit-content" }}>{g.level}</span>
                </div>

                {/* Player bubbles */}
                <div style={{ display: "flex", alignItems: "center", gap: 4, marginBottom: 12 }}>
                  {g.players.slice(0,6).map((p, pi) => (
                    <div key={pi} style={{ width: 28, height: 28, borderRadius: "50%", background: `hsl(${pi*40},60%,40%)`, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "'DM Sans',sans-serif", fontSize: 10, fontWeight: 600, border: "2px solid #0a0a0f" }}>
                      {p.split(" ").map(w=>w[0]).join("")}
                    </div>
                  ))}
                  {g.players.length > 6 && <span style={{ fontFamily: "'DM Sans',sans-serif", fontSize: 11, color: "#888" }}>+{g.players.length-6}</span>}
                  <span style={{ fontFamily: "'DM Sans',sans-serif", fontSize: 11, color: "#888", marginLeft: 4 }}>· Hosted by {g.host}</span>
                </div>

                {/* Progress bar */}
                <div style={{ background: "#1f1f2e", borderRadius: 4, height: 5, marginBottom: 12, overflow: "hidden" }}>
                  <div style={{ background: "linear-gradient(90deg,#ff6b00,#ff3d00)", height: "100%", borderRadius: 4, width: `${((g.total - g.spots) / g.total) * 100}%`, transition: "width 0.5s" }} />
                </div>

                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <span style={{ fontFamily: "'DM Sans',sans-serif", fontSize: 12, color: g.spots <= 2 ? "#ef4444" : "#888" }}>
                    {g.spots === 0 ? "🔴 FULL" : `${g.spots} of ${g.total} spots open`}
                  </span>
                  <button className="join-btn" onClick={() => joinGame(g.id)} disabled={g.spots === 0 && !joinedGames.includes(g.id)}
                    style={{ background: joinedGames.includes(g.id) ? "#1f1f2e" : g.spots === 0 ? "#1f1f2e" : "linear-gradient(135deg,#ff6b00,#ff3d00)", border: joinedGames.includes(g.id) ? "1px solid #ff6b00" : "none", color: joinedGames.includes(g.id) ? "#ff6b00" : g.spots === 0 ? "#555" : "#fff", borderRadius: 8, padding: "8px 18px", fontFamily: "'Bebas Neue',sans-serif", fontSize: 14, letterSpacing: 1, cursor: g.spots === 0 && !joinedGames.includes(g.id) ? "not-allowed" : "pointer", transition: "all 0.2s" }}>
                    {joinedGames.includes(g.id) ? "JOINED ✓" : g.spots === 0 ? "FULL" : "JOIN RUN"}
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* FEED */}
        {activeTab === "feed" && (
          <div className="fade-in" style={{ padding: 16 }}>
            <div style={{ fontSize: 22, letterSpacing: 1, marginBottom: 4 }}>COMMUNITY FEED</div>
            <div style={{ fontFamily: "'DM Sans',sans-serif", fontSize: 12, color: "#888", marginBottom: 16 }}>Charlotte hoopers talking 🏀</div>

            <div style={{ background: "#111118", borderRadius: 14, padding: 14, marginBottom: 16, border: "1px solid #1f1f2e" }}>
              <textarea value={feedInput} onChange={e => setFeedInput(e.target.value)} placeholder="Court conditions, looking for runs, shoutouts..."
                style={{ width: "100%", background: "transparent", border: "none", color: "#fff", fontFamily: "'DM Sans',sans-serif", fontSize: 13, resize: "none", outline: "none", minHeight: 60 }} />
              <div style={{ display: "flex", justifyContent: "flex-end", marginTop: 8 }}>
                <button onClick={postToFeed}
                  style={{ background: feedInput.trim() ? "linear-gradient(135deg,#ff6b00,#ff3d00)" : "#1f1f2e", border: "none", color: feedInput.trim() ? "#fff" : "#555", borderRadius: 8, padding: "8px 16px", fontFamily: "'Bebas Neue',sans-serif", fontSize: 13, letterSpacing: 1, cursor: feedInput.trim() ? "pointer" : "not-allowed", transition: "all 0.2s" }}>
                  POST
                </button>
              </div>
            </div>

            {feedPosts.map((p, i) => (
              <div key={p.id} className="slide-up" style={{ animationDelay: `${i*0.07}s`, background: "#111118", borderRadius: 14, padding: 16, marginBottom: 12, border: "1px solid #1f1f2e" }}>
                <div style={{ display: "flex", gap: 12, marginBottom: 10 }}>
                  <div style={{ width: 38, height: 38, borderRadius: "50%", background: "linear-gradient(135deg,#ff6b00,#c0392b)", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "'DM Sans',sans-serif", fontSize: 12, fontWeight: 700, flexShrink: 0 }}>{p.avatar}</div>
                  <div>
                    <div style={{ fontSize: 14, letterSpacing: 0.5 }}>{p.user}</div>
                    <div style={{ fontFamily: "'DM Sans',sans-serif", fontSize: 11, color: "#888" }}>{p.time}</div>
                  </div>
                </div>
                <div style={{ fontFamily: "'DM Sans',sans-serif", fontSize: 14, lineHeight: 1.5, color: "#ddd" }}>{p.text}</div>
                <div style={{ display: "flex", gap: 16, marginTop: 12 }}>
                  <button onClick={() => toggleLike(p.id)} style={{ background: "none", border: "none", color: likedPosts.includes(p.id) ? "#ff6b00" : "#555", fontFamily: "'DM Sans',sans-serif", fontSize: 12, cursor: "pointer", display: "flex", alignItems: "center", gap: 4 }}>
                    🏀 {likedPosts.includes(p.id) ? "Respect" : "Show Respect"}
                  </button>
                  <button style={{ background: "none", border: "none", color: "#555", fontFamily: "'DM Sans',sans-serif", fontSize: 12, cursor: "pointer" }}>💬 Reply</button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Post Game Modal */}
      {showPostModal && (
        <div className="fade-in" style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.85)", display: "flex", alignItems: "flex-end", zIndex: 100 }}
          onClick={e => e.target === e.currentTarget && setShowPostModal(false)}>
          <div style={{ background: "#111118", borderRadius: "20px 20px 0 0", padding: 24, width: "100%", maxWidth: 430, margin: "0 auto", border: "1px solid #1f1f2e", animation: "slideUp 0.3s ease" }}>
            <div style={{ fontSize: 22, letterSpacing: 1, marginBottom: 4 }}>POST A GAME</div>
            <div style={{ fontFamily: "'DM Sans',sans-serif", fontSize: 12, color: "#888", marginBottom: 20 }}>Set up your run and get players</div>

            {[["Court / Location", "text", "court", "e.g. Revolution Park"],
              ["Date & Time", "text", "time", "e.g. Today 6:00 PM"]].map(([label, type, field, ph]) => (
              <div key={field} style={{ marginBottom: 14 }}>
                <div style={{ fontFamily: "'DM Sans',sans-serif", fontSize: 11, color: "#888", marginBottom: 6, textTransform: "uppercase", letterSpacing: 1 }}>{label}</div>
                <input type={type} placeholder={ph} value={postForm[field]}
                  onChange={e => setPostForm(f => ({...f, [field]: e.target.value}))}
                  style={{ width: "100%", background: "#1a1a2e", border: "1px solid #2f2f3e", borderRadius: 8, padding: "10px 12px", color: "#fff", fontSize: 14, outline: "none" }} />
              </div>
            ))}

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 20 }}>
              <div>
                <div style={{ fontFamily: "'DM Sans',sans-serif", fontSize: 11, color: "#888", marginBottom: 6, textTransform: "uppercase", letterSpacing: 1 }}>Level</div>
                <select value={postForm.level} onChange={e => setPostForm(f => ({...f, level: e.target.value}))}
                  style={{ width: "100%", background: "#1a1a2e", border: "1px solid #2f2f3e", borderRadius: 8, padding: "10px 12px", color: "#fff", fontSize: 14, outline: "none" }}>
                  <option>Casual</option><option>Intermediate</option><option>Competitive</option>
                </select>
              </div>
              <div>
                <div style={{ fontFamily: "'DM Sans',sans-serif", fontSize: 11, color: "#888", marginBottom: 6, textTransform: "uppercase", letterSpacing: 1 }}>Spots</div>
                <input type="number" min="2" max="20" value={postForm.spots} onChange={e => setPostForm(f => ({...f, spots: e.target.value}))}
                  style={{ width: "100%", background: "#1a1a2e", border: "1px solid #2f2f3e", borderRadius: 8, padding: "10px 12px", color: "#fff", fontSize: 14, outline: "none" }} />
              </div>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
              <button onClick={() => setShowPostModal(false)}
                style={{ background: "#1f1f2e", border: "none", color: "#888", borderRadius: 10, padding: 12, fontFamily: "'Bebas Neue',sans-serif", fontSize: 16, letterSpacing: 1, cursor: "pointer" }}>
                CANCEL
              </button>
              <button onClick={postGame}
                style={{ background: "linear-gradient(135deg,#ff6b00,#ff3d00)", border: "none", color: "#fff", borderRadius: 10, padding: 12, fontFamily: "'Bebas Neue',sans-serif", fontSize: 16, letterSpacing: 1, cursor: "pointer" }}>
                POST GAME
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Bottom Nav hint */}
      <div style={{ position: "fixed", bottom: 0, left: "50%", transform: "translateX(-50%)", width: "100%", maxWidth: 430, background: "linear-gradient(0deg, #0a0a0f 60%, transparent)", height: 60, pointerEvents: "none" }} />
    </div>
  );
}