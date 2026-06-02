"use client";
import { useState, useEffect } from "react";

// Sample artist data
const artists = [
  {
    name: "Justin Bieber",
    listeners: 138020000,
    image:
      "https://pyxis.nymag.com/v1/imgs/363/20a/dcd487d85e5596c79f5d67e1ce756ed226-justinbieber.rhorizontal.w700.jpg",
  },
  {
    name: "Bruno Mars",
    listeners: 136980000,
    image:
      "https://www.billboard.com/wp-content/uploads/2025/01/Bruno-Mars-cr-2025-billboard-1548.jpg?w=942&h=628&crop=1",
  },
  {
    name: "The Weeknd",
    listeners: 115780000,
    image:
      "https://thefader-res.cloudinary.com/private_images/w_760,c_limit,f_auto,q_auto:best/unnamed_12_yqagvp/photo-duncan-loudon.jpg",
  },
  {
    name: "Rihanna",
    listeners: 111070000,
    image:
      "https://hips.hearstapps.com/hmg-prod/images/rihanna-attends-the-savage-x-fenty-celebration-of-lavish-news-photo-1758829666.pjpeg?crop=0.516xw:0.344xh;0.283xw,0.0645xh&resize=640:*",
  },
  {
    name: "Bad Bunny",
    listeners: 102470000,
    image:
      "https://www.billboard.com/wp-content/uploads/2023/10/bad-bunny-press-2023-billboard-1548.jpg?w=1024",
  },
  {
    name: "Taylor Swift",
    listeners: 101430000,
    image:
      "https://preview.redd.it/new-pic-of-taylor-for-spotify-v0-2bf4vwf5m3z71.png?width=1080&crop=smart&auto=webp&s=523316a5c3571c5ee7756afb8d0b2b2647566ef4",
  },
  {
    name: "Lady Gaga",
    listeners: 96930000,
    image:
      "https://hips.hearstapps.com/hmg-prod/images/lady-gaga-attends-the-64th-annual-grammy-awards-at-mgm-news-photo-1727455427.jpg?crop=1.00xw:0.667xh;0,0.0477xh&resize=640:*",
  },
  {
    name: "Coldplay",
    listeners: 91290000,
    image:
      "https://tributetoentertainment.wordpress.com/wp-content/uploads/2012/06/coldplay.jpg",
  },
  {
    name: "Drake",
    listeners: 88930000,
    image: "https://i.scdn.co/image/ab6761610000e5eb4293385d324db8558179afd9",
  },
  {
    name: "David Guetta",
    listeners: 88090000,
    image:
      "https://www.billboard.com/wp-content/uploads/media/David-Guetta-press-by-Guerin-Blask-2019-billboard-1548.jpg",
  },
  {
    name: "Billie Eilish",
    listeners: 84230000,
    image: "https://pbs.twimg.com/media/GJ8xY3QWkAABDxa.jpg",
  },
  {
    name: "Ed Sheeran",
    listeners: 83590000,
    image:
      "https://static.independent.co.uk/s3fs-public/thumbnails/image/2014/12/05/18/Ed-Sheeran.jpg?width=1200&height=1200&fit=crop",
  },
  {
    name: "Ariana Grande",
    listeners: 83550000,
    image:
      "https://api.screendollars.com/wp-content/uploads/2024/04/0-ARIANA-GRANDE-PROFILE-02-1.jpg",
  },
  {
    name: "Shakira",
    listeners: 81020000,
    image:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b8/2023-11-16_Gala_de_los_Latin_Grammy%2C_03_%28cropped%2902.jpg/960px-2023-11-16_Gala_de_los_Latin_Grammy%2C_03_%28cropped%2902.jpg",
  },
  {
    name: "Michael Jackson",
    listeners: 78340000,
    image:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b9/Michael_Jackson_1983_%283x4_cropped%29_%28contrast%29.jpg/960px-Michael_Jackson_1983_%283x4_cropped%29_%28contrast%29.jpg",
  },
  {
    name: "Katy Perry",
    listeners: 77330000,
    image: "https://i.scdn.co/image/ab6761610000e5eb4be5330bd48527f9dd620663",
  },
  {
    name: "Kanye West",
    listeners: 77060000,
    image:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5c/Kanye_West_at_the_2009_Tribeca_Film_Festival_%28crop_2%29.jpg/250px-Kanye_West_at_the_2009_Tribeca_Film_Festival_%28crop_2%29.jpg",
  },

  {
    name: "Calvin Harris",
    listeners: 75520000,
    image:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/f/ff/Calvin_Harris_-_Press_Image_1.tif/lossy-page1-960px-Calvin_Harris_-_Press_Image_1.tif.jpg",
  },
  {
    name: "Eminem",
    listeners: 75090000,
    image: "https://i8.amplience.net/i/naras/eminem.jpg.jpg",
  },
  {
    name: "Pitbull",
    listeners: 74180000,
    image: "https://i.scdn.co/image/ab6761610000e5eb8d8ac7290d0fe2d12fb6e4d9",
  },
  {
    name: "J Balvin",
    listeners: 73650000,
    image: "https://i.scdn.co/image/ab6761610000e5eb0405b03342c2e56751b9923d",
  },
  {
    name: "Kendrick Lamar",
    listeners: 71240000,
    image:
      "https://pyxis.nymag.com/v1/imgs/295/196/5f609a1bcf3bff4bde163d2287d72a5eaa-kendrick-ranking.1x.rsquare.w1400.jpg",
  },
  {
    name: "Zara Larsson",
    listeners: 69980000,
    image:
      "https://upload.wikimedia.org/wikipedia/commons/9/99/Zara_Larsson_Midnight_Sun_European_Tour_%28cropped%29_%28cropped%29.jpg",
  },
  {
    name: "SZA",
    listeners: 68920000,
    image: "https://i.scdn.co/image/ab67616d00001e02e44bcbfd5aa9f2300d2ee63e",
  },
  {
    name: "Sia",
    listeners: 68780000,
    image: "https://i.scdn.co/image/ab67616d0000b273b9bea8700ca3c305eb9569a3",
  },
  {
    name: "Harry Styles",
    listeners: 67530000,
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTzo2SLNVf9fp2J_1sGEG6OkJ-DiynI2ouFog&s",
  },
  {
    name: "Sabrina Carpenter",
    listeners: 66490000,
    image: "https://i.scdn.co/image/ab6761610000e5eb78e45cfa4697ce3c437cb455",
  },
  {
    name: "Lana Del Rey",
    listeners: 65790000,
    image:
      "https://i.pinimg.com/564x/27/e9/95/27e995ad2a080ea68dbbf8b9e8df97e8.jpg",
  },
  {
    name: "Dominic Fike",
    listeners: 65160000,
    image:
      "https://i.pinimg.com/736x/0e/b3/df/0eb3dff72af9b31caad7043687b8b847.jpg",
  },
  {
    name: "Dua Lipa",
    listeners: 64740000,
    image: "https://pbs.twimg.com/media/GK6tvifXoAANoLJ.jpg",
  },
  {
    name: "Travis Scott",
    listeners: 64710000,
    image: "https://i.scdn.co/image/ab6761610000e5eb19c2790744c792d05570bb71",
  },
  {
    name: "Daddy Yankee",
    listeners: 64540000,
    image: "https://i.scdn.co/image/ab6761610000e5eb9a6918fd0b2fd675d63c675d",
  },
  {
    name: "Sean Paul",
    listeners: 64180000,
    image: "https://i.scdn.co/image/ab6761610000e5eb60c3e9abe7327c0097738f22",
  },
  {
    name: "Tame Impala",
    listeners: 64050000,
    image: "https://i.scdn.co/image/ab6775700000ee855727af33566afe27c08c6284",
  },
  {
    name: "Chris Brown",
    listeners: 63100000,
    image: "https://i.scdn.co/image/ab67616d0000b2734b28d4d23dc56dc3ceda4b5d",
  },
  {
    name: "Post Malone",
    listeners: 61760000,
    image:
      "https://cherrybeachsound.com/wp-content/uploads/2023/11/Post-Malone.webp",
  },
  {
    name: "Miley Cyrus",
    listeners: 60420000,
    image: "https://i.scdn.co/image/ab67616100005174b14a2f1cede69cef4fb03b60",
  },
  {
    name: "Black Eyed Peas",
    listeners: 60060000,
    image: "https://i.scdn.co/image/ab6775700000ee85a94a9cd3681f98bfe41df5fc",
  },
  {
    name: "Adele",
    listeners: 57750000,
    image: "https://i.scdn.co/image/ab6761610000e5eb68f6e5892075d7f22615bd17",
  },
  {
    name: "Olivia Rodrigo",
    listeners: 57480000,
    image: "https://i.scdn.co/image/ab6761610000e5ebe654806251e2661def1f4e65",
  },
  {
    name: "JENNIE",
    listeners: 56810000,
    image: "https://www.hellokpop.com/wp-content/uploads/2021/01/jennie.jpg",
  },
  {
    name: "DJ Snake",
    listeners: 56800000,
    image: "https://i.scdn.co/image/ab67616100005174175df1a8848d8ff67c6d5600",
  },
  {
    name: "Doja Cat",
    listeners: 56730000,
    image: "https://i.scdn.co/image/ab6761610000e5eb8a0644455ebfa7d3976f5101",
  },
  {
    name: "Beyoncé",
    listeners: 56440000,
    image: "https://i.scdn.co/image/ab6761610000e5eb7eaa373538359164b843f7c0",
  },
  {
    name: "Arijit Singh",
    listeners: 55880000,
    image: "https://i.scdn.co/image/ab6761610000e5eb5ba2d75eb08a2d672f9b69b7",
  },
  {
    name: "Linkin Park",
    listeners: 55590000,
    image: "https://i.scdn.co/image/ab67616d0000b273f208c8aa667a6d4f6feb8bbc",
  },
  {
    name: "Imagine Dragons",
    listeners: 55040000,
    image: "https://i.scdn.co/image/ab6761610000e5ebab47d8dae2b24f5afe7f9d38",
  },
  {
    name: "KAROL G",
    listeners: 54770000,
    image: "https://i.scdn.co/image/ab6761610000e5eb66041ce9eb4497057cbc3496",
  },
  {
    name: "Halsey",
    listeners: 52540000,
    image: "https://i.scdn.co/image/ab6761610000e5eb15136101a0f63f0b2800b9dc",
  },
];

