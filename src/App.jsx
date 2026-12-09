
import React, { useState } from "react";
import Login from "./pages/Login";
import Register from "./pages/Register";
import ForgotPassword from "./pages/ForgotPassword";
import { useEffect } from "react";
import {
  getCurrentUser,
  saveQuizResult
} from "./config/api";
import {
  categories,
  questionBank
} from "./data/questions";

import Sidebar from "./components/Sidebar";
import Header from "./components/Header";

import Home from "./pages/Home";
import Explore from "./pages/Explore";
import Category from "./pages/Category";
import Quiz from "./pages/Quiz";
import Results from "./pages/Results";
import Leaderboard from "./pages/Leaderboard";
import Profile from "./pages/Profile";
import Others from "./pages/Others";
import About from "./pages/About";

import DuoChallenge from "./pages/DuoChallenge";

import DailyChallenge from "./pages/DailyChallenge";

// Proper Fisher-Yates shuffle
const shuffle = (array) => {
  const shuffled = [...array];

  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));

    [shuffled[i], shuffled[j]] = [
      shuffled[j],
      shuffled[i]
    ];
  }

  return shuffled;
};

const getTodayKey = () => {
  const date = new Date();

  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
};

// Same question order for the same date
const seededShuffle = (array, dateKey) => {
  const shuffled = [...array];

  let seed = 0;

  for (let i = 0; i < dateKey.length; i++) {
    seed = (seed * 31 + dateKey.charCodeAt(i)) >>> 0;
  }

  const random = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };

  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));

    [shuffled[i], shuffled[j]] = [
      shuffled[j],
      shuffled[i]
    ];
  }

  return shuffled;
};


