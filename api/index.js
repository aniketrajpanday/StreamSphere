const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

const content = [
  {
    id: 1,
    title: "The Last Kingdom",
    category: "Action",
    year: 2024,
    rating: 8.5,
    duration: "2h 10m",
    video: "https://www.w3schools.com/html/mov_bbb.mp4",
  },
  {
    id: 2,
    title: "Ocean Mystery",
    category: "Adventure",
    year: 2023,
    rating: 8.1,
    duration: "1h 45m",
    video: "https://www.w3schools.com/html/movie.mp4",
  },
  {
    id: 3,
    title: "Dark Future",
    category: "Sci-Fi",
    year: 2025,
    rating: 9.0,
    duration: "2h 05m",
    video: "https://www.w3schools.com/html/mov_bbb.mp4",
  },
  {
    id: 4,
    title: "The Comedy Club",
    category: "Comedy",
    year: 2024,
    rating: 7.9,
    duration: "1h 30m",
    video: "https://www.w3schools.com/html/movie.mp4",
  },
  {
    id: 5,
    title: "Wild Planet",
    category: "Documentary",
    year: 2025,
    rating: 8.8,
    duration: "55m",
    video: "https://www.w3schools.com/html/mov_bbb.mp4",
  },
  {
    id: 6,
    title: "City of Dreams",
    category: "Drama",
    year: 2023,
    rating: 8.3,
    duration: "1h 55m",
    video: "https://www.w3schools.com/html/movie.mp4",
  },
];

let playlists = [];
let watchHistory = [];
let subscription = { plan: "Premium", status: "Active" };
let playbackSessions = [];

app.get("/", (req, res) => {
  res.send("StreamSphere API Running Successfully!");
});

app.get("/api/content", (req, res) => {
  const { search, category } = req.query;
  let result = [...content];

  if (search) {
    result = result.filter((item) =>
      item.title.toLowerCase().includes(search.toLowerCase()),
    );
  }

  if (category && category !== "All") {
    result = result.filter((item) => item.category === category);
  }

  res.json(result);
});

app.get("/api/content/:id", (req, res) => {
  const item = content.find((x) => x.id === Number(req.params.id));
  if (!item) return res.status(404).json({ message: "Content not found" });
  res.json(item);
});

app.get("/api/subscription", (req, res) => {
  res.json(subscription);
});

app.post("/api/subscription", (req, res) => {
  const { plan } = req.body;
  if (!["Basic", "Standard", "Premium"].includes(plan)) {
    return res.status(400).json({ message: "Invalid subscription plan" });
  }
  subscription = { plan, status: "Active" };
  res.json(subscription);
});

app.post("/api/playback/:id", (req, res) => {
  const item = content.find((x) => x.id === Number(req.params.id));
  if (!item) return res.status(404).json({ message: "Content not found" });

  if (subscription.status !== "Active") {
    return res.status(403).json({ message: "Active subscription required" });
  }

  const session = {
    id: Date.now(),
    contentId: item.id,
    title: item.title,
    token: require("crypto").randomUUID(),
    expiresAt: Date.now() + 5 * 60 * 1000,
  };

  playbackSessions.push(session);
  res.json({ ...session, video: item.video });
});

app.post("/api/progress", (req, res) => {
  const { contentId, progress } = req.body;
  const item = content.find((x) => x.id === Number(contentId));

  if (!item || !Number.isFinite(progress) || progress < 0) {
    return res.status(400).json({ message: "Invalid watch progress" });
  }

  const record = {
    contentId: item.id,
    title: item.title,
    progress,
    updatedAt: new Date().toISOString(),
  };

  watchHistory = watchHistory.filter((x) => x.contentId !== item.id);
  watchHistory.push(record);
  res.json(record);
});

app.get("/api/history", (req, res) => res.json(watchHistory));

app.get("/api/playlists", (req, res) => res.json(playlists));

app.post("/api/playlists", (req, res) => {
  const { name, contentId } = req.body;
  const item = content.find((x) => x.id === Number(contentId));

  if (!name?.trim() || !item) {
    return res
      .status(400)
      .json({ message: "Valid playlist name and content required" });
  }

  let playlist = playlists.find((x) => x.name === name.trim());
  if (!playlist) {
    playlist = { id: Date.now(), name: name.trim(), items: [] };
    playlists.push(playlist);
  }

  if (!playlist.items.includes(item.id)) playlist.items.push(item.id);
  res.status(201).json(playlist);
});

app.get("/api/admin/content", (req, res) => res.json(content));

app.post("/api/admin/content", (req, res) => {
  const { title, category, year, rating, video } = req.body;

  if (!title?.trim() || !category?.trim() || !video?.trim()) {
    return res
      .status(400)
      .json({ message: "Title, category and video URL required" });
  }

  const item = {
    id: Math.max(0, ...content.map((x) => x.id)) + 1,
    title: title.trim(),
    category: category.trim(),
    year: Number(year) || new Date().getFullYear(),
    rating: Number(rating) || 0,
    duration: "Unknown",
    video: video.trim(),
  };

  content.push(item);
  res.status(201).json(item);
});

app.get("/api/health", (req, res) => {
  res.json({ status: "healthy", service: "StreamSphere API" });
});

app.listen(5000, () => {
  console.log("StreamSphere API running on port 5000");
});
