const { Team, NewsArticle, MusicTrack } = require("../models");

async function seedInitialData() {
  const resetRequested = process.env.SEED_RESET === "true";
  if (resetRequested) {
    console.warn("[seed] SEED_RESET=true → dropping existing teams/music/news collections");
    await Promise.all([
      Team.deleteMany({}),
      NewsArticle.deleteMany({}),
      MusicTrack.deleteMany({})
    ]);
  } else {
    const teamsCount = await Team.countDocuments();
    if (teamsCount > 0) {
      return;
    }
  }

  const teamsToInsert = [
    {
      name: "Metro City Meteors",
      logoUrl:
        "https://images.unsplash.com/photo-1489515217757-5fd1be406fef?auto=format&fit=crop&w=200&q=80",
      theme: {
        primary: "#FF6B6B",
        secondary: "#FFE66D",
        background: "#0B132B",
        surface: "#1C2541",
        text: "#FFFFFF",
        accent: "#5BC0BE",
        bannerImage:
          "https://images.unsplash.com/photo-1517649763962-0c623066013b?auto=format&fit=crop&w=1200&q=80"
      }
    },
    {
      name: "Harbor Wave FC",
      logoUrl:
        "https://images.unsplash.com/photo-1509021436665-8f07dbf5bf1d?auto=format&fit=crop&w=200&q=80",
      theme: {
        primary: "#007FFF",
        secondary: "#00C6AE",
        background: "#041C32",
        surface: "#04293A",
        text: "#E3F6FF",
        accent: "#ECB365",
        bannerImage:
          "https://images.unsplash.com/photo-1521412644187-c49fa049e84d?auto=format&fit=crop&w=1200&q=80"
      }
    },
    {
      name: "Desert Thunder",
      logoUrl:
        "https://images.unsplash.com/photo-1521412644187-c49fa049e84d?auto=format&fit=crop&w=200&q=80",
      theme: {
        primary: "#F9A826",
        secondary: "#FCECDD",
        background: "#1F1300",
        surface: "#2F2504",
        text: "#FAF3DD",
        accent: "#FF5F40",
        bannerImage:
          "https://images.unsplash.com/photo-1444723121867-7a241cacace9?auto=format&fit=crop&w=1200&q=80"
      }
    },
    {
      name: "Club Africain",
      logoUrl:
        "https://upload.wikimedia.org/wikipedia/en/thumb/3/35/Club_Africain_logo.svg/512px-Club_Africain_logo.svg.png",
      theme: {
        primary: "#0C0065",
        secondary: "#E5002D",
        background: "#12002C",
        surface: "#1A1038",
        text: "#FFFFFF",
        accent: "#F4C430",
        bannerImage:
          "https://images.unsplash.com/photo-1508264165352-258a6ab4b1b5?auto=format&fit=crop&w=1200&q=80"
      }
    }
  ];

  const teams = await Team.insertMany(teamsToInsert);

  const newsPayload = [];
  const musicPayload = [];

  const clubAfricainPlaylist = [
    { title: "club", file: "club.mp3" },
    { title: "Curva Nord _ L", file: "club.mp3" },
    { title: "Curva Nord Ja", file: "club.mp3" },
    { title: "Enti Bella - أنتي", file: "club.mp3" },
    { title: "North vandals", file: "club.mp3" },
    { title: "Phenomeno", file: "club.mp3" },
    { title: "غرامنا إنتي صوته", file: "club" }
  ];

  teams.forEach((team) => {
    newsPayload.push(
      {
        team: team._id,
        title: `${team.name} announce new head coach`,
        description:
          "The club introduces a bold tactician set to reshape the upcoming season.",
        coverImage:
          "https://images.unsplash.com/photo-1517649763962-0c623066013b?auto=format&fit=crop&w=1200&q=80",
        linkUrl: "https://example.com/news/head-coach",
        publishedAt: new Date()
      },
      {
        team: team._id,
        title: `${team.name} sign star striker`,
        description: "A headline transfer shakes up the starting lineup.",
        coverImage:
          "https://images.unsplash.com/photo-1509021436665-8f07dbf5bf1d?auto=format&fit=crop&w=1200&q=80",
        linkUrl: "https://example.com/news/transfer",
        publishedAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 2)
      }
    );

    if (team.name === "Club Africain") {
      clubAfricainPlaylist.forEach((track) => {
        musicPayload.push({
          team: team._id,
          title: track.title,
          artist: "Club Africain Ultras",
          description: "Curva Nord chants & club anthems.",
          coverImage: team.logoUrl,
          mediaUrl: `/uploads/club-africain/${track.file}`,
          publishedAt: new Date()
        });
      });
    } else {
      musicPayload.push(
        {
          team: team._id,
          title: `${team.name} anthem remix`,
          artist: "Unity Beats",
          description: "A fresh spin on the classic anthem featuring local artists.",
          coverImage:
            "https://images.unsplash.com/photo-1525286116112-b59af11adad1?auto=format&fit=crop&w=800&q=80",
          mediaUrl:
            "https://soundcloud.com/discover/sets/trending-music?utm_source=clipboard",
          publishedAt: new Date()
        },
        {
          team: team._id,
          title: `${team.name} locker room hype`,
          artist: "Meteors Collective",
          description: "Pump-up track ready for game day energy.",
          coverImage:
            "https://images.unsplash.com/photo-1528722828814-77b0f6f5b11a?auto=format&fit=crop&w=800&q=80",
          mediaUrl:
            "https://open.spotify.com/playlist/37i9dQZF1DX76Wlfdnj7AP?si=fan-mode",
          publishedAt: new Date(Date.now() - 1000 * 60 * 60 * 6)
        }
      );
    }
  });

  await Promise.all([NewsArticle.insertMany(newsPayload), MusicTrack.insertMany(musicPayload)]);

  console.log("Seeded initial team and content data.");
}

module.exports = { seedInitialData };

