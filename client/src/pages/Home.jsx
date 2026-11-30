import { Link } from "react-router-dom";
import {
  MapPin,
  AlertTriangle,
  CheckCircle2,
  PlayCircle,
  ShieldCheck,
  Clock,
} from "lucide-react";
import "./Home.css";

// 👇 बाद में YouTube वीडियो अपलोड करने के बाद उसकी Video ID यहाँ डाल दें (जैसे: "dQw4w9WgXcQ")
const DEMO_VIDEO_ID = "";

const STATIONS = [
  {
    id: "#01",
    name: "Main Campus Gate Security",
    details: "Security Officer In-Charge · 24/7 Open",
    count: "14 items currently safeguarded",
  },
  {
    id: "#02",
    name: "Central Library Helpdesk",
    details: "Floor 1 Entrance · 08:00 AM - 11:00 PM",
    count: "8 items currently safeguarded",
  },
  {
    id: "#03",
    name: "Dean Student Welfare (DSW)",
    details: "Student Affairs Building Room 104",
    count: "High-value vault (Laptops & Cash)",
  },
];

const ACTIVITY_FEED = [
  {
    type: "found",
    title: "Found: Black Leather Wallet",
    sub: "Dropped at Main Campus Gate Security · Verified Handover",
    btnText: "Search & Claim",
    link: "/search?q=wallet",
  },
  {
    type: "lost",
    title: "Lost: Wireless Earphones",
    sub: "Last seen near Central Library · Active Email Alert",
    btnText: "I Found This",
    link: "/found",
  },
  {
    type: "claim",
    title: "Match Alert Active: Smartphone",
    sub: "AI auto-tag & proximity radar scanning nearby uploads",
    btnText: "Check Matches",
    link: "/search",
  },
];

export default function Home() {
  const scrollToVideo = () => {
    document.getElementById("demo-video-section")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="home-dash">
      {/* 1. Blue Hero Banner */}
      <section className="dash-hero">
        <div className="dash-hero-left">
          <div className="hero-portal-pill">● Official University Geolocation Portal</div>
          <h1>
            Found<span>It</span> — Lost on Campus? Pin, Match &amp; Recover.
          </h1>
          <p>
            Instant GPS-tagged reporting, AI auto-tagging, real-time alerts, and Gmail match
            notifications. <b>Together We Recover Fast!</b>
          </p>
          <div className="hero-btn-row">
            <Link to="/search" className="hbtn hbtn-red">
              <AlertTriangle size={16} /> REPORT LOST ITEM
            </Link>
            <Link to="/found" className="hbtn hbtn-green">
              <CheckCircle2 size={16} /> REPORT FOUND ITEM
            </Link>
            <button onClick={scrollToVideo} className="hbtn hbtn-outline">
              <PlayCircle size={16} /> Watch App Guide
            </button>
          </div>
        </div>

        <div className="hero-right-badge">
          <span className="recovery-pill">● 98% Recovery</span>
          <MapPin size={34} color="#60a5fa" />
          <div className="geohub-label">CAMPUS GEOHUB</div>
        </div>
      </section>

      {/* 2. How to Use Demo Video Section */}
      <section className="dash-card" id="demo-video-section">
        <div className="map-card-header">
          <div className="map-title-group">
            <div className="map-icon-box">
              <PlayCircle size={20} />
            </div>
            <div>
              <h2>
                How to Use FoundIT <span className="radar-tag">Demo Video</span>
              </h2>
              <p>Step-by-step guide: Report lost/found items, AI search &amp; Gmail alerts</p>
            </div>
          </div>
        </div>

        <div className="video-wrapper">
          {DEMO_VIDEO_ID ? (
            <iframe
              src={`https://www.youtube.com/embed/${DEMO_VIDEO_ID}`}
              title="How to use FoundIT"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          ) : (
            <div className="video-placeholder">
              <PlayCircle size={52} color="#60a5fa" />
              <h3>Demo Video Coming Soon</h3>
              <p>How to report lost/found items &amp; get instant Gmail alerts</p>
            </div>
          )}
        </div>
      </section>

      {/* 3. Quick Action Banners */}
      <section className="quick-banners">
        <Link to="/search" className="qbanner red">
          <div className="qbanner-icon">
            <AlertTriangle size={20} />
          </div>
          <div>
            <h3>Lost something?</h3>
            <p>Search AI-tagged items or set an instant Gmail alert →</p>
          </div>
        </Link>

        <Link to="/found" className="qbanner green">
          <div className="qbanner-icon">
            <CheckCircle2 size={20} />
          </div>
          <div>
            <h3>Found something?</h3>
            <p>Upload a photo and pin location in 30 seconds →</p>
          </div>
        </Link>
      </section>

      {/* 4. Bottom 2-Column Grid */}
      <section className="bottom-grid">
        <div className="dash-card">
          <div className="section-head">
            <div>
              <h3>Live Campus Activity Feed</h3>
              <p>Real-time incident reports, matched claims &amp; alerts</p>
            </div>
            <span className="sync-pill">● Active Sync: Live</span>
          </div>

          <div className="feed-list">
            {ACTIVITY_FEED.map((item, idx) => (
              <div className={`feed-item ${item.type}`} key={idx}>
                <div className="feed-left">
                  <div className="feed-icon">
                    {item.type === "found" ? (
                      <ShieldCheck size={18} />
                    ) : item.type === "lost" ? (
                      <AlertTriangle size={18} />
                    ) : (
                      <Clock size={18} />
                    )}
                  </div>
                  <div>
                    <div className="feed-title">{item.title}</div>
                    <div className="feed-sub">{item.sub}</div>
                  </div>
                </div>
                <Link to={item.link} className="feed-action">
                  {item.btnText}
                </Link>
              </div>
            ))}
          </div>
        </div>

        <div className="dash-card">
          <div className="section-head">
            <div>
              <h3>Verified Drop-off Stations</h3>
              <p>24/7 Monitored campus handover desks</p>
            </div>
          </div>

          <div className="station-list">
            {STATIONS.map((st) => (
              <div className="station-row" key={st.id}>
                <div className="station-num">{st.id}</div>
                <div className="station-info">
                  <h4>{st.name}</h4>
                  <p>{st.details}</p>
                  <div className="station-count">● {st.count}</div>
                </div>
              </div>
            ))}
          </div>

          <div className="tip-box">
            <b>Tip for Claimants:</b> Always bring your University ID Card and unlock passcodes
            when visiting security drop-off stations.
          </div>
        </div>
      </section>
    </div>
  );
}