export default function App() {

  const [authPage, setAuthPage] = useState("Login");
  const [currentUser, setCurrentUser] = useState(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [page, setPage] = useState("Home");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const [category, setCategory] = useState(null);
  const [parentCategory, setParentCategory] = useState(null);

  const [questions, setQuestions] = useState([]);
  const [idx, setIdx] = useState(0);
  const [lastRoundQuestionIds, setLastRoundQuestionIds] = useState({});

  const [correct, setCorrect] = useState(0);
  const [score, setScore] = useState(0);

  const [lastQuizEarnedXP, setLastQuizEarnedXP] = useState(0);

  const [name, setName] = useState("");
  const [last, setLast] = useState(null);

  const [stats, setStats] = useState({
    xp: 0,
    coins: 0,
    played: 0,
    rank: "Bronze",
    rankLevel: "V",
    accuracy: 0,
    currentStreak: 0,
    longestStreak: 0
  });

  const [quizMode, setQuizMode] = useState("regular");

  const [dailyCompleted, setDailyCompleted] = useState(
    () =>
      localStorage.getItem("quizverse-daily-completed") ===
      getTodayKey()
  );

  const [dailyScore, setDailyScore] = useState(
    () => Number(localStorage.getItem("quizverse-daily-score") || 0)
  );

  useEffect(() => {
    const restoreSession = async () => {
      const token = localStorage.getItem("quizverse_token");

      if (!token) {
        setAuthLoading(false);
        return;
      }

      try {
        const user = await getCurrentUser(token);

        setCurrentUser(user);
        setName(user.name);

        setStats({
          xp: user.xp ?? 0,
          coins: user.coins ?? 0,
          played: user.quizzesPlayed ?? 0,
          rank: user.rank ?? "Bronze",
          rankLevel: user.rankLevel ?? "V",
          accuracy: user.accuracy ?? 0,
          currentStreak: user.currentStreak ?? 0,
          longestStreak: user.longestStreak ?? 0
        });
      } catch (error) {
        localStorage.removeItem("quizverse_token");
        setCurrentUser(null);
      } finally {
        setAuthLoading(false);
      }
    };

    restoreSession();
  }, []);

  const handleLoginSuccess = (result) => {
    localStorage.setItem("quizverse_token", result.token);

    setCurrentUser(result.user);
    setName(result.user.name);

    setStats({
      xp: result.user.xp ?? 0,
      coins: result.user.coins ?? 0,
      played: result.user.quizzesPlayed ?? 0,
      rank: result.user.rank ?? "Bronze",
      rankLevel: result.user.rankLevel ?? "V",
      accuracy: result.user.accuracy ?? 0,
      currentStreak: result.user.currentStreak ?? 0,
      longestStreak: result.user.longestStreak ?? 0
    });
  };

  const handleLogout = () => {
    // Remove authentication token
    localStorage.removeItem("quizverse_token");

    // Clear logged-in user
    setCurrentUser(null);

    // Reset user information
    setName("");

    setStats({
      xp: 0,
      coins: 0,
      played: 0,
      rank: "Bronze",
      rankLevel: "V",
      accuracy: 0,
      currentStreak: 0,
      longestStreak: 0
    });

    // Return to Login page
    setAuthPage("Login");
    setPage("Home");
  };

  const handleRegisterSuccess = (result) => {
    if (!result?.token || !result?.user) {
      console.error("Missing authentication data after verification.");
      setAuthPage("Login");
      return;
    }

    // Save authentication token
    localStorage.setItem("quizverse_token", result.token);

    // Update logged-in user
    setCurrentUser(result.user);
    setName(result.user.name);

    // Update user statistics
    setStats({
      xp: result.user.xp ?? 0,
      coins: result.user.coins ?? 0,
      played: result.user.quizzesPlayed ?? 0,
      rank: result.user.rank ?? "Bronze",
      rankLevel: result.user.rankLevel ?? "V",
      accuracy: result.user.accuracy ?? 0,
      currentStreak: result.user.currentStreak ?? 0,
      longestStreak: result.user.longestStreak ?? 0
    });

    // Open RaKriVerse dashboard
    setPage("Home");
  };

  if (authLoading) {
    return <div className="auth-page">Loading RaKriVerse...</div>;
  }

  if (!currentUser) {
    if (authPage === "Register") {
      return (
        <Register
          onLogin={() => setAuthPage("Login")}
          onRegisterSuccess={handleRegisterSuccess}
        />
      );
    }

    if (authPage === "ForgotPassword") {
      return (
        <ForgotPassword
          onBackToLogin={() => setAuthPage("Login")}
        />
      );
    }

    return (
      <Login
        onRegister={() => setAuthPage("Register")}
        onLoginSuccess={handleLoginSuccess}
        onForgotPassword={() => setAuthPage("ForgotPassword")}
      />
    );
  }
  // Open a main category
  const chooseCategory = (selected) => {
    setCategory(selected);
    setParentCategory(null);
    setPage("Category");
  };

  // Open a subcategory
  const chooseSubcategory = (sub, parent) => {
    setParentCategory(parent);

    setCategory({
      ...sub,
      group: parent.name,
      parentId: parent.id
    });

    setPage("Category");
  };

  // Start quiz with newly randomized questions
  const startQuiz = (selected) => {
    if (!selected?.id) {
      console.error("No valid category selected.");
      return;
    }

    // Get all questions belonging to this subcategory
    const pool = questionBank.filter(
      (question) => question.category === selected.id
    );

    console.log(
      `Available questions in ${selected.name}:`,
      pool.length
    );

    // Do not load unrelated questions//1
    // if (pool.length === 0) {
    //   alert(
    //     `No questions available for ${selected.name} yet.`
    //   );
    //   return;
    // }

    if (pool.length < 5) {
      alert(
        `${selected.name} needs at least 5 questions. Currently available: ${pool.length}.`
      );
      return;
    }

    // Randomize the complete question pool
    // const randomizedPool = shuffle(pool);//2

    // Get IDs from the previous round of this category
    const previousIds = lastRoundQuestionIds[selected.id] || [];

    // Exclude questions from the previous round
    let freshPool = pool.filter(
      (question) => !previousIds.includes(question.id)
    );

    // If fewer than 5 fresh questions remain, use the full pool
    if (freshPool.length < 5) {
      freshPool = pool;
    }

    // Shuffle and select exactly 5 questions
    const randomizedPool = shuffle(freshPool);

    const selectedQuestions = randomizedPool.slice(0, 5);

    // Remember these questions for the next round
    setLastRoundQuestionIds((previous) => ({
      ...previous,
      [selected.id]: selectedQuestions.map((question) => question.id)
    }));

    //     const selectedQuestions = randomizedPool.slice(//1
    //   0,
    //   Math.min(5, randomizedPool.length)
    // );
    // Select up to 5 different questions
    // const selectedQuestions = randomizedPool.slice(0, 5);//2

    // Independently shuffle answer options
    const preparedQuestions = selectedQuestions.map(
      (question) => ({
        ...question,
        options:
          question.type === "unscramble" ||
            !Array.isArray(question.options)
            ? question.options || []
            : shuffle(question.options)
      })
    );

    setQuizMode("regular");

    // Save quiz data
    setLast(selected);
    setQuestions(preparedQuestions);

    setIdx(0);
    setCorrect(0);
    setScore(0);

    setPage("Quiz");
  };

  const startDuoChallenge = () => {
    setPage("DuoChallenge");
  };

  const startDailyChallenge = () => {
    const today = getTodayKey();

    // Check whether today's challenge is already completed
    if (
      localStorage.getItem("quizverse-daily-completed") === today
    ) {
      setDailyCompleted(true);
      alert("You have already completed today's challenge!");
      return;
    }

    // Select today's fixed set of 10 questions
    const dailyPool = seededShuffle(
      questionBank,
      today
    );

    if (dailyPool.length < 10) {
      alert("At least 10 questions are required.");
      return;
    }

    const selectedQuestions = dailyPool.slice(0, 10);

    const preparedQuestions = selectedQuestions.map(
      (question) => ({
        ...question,
        options:
          question.type === "unscramble" ||
            !Array.isArray(question.options)
            ? question.options || []
            : shuffle(question.options)
      })
    );

    setQuizMode("daily");
    setQuestions(preparedQuestions);
    setLast({
      id: "daily-challenge",
      name: "Daily Challenge"
    });

    setIdx(0);
    setCorrect(0);
    setScore(0);

    setPage("Quiz");
  };


  // Handle answers

  const answerQuestion = async (answer) => {
    const currentQuestion = questions[idx];

    if (!currentQuestion) return;

    const isCorrect =
      String(answer).trim().toLowerCase() ===
      String(currentQuestion.answer).trim().toLowerCase();

    const newCorrect = correct + (isCorrect ? 1 : 0);
    const newScore = score + (isCorrect ? 100 : 0);

    setCorrect(newCorrect);
    setScore(newScore);

    if (idx + 1 < questions.length) {
      setIdx((previous) => previous + 1);
    } else {
      // Save completed quiz result to MongoDB
      try {
        const token = localStorage.getItem("quizverse_token");

        if (!token) {
          throw new Error("Please log in again.");
        }

        const updatedUser = await saveQuizResult(
          {
            score: newScore,
            correct: newCorrect,
            total: questions.length
          },
          token
        );

        setLastQuizEarnedXP(updatedUser.earnedXP ?? 0);


        // Update current user data
        setCurrentUser((previous) => ({
          ...previous,
          ...updatedUser
        }));

        // Update frontend statistics
        setStats({
          xp: updatedUser.xp ?? 0,
          coins: updatedUser.coins ?? 0,
          played: updatedUser.quizzesPlayed ?? 0,
          rank: updatedUser.rank ?? "Bronze",
          rankLevel: updatedUser.rankLevel ?? "V",
          accuracy: updatedUser.accuracy ?? 0,
          currentStreak: updatedUser.currentStreak ?? 0,
          longestStreak: updatedUser.longestStreak ?? 0
        });

        console.log("Quiz progress saved successfully!");
      } catch (error) {
        console.error("Quiz progress saving failed:", error);

        alert(
          `Quiz completed, but progress could not be saved: ${error.message}`
        );
      }

      // Save Daily Challenge completion locally
      if (quizMode === "daily") {
        const today = getTodayKey();

        localStorage.setItem(
          "quizverse-daily-completed",
          today
        );

        localStorage.setItem(
          "quizverse-daily-score",
          String(newScore)
        );

        setDailyCompleted(true);
        setDailyScore(newScore);
      }

      setPage("Results");
    }
  };


  // Back navigation
  const backFromCategory = () => {
    if (category?.parentId && parentCategory) {
      setCategory(parentCategory);
      setParentCategory(null);
    } else {
      setCategory(null);
      setPage("Explore");
    }
  };

  // Page titles
  const titles = {
    Home: "Welcome back",
    Explore: "Explore",
    Category: category?.name || "Category",
    Quiz: "Solo challenge",
    Results: "Your results",
    Leaderboard: "Leaderboard",
    Profile: "Your profile",
    DuoChallenge: "Duo Challenge",
    Others: "Game Modes",
    About: "About the Founder",
  };

  // Questions for the currently selected category
  const selectedQuestions = questionBank.filter(
    (question) => question.category === category?.id
  );

  let content;

  if (page === "Home") {
    content = (
      <Home
        setPage={setPage}
        startCategory={chooseCategory}
        profileName={name}
        stats={stats}
      />
    );
  } else if (page === "Explore") {
    content = (
      <Explore
        startCategory={chooseCategory}
      />
    );
  }

  else if (page === "Others") {
    content = (
      <Others
        onDuoChallenge={() => setPage("DuoChallenge")}
      />
    );
  }



  else if (page === "DailyChallenge") {
    content = (
      <DailyChallenge
        onStart={startDailyChallenge}
        completed={dailyCompleted}
        score={dailyScore}
        onHome={() => setPage("Home")}
      />
    );
  }
  else if (page === "DuoChallenge") {
    content = (
      <DuoChallenge
        questionBank={questionBank}
        categories={categories}
        onHome={() => setPage("Home")}
      />
    );
  }

  else if (page === "Category") {
    content = (
      <Category
        category={category}
        questions={selectedQuestions}
        startQuiz={startQuiz}
        onSelectSubcategory={chooseSubcategory}
        back={backFromCategory}
      />
    );
  } else if (page === "Quiz") {
    content = (
      <Quiz
        questions={questions}
        index={idx}
        onAnswer={answerQuestion}
        onExit={() => setPage("Home")}
      />
    );
  } else if (page === "Results") {
    content = (
      <Results
        score={score}
        earnedXP={lastQuizEarnedXP}
        total={questions.length}
        correct={correct}
        // onRetry={() => startQuiz(last)}
        onRetry={() => {
          if (quizMode === "daily") {
            setPage("DailyChallenge");
          } else {
            startQuiz(last);
          }
        }}
        onHome={() => setPage("Home")}
      />
    );
  } else if (page === "Leaderboard") {
    content = (
      <Leaderboard
        currentUserId={currentUser?.id || currentUser?._id}
      />
    );
  } else if (page === "About") {
    content = <About />;
  } else {
    content = (
      <Profile
        profileName={name}
        setProfileName={setName}
        onProfileUpdated={(updatedUser) => {
          setCurrentUser((previous) => ({
            ...previous,
            ...updatedUser
          }));

          setName(updatedUser.name || "");
        }}
        stats={stats}
        currentUser={currentUser}
      />
    );
  }



  return (
    <div className={`app-layout ${sidebarOpen ? "sidebar-collapsed" : ""}`}>
      <Sidebar
        page={page}
        setPage={setPage}
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      <main className="main-area">
        <Header
          title={titles[page]}
          profileName={name}
          setPage={setPage}
          onLogout={handleLogout}
          onMenuClick={() => setSidebarOpen((previous) => !previous)}
        />

        <div className="page-content">
          {content}
        </div>
      </main>

      <nav className="mobile-nav">
        {[
          ["Home", "⌂"],
          ["Explore", "⌕"],
          ["Leaderboard", "♛"],
          ["Profile", "◉"]
        ].map(([nav, icon]) => (
          <button
            className={page === nav ? "active" : ""}
            key={nav}
            onClick={() => {
              setPage(nav);
              setSidebarOpen(false);
            }}
          >
            <span>{icon}</span>
            {nav}
          </button>
        ))}
      </nav>
    </div>
  );
}