// Casino Rolling Counter Component
function RollingCounter({ targetValue, duration = 1200 }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let startTimestamp = null;
    const step = (timestamp) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      const easeOutQuad = progress * (2 - progress);

      setCount(Math.floor(easeOutQuad * targetValue));

      if (progress < 1) {
        window.requestAnimationFrame(step);
      }
    };
    window.requestAnimationFrame(step);
  }, [targetValue]);

  return <span>{count.toLocaleString()}</span>;
}

function getRandomArtist(exclude) {
  let filtered = artists.filter((a) => a.name !== exclude?.name);
  return filtered[Math.floor(Math.random() * filtered.length)];
}

export default function Home() {
  const [artistA, setArtistA] = useState(null);
  const [artistB, setArtistB] = useState(null);
  const [score, setScore] = useState(0);
  const [gameOver, setGameOver] = useState(false);
  const [hasGuessed, setHasGuessed] = useState(false);
  const [revealLeftCount, setRevealLeftCount] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  // Initialize and handle transitions
  useEffect(() => {
    const a = getRandomArtist();
    const b = getRandomArtist(a);
    setArtistA(a);
    setArtistB(b);

    // Reveal left side number via animation right after loading
    setRevealLeftCount(true);

    const handleResize = () => {
      setIsMobile(window.innerWidth <= 768);
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const handleGuess = (guess) => {
    if (gameOver || hasGuessed) return;

    setHasGuessed(true); // Triggers right side rollout reveal
    const isHigher = artistB.listeners >= artistA.listeners;

    setTimeout(() => {
      if (
        (guess === "higher" && isHigher) ||
        (guess === "lower" && !isHigher)
      ) {
        setScore((prev) => prev + 1);

        // Setup next card sequence
        setArtistA(artistB);
        setArtistB(getRandomArtist(artistB));

        // Keep left side visible on item shift, reset right side back to hidden
        setHasGuessed(false);
      } else {
        setGameOver(true);
      }
    }, 1800);
  };

  const resetGame = () => {
    const a = getRandomArtist();
    const b = getRandomArtist(a);
    setArtistA(a);
    setArtistB(b);
    setScore(0);
    setGameOver(false);
    setHasGuessed(false);
    setRevealLeftCount(true);
  };

  if (!artistA || !artistB) return <div style={styles.loading}>Loading...</div>;

  return (
    <>
      <link
        href="https://fonts.googleapis.com/css2?family=Montserrat:wght@400;700;900&display=swap"
        rel="stylesheet"
      />

      <div
        style={{
          ...styles.container,
          flexDirection: isMobile ? "column" : "row",
        }}
      >
        {/* HUD Score Header */}
        <div style={{ ...styles.hudHeader, top: isMobile ? "10px" : "20px" }}>
          <span
            style={{ ...styles.title, fontSize: isMobile ? "20px" : "28px" }}
          >
            🎵 Higher or Lower
          </span>
          <div
            style={{ ...styles.scoreTab, fontSize: isMobile ? "15px" : "18px" }}
          >
            🔥 Score: {score}
          </div>
        </div>

        {/* LEFT / TOP HALF (Artist A) */}
        <div
          style={{
            ...styles.halfScreen,
            backgroundImage: `linear-gradient(rgba(0,0,0,0.65), rgba(0,0,0,0.65)), url(${artistA.image})`,
          }}
        >
          <div style={styles.contentWrapper}>
            <h2
              style={{
                ...styles.artistName,
                fontSize: isMobile ? "28px" : "46px",
              }}
            >
              "{artistA.name}"
            </h2>
            <p style={styles.hasText}>has</p>

            {revealLeftCount ? (
              <p
                style={{
                  ...styles.listenerCount,
                  fontSize: isMobile ? "38px" : "64px",
                }}
              >
                <RollingCounter
                  targetValue={artistA.listeners}
                  duration={1200}
                />
              </p>
            ) : (
              <p
                style={{
                  ...styles.listenerCountHidden,
                  fontSize: isMobile ? "38px" : "64px",
                }}
              >
                ???
              </p>
            )}

            <p style={styles.subText}>monthly listeners</p>
          </div>
        </div>

        {/* OR Badge (Changed from VS) */}
        <div
          style={{
            ...styles.orCircle,
            width: isMobile ? "50px" : "75px",
            height: isMobile ? "50px" : "75px",
            fontSize: isMobile ? "14px" : "20px",
          }}
        >
          OR
        </div>

        {/* RIGHT / BOTTOM HALF (Artist B) */}
        <div
          style={{
            ...styles.halfScreen,
            backgroundImage: `linear-gradient(rgba(0,0,0,0.65), rgba(0,0,0,0.65)), url(${artistB.image})`,
          }}
        >
          <div style={styles.contentWrapper}>
            <h2
              style={{
                ...styles.artistName,
                fontSize: isMobile ? "28px" : "46px",
              }}
            >
              "{artistB.name}"
            </h2>
            <p style={styles.hasText}>has</p>

            {!hasGuessed && !gameOver ? (
              <>
                <p
                  style={{
                    ...styles.listenerCountHidden,
                    fontSize: isMobile ? "38px" : "64px",
                  }}
                >
                  ???
                </p>
                <div
                  style={{
                    ...styles.buttonContainer,
                    width: isMobile ? "180px" : "240px",
                  }}
                >
                  <button
                    style={{
                      ...styles.actionBtn,
                      ...styles.higherBtn,
                      fontSize: isMobile ? "16px" : "20px",
                      padding: isMobile ? "10px 20px" : "16px 24px",
                    }}
                    onClick={() => handleGuess("higher")}
                  >
                    ▲ Higher
                  </button>
                  <button
                    style={{
                      ...styles.actionBtn,
                      ...styles.lowerBtn,
                      fontSize: isMobile ? "16px" : "20px",
                      padding: isMobile ? "10px 20px" : "16px 24px",
                    }}
                    onClick={() => handleGuess("lower")}
                  >
                    ▼ Lower
                  </button>
                </div>
                <p style={styles.subText}>
                  monthly listeners than {artistA.name}
                </p>
              </>
            ) : (
              <>
                {/* Right side rolls up only after selecting choice */}
                <p
                  style={{
                    ...styles.listenerCount,
                    fontSize: isMobile ? "38px" : "64px",
                  }}
                >
                  <RollingCounter
                    targetValue={artistB.listeners}
                    duration={1300}
                  />
                </p>
                <p style={styles.subText}>monthly listeners</p>

                {gameOver && (
                  <div
                    style={{
                      ...styles.gameOverBox,
                      padding: isMobile ? "15px 25px" : "20px 40px",
                    }}
                  >
                    <h3
                      style={{
                        ...styles.gameOverTitle,
                        fontSize: isMobile ? "22px" : "28px",
                      }}
                    >
                      Game Over 😢
                    </h3>
                    <button style={styles.resetBtn} onClick={resetGame}>
                      🔄 Play Again
                    </button>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </>
  );
}

const styles = {
  container: {
    display: "flex",
    width: "100vw",
    height: "100vh",
    overflow: "hidden",
    position: "relative",
    fontFamily: "'Montserrat', sans-serif",
    backgroundColor: "#000",
  },

  loading: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    height: "100vh",
    backgroundColor: "#090d16",
    color: "#fff",
    fontSize: "24px",
    fontFamily: "'Montserrat', sans-serif",
  },

  hudHeader: {
    position: "absolute",
    left: "50%",
    transform: "translateX(-50%)",
    zIndex: 100,
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: "5px",
    pointerEvents: "none",
    width: "100%",
    textAlign: "center",
  },

  title: {
    fontWeight: "900",
    color: "#fff",
    textShadow: "0 4px 12px rgba(0,0,0,0.9)",
  },

  scoreTab: {
    background: "rgba(0, 0, 0, 0.85)",
    backdropFilter: "blur(6px)",
    padding: "4px 18px",
    borderRadius: "20px",
    border: "1px solid rgba(255,255,255,0.2)",
    fontWeight: "700",
    color: "#facc15",
    boxShadow: "0 4px 15px rgba(0,0,0,0.5)",
  },

  halfScreen: {
    flex: 1,
    width: "100%",
    height: "100%",
    backgroundSize: "cover",
    backgroundPosition: "center",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    position: "relative",
  },

  contentWrapper: {
    textAlign: "center",
    maxWidth: "90%",
    zIndex: 10,
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
  },

  artistName: {
    fontWeight: "900",
    margin: "0 0 5px 0",
    color: "#fff",
    textShadow: "0 4px 15px rgba(0,0,0,0.9)",
  },

  hasText: {
    margin: "0",
    fontSize: "14px",
    color: "#cbd5e1",
    textTransform: "uppercase",
    letterSpacing: "2px",
    textShadow: "0 2px 4px rgba(0,0,0,0.5)",
  },

  listenerCount: {
    fontWeight: "900",
    margin: "5px 0",
    color: "#facc15",
    textShadow: "0px 0px 25px rgba(250,204,21,0.6), 0 4px 10px rgba(0,0,0,0.5)",
  },

  listenerCountHidden: {
    fontWeight: "900",
    margin: "5px 0",
    color: "rgba(255,255,255,0.2)",
    textShadow: "0 4px 10px rgba(0,0,0,0.5)",
  },

  subText: {
    margin: "0",
    fontSize: "14px",
    color: "#e2e8f0",
    textShadow: "0 2px 4px rgba(0,0,0,0.6)",
  },

  orCircle: {
    position: "absolute",
    left: "50%",
    top: "50%",
    transform: "translate(-50%, -50%)",
    borderRadius: "50%",
    background: "#fff",
    color: "#000",
    fontWeight: "900",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    boxShadow: "0 0 30px rgba(255,255,255,0.5)",
    zIndex: 50,
  },

  buttonContainer: {
    display: "flex",
    flexDirection: "column",
    gap: "10px",
    margin: "15px 0",
  },

  actionBtn: {
    borderRadius: "40px",
    border: "2px solid #fff",
    cursor: "pointer",
    fontWeight: "800",
    color: "#fff",
    background: "rgba(0,0,0,0.4)",
    backdropFilter: "blur(8px)",
    transition: "transform 0.1s ease, background 0.2s",
  },

  higherBtn: {
    borderColor: "#22c55e",
    background: "rgba(34, 197, 94, 0.2)",
  },

  lowerBtn: {
    borderColor: "#ef4444",
    background: "rgba(239, 68, 68, 0.2)",
  },

  gameOverBox: {
    marginTop: "15px",
    borderRadius: "24px",
    background: "rgba(0,0,0,0.95)",
    border: "2px solid #ef4444",
    boxShadow: "0 15px 35px rgba(0,0,0,0.8)",
  },

  gameOverTitle: {
    fontWeight: "800",
    color: "#ef4444",
    margin: "0 0 10px 0",
  },

  resetBtn: {
    padding: "10px 24px",
    borderRadius: "30px",
    border: "none",
    cursor: "pointer",
    fontWeight: "800",
    fontSize: "14px",
    background: "#fff",
    color: "#000",
    boxShadow: "0 4px 15px rgba(255,255,255,0.3)",
  },
};
