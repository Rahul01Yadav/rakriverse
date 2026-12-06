
import React, { useEffect, useState } from "react";
import "../styles/DuoChallenge.css";

const shuffle = (array) => {
    const result = [...array];

    for (let i = result.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [result[i], result[j]] = [result[j], result[i]];
    }

    return result;
};

export default function DuoChallenge({
    questionBank = [],
    categories = [],
    onHome
}) {
    const [phase, setPhase] = useState("intro");

    const [selectedMain, setSelectedMain] = useState("");
    const [selectedSub, setSelectedSub] = useState("");

    const [questions, setQuestions] = useState([]);
    const [questionIndex, setQuestionIndex] = useState(0);
    const [secondsLeft, setSecondsLeft] = useState(30);

    const [scores, setScores] = useState({
        blue: 0,
        red: 0
    });

    const [teamStats, setTeamStats] = useState({
        blue: {
            correct: 0,
            wrong: 0,
            unanswered: 0
        },
        red: {
            correct: 0,
            wrong: 0,
            unanswered: 0
        }
    });

    // Selected main category
    const currentMain = categories.find(
        (category) => category.id === selectedMain
    );

    // Subcategories of selected main category
    const availableSubs = currentMain?.subs || [];

    // Valid MCQ questions
    const validQuestions = questionBank.filter(
        (question) =>
            question.type === "mcq" &&
            Array.isArray(question.options) &&
            question.options.length >= 2 &&
            question.answer !== undefined
    );

    // Questions based on category selection
    const availableQuestions = validQuestions.filter((question) => {
        // All main categories
        if (selectedMain === "all") {
            return true;
        }

        if (!selectedMain) {
            return false;
        }

        // Selected main category
        if (selectedSub === "all") {
            const subcategoryIds = availableSubs.map(
                (sub) => sub.id
            );

            return (
                question.category === selectedMain ||
                subcategoryIds.includes(question.category)
            );
        }

        // Selected individual subcategory
        return question.category === selectedSub;
    });

    const currentTeam =
        questionIndex % 2 === 0 ? "blue" : "red";

    const currentQuestion = questions[questionIndex];

    // Start the game
    const startGame = () => {
        if (!selectedMain) {
            alert("Please select a main category.");
            return;
        }

        if (selectedMain !== "all" && !selectedSub) {
            alert("Please select a subcategory option.");
            return;
        }

        if (availableQuestions.length < 10) {
            alert(
                `You need at least 10 MCQ questions. Currently available: ${availableQuestions.length}. Please choose another category.`
            );
            return;
        }

        const selected = shuffle(availableQuestions)
            .slice(0, 10)
            .map((question) => ({
                ...question,
                options: shuffle(question.options)
            }));

        setQuestions(selected);
        setQuestionIndex(0);
        setSecondsLeft(30);
        setScores({ blue: 0, red: 0 });

        setTeamStats({
            blue: { correct: 0, wrong: 0, unanswered: 0 },
            red: { correct: 0, wrong: 0, unanswered: 0 }
        });
        setPhase("handover");
    };

    // Submit answer
    const submitAnswer = (answer) => {
        if (phase !== "question" || !currentQuestion) return;

        const isCorrect =
            answer !== null &&
            String(answer).trim().toLowerCase() ===
            String(currentQuestion.answer).trim().toLowerCase();

        setTeamStats((previous) => ({
            ...previous,
            [currentTeam]: {
                ...previous[currentTeam],
                correct: previous[currentTeam].correct + (isCorrect ? 1 : 0),
                wrong:
                    previous[currentTeam].wrong +
                    (answer !== null && !isCorrect ? 1 : 0),
                unanswered:
                    previous[currentTeam].unanswered +
                    (answer === null ? 1 : 0)
            }
        }));

        if (isCorrect) {
            setScores((previous) => ({
                ...previous,
                [currentTeam]: previous[currentTeam] + 100
            }));
        }

        if (questionIndex === 9) {
            setPhase("results");
        } else {
            setQuestionIndex((previous) => previous + 1);
            setPhase("handover");
        }
    };

    // 30-second timer
    useEffect(() => {
        if (phase !== "question") return;

        if (secondsLeft <= 0) {
            submitAnswer(null);
            return;
        }

        const timer = setTimeout(() => {
            setSecondsLeft((previous) => previous - 1);
        }, 1000);

        return () => clearTimeout(timer);
    }, [phase, secondsLeft]);

    // Player ready
    const readyForTurn = () => {
        setSecondsLeft(30);
        setPhase("question");
    };

    // Winner calculation
    const winner =
        scores.blue > scores.red
            ? "blue"
            : scores.red > scores.blue
                ? "red"
                : "draw";

    // CATEGORY SELECTION SCREEN
    if (phase === "intro") {
        return (
            <div className="duo-page">
                <div className="duo-header">
                    <h1>⚔️ Duo Challenge</h1>
                    <p>Two teams. One phone. One winner.</p>
                </div>

                <div className="duo-teams">
                    <div className="duo-team blue-team">
                        <h2>Blue Team</h2>
                        <p>Player 1</p>
                        <h3>5 Questions</h3>
                    </div>

                    <div className="duo-team red-team">
                        <h2>Red Team</h2>
                        <p>Player 2</p>
                        <h3>5 Questions</h3>
                    </div>
                </div>

                <div className="duo-rules">
                    <h3>How to Play</h3>
                    <p>• Each team gets 5 questions.</p>
                    <p>• Each question has 30 seconds.</p>
                    <p>• Teams take turns answering.</p>
                    <p>• Pass the phone after every turn.</p>
                    <p>• Correct answer earns 100 points.</p>
                    <p>• The highest score wins!</p>
                </div>

                <div className="duo-category-selection">
                    <h2>📚 Choose Your Challenge</h2>

                    {/* MAIN CATEGORY */}
                    <label htmlFor="duo-main-category">
                        Main Category
                    </label>

                    <select
                        id="duo-main-category"
                        value={selectedMain}
                        onChange={(e) => {
                            setSelectedMain(e.target.value);
                            setSelectedSub("all");
                        }}
                    >
                        <option value="">Select Main Category</option>

                        <option value="all">
                            🌍 All Main Categories
                        </option>

                        {categories.map((category) => (
                            <option key={category.id} value={category.id}>
                                {category.icon} {category.name}
                            </option>
                        ))}
                    </select>

                    {/* SUBCATEGORY */}
                    {selectedMain && selectedMain !== "all" && (
                        <>
                            <label htmlFor="duo-sub-category">
                                Subcategory
                            </label>

                            <select
                                id="duo-sub-category"
                                value={selectedSub}
                                onChange={(e) => setSelectedSub(e.target.value)}
                            >
                                <option value="all">
                                    ✨ All Subcategories
                                </option>

                                {availableSubs.map((sub) => (
                                    <option key={sub.id} value={sub.id}>
                                        {sub.icon} {sub.name}
                                    </option>
                                ))}
                            </select>
                        </>
                    )}

                    {/* QUESTION COUNT */}
                    {selectedMain && (
                        <p className="duo-question-count">
                            {availableQuestions.length} MCQ questions available
                        </p>
                    )}

                    {selectedMain && availableQuestions.length < 10 && (
                        <p className="duo-question-count">
                            You need at least 10 MCQs to start this challenge.
                        </p>
                    )}
                </div>

                <div className="duo-actions">
                    <button
                        onClick={startGame}
                        disabled={
                            !selectedMain ||
                            (selectedMain !== "all" && !selectedSub) ||
                            availableQuestions.length < 10
                        }
                    >
                        Start Duo Challenge
                    </button>

                    <button onClick={onHome}>
                        Back to Home
                    </button>
                </div>
            </div>
        );
    }

    // PHONE HANDOVER SCREEN
    if (phase === "handover") {
        return (
            <div className={`duo-game ${currentTeam}-turn`}>
                <div className="duo-handover">
                    <h1>📱 Pass the Phone!</h1>

                    <h2>
                        {currentTeam === "blue" ? "Blue Team" : "Red Team"}
                    </h2>

                    <p>Question {questionIndex + 1} of 10</p>

                    <p>
                        Make sure the previous player cannot see the screen.
                    </p>

                    <button onClick={readyForTurn}>
                        I'm Ready!
                    </button>
                </div>
            </div>
        );
    }

    // QUESTION SCREEN
    if (phase === "question" && currentQuestion) {
        return (
            <div className={`duo-game ${currentTeam}-turn`}>
                <div className="duo-game-header">
                    <h2>
                        {currentTeam === "blue" ? "🔵 Blue Team" : "🔴 Red Team"}
                    </h2>

                    <div className="duo-scores">
                        <span>Blue: {scores.blue}</span>
                        <span>Red: {scores.red}</span>
                    </div>

                    <p>Question {questionIndex + 1} of 10</p>

                    <div className="duo-timer">
                        ⏱️ {secondsLeft}s
                    </div>
                </div>

                <div className="duo-question-card">
                    <h2>{currentQuestion.question}</h2>

                    <div className="duo-options">
                        {currentQuestion.options.map((option, index) => (
                            <button
                                key={`${questionIndex}-${index}`}
                                onClick={() => submitAnswer(option)}
                            >
                                {option}
                            </button>
                        ))}
                    </div>
                </div>
            </div>
        );
    }

    // FINAL RESULTS
    if (phase === "results") {
        return (
            <div className="duo-page duo-results">
                <h1>🏆 Match Complete!</h1>

                {winner === "draw" ? (
                    <h2>It's a Draw!</h2>
                ) : (
                    <h2>
                        {winner === "blue" ? "Blue Team" : "Red Team"} Wins!
                    </h2>
                )}

                <div className="duo-teams">
                    <div className="duo-team blue-team">
                        <h2>Blue Team</h2>
                        <h3>{scores.blue} Points</h3>

                        <p>Correct: {teamStats.blue.correct}</p>
                        <p>Wrong: {teamStats.blue.wrong}</p>
                        <p>Unanswered: {teamStats.blue.unanswered}</p>
                    </div>

                    <div className="duo-team red-team">
                        <h2>Red Team</h2>
                        <h3>{scores.red} Points</h3>

                        <p>Correct: {teamStats.red.correct}</p>
                        <p>Wrong: {teamStats.red.wrong}</p>
                        <p>Unanswered: {teamStats.red.unanswered}</p>
                    </div>
                </div>

                <div className="duo-actions">
                    <button
                        onClick={() => {
                            setSelectedMain("");
                            setSelectedSub("");
                            setPhase("intro");
                        }}
                    >
                        Play Again
                    </button>

                    <button onClick={onHome}>
                        Back to Home
                    </button>
                </div>
            </div>
        );
    }

    return null;
}

