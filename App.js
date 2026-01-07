import React, { useState } from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";

const questionsData = [
  {
    question: "What is React Native mainly used for?",
    options: [
      "Web development",
      "Mobile app development",
      "Game development",
      "Desktop software",
    ],
    correctAnswer: 1,
  },
  {
    question: "Which language is used with React Native?",
    options: ["Python", "Java", "JavaScript", "C++"],
    correctAnswer: 2,
  },
  {
    question: "Which hook is used to manage state?",
    options: ["useData", "useState", "useFetch", "useStyle"],
    correctAnswer: 1,
  },
  {
    question: "React Native is developed by which company?",
    options: ["Google", "Apple", "Facebook (Meta)", "Microsoft"],
    correctAnswer: 2,
  },
  {
    question: "Which component is used instead of <div> in React Native?",
    options: ["Box", "Section", "View", "Container"],
    correctAnswer: 2,
  },
];

export default function App() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [incorrectAnswers, setIncorrectAnswers] = useState([]);

  const handleNext = () => {
    const currentQ = questionsData[currentQuestion];

    if (selectedOption === currentQ.correctAnswer) {
      setScore(score + 1);
    } else {
      setIncorrectAnswers([
        ...incorrectAnswers,
        {
          question: currentQ.question,
          selected: currentQ.options[selectedOption],
          correct: currentQ.options[currentQ.correctAnswer],
        },
      ]);
    }

    if (currentQuestion + 1 < questionsData.length) {
      setCurrentQuestion(currentQuestion + 1);
      setSelectedOption(null);
    } else {
      setShowResult(true);
    }
  };

  const restartQuiz = () => {
    setCurrentQuestion(0);
    setSelectedOption(null);
    setScore(0);
    setShowResult(false);
    setIncorrectAnswers([]);
  };

  return (
    <View style={styles.safeArea}>
      <View style={styles.container}>
        <Text style={styles.title}>📘 React Native Quiz</Text>

        {showResult ? (
          <View style={styles.resultCard}>
            <Text style={styles.resultTitle}>Quiz Completed 🎉</Text>
            <Text style={styles.resultScore}>
              Your Score: {score} / {questionsData.length}
            </Text>

            {incorrectAnswers.length > 0 && (
              <View style={styles.incorrectBox}>
                <Text style={styles.incorrectTitle}>Incorrect Answers</Text>

                {incorrectAnswers.map((item, index) => (
                  <View key={index} style={styles.incorrectItem}>
                    <Text style={styles.incorrectQ}>Q: {item.question}</Text>
                    <Text style={styles.wrongText}>
                      Your Answer: {item.selected}
                    </Text>
                    <Text style={styles.correctText}>
                      Correct Answer: {item.correct}
                    </Text>
                  </View>
                ))}
              </View>
            )}

            <TouchableOpacity style={styles.restartButton} onPress={restartQuiz}>
              <Text style={styles.restartText}>Restart Quiz 🔄</Text>
            </TouchableOpacity>
          </View>
        ) : (
          <View style={styles.card}>
            <Text style={styles.questionCount}>
              Question {currentQuestion + 1} of {questionsData.length}
            </Text>

            <Text style={styles.questionText}>
              {questionsData[currentQuestion].question}
            </Text>

            {questionsData[currentQuestion].options.map((option, index) => (
              <TouchableOpacity
                key={index}
                style={
                  selectedOption === index
                    ? styles.optionSelected
                    : styles.option
                }
                onPress={() => setSelectedOption(index)}
              >
                <Text
                  style={
                    selectedOption === index
                      ? styles.optionTextSelected
                      : styles.optionText
                  }
                >
                  {option}
                </Text>
              </TouchableOpacity>
            ))}

            <TouchableOpacity
              style={
                selectedOption === null
                  ? styles.nextButtonDisabled
                  : styles.nextButton
              }
              disabled={selectedOption === null}
              onPress={handleNext}
            >
              <Text style={styles.nextText}>Next ➜</Text>
            </TouchableOpacity>
          </View>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#0F172A",
  },
  container: {
    flex: 1,
    justifyContent: "center",
    padding: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#F8FAFC",
    textAlign: "center",
    marginBottom: 25,
  },
  card: {
    backgroundColor: "#1E293B",
    padding: 20,
    borderRadius: 16,
  },
  questionCount: {
    color: "#94A3B8",
    marginBottom: 8,
  },
  questionText: {
    fontSize: 20,
    color: "#F1F5F9",
    marginBottom: 20,
    fontWeight: "600",
  },
  option: {
    padding: 14,
    borderRadius: 10,
    backgroundColor: "#334155",
    marginBottom: 12,
  },
  optionSelected: {
    padding: 14,
    borderRadius: 10,
    backgroundColor: "#22C55E",
    marginBottom: 12,
  },
  optionText: {
    color: "#E5E7EB",
    fontSize: 16,
  },
  optionTextSelected: {
    color: "#052E16",
    fontSize: 16,
    fontWeight: "600",
  },
  nextButton: {
    backgroundColor: "#3B82F6",
    padding: 14,
    borderRadius: 12,
    marginTop: 10,
  },
  nextButtonDisabled: {
    backgroundColor: "#64748B",
    padding: 14,
    borderRadius: 12,
    marginTop: 10,
  },
  nextText: {
    color: "#FFFFFF",
    textAlign: "center",
    fontSize: 16,
    fontWeight: "600",
  },
  resultCard: {
    backgroundColor: "#1E293B",
    padding: 25,
    borderRadius: 16,
  },
  resultTitle: {
    fontSize: 24,
    color: "#22C55E",
    fontWeight: "bold",
    marginBottom: 10,
    textAlign: "center",
  },
  resultScore: {
    fontSize: 18,
    color: "#F8FAFC",
    marginBottom: 15,
    textAlign: "center",
  },
  incorrectBox: {
    backgroundColor: "#020617",
    padding: 15,
    borderRadius: 12,
    marginBottom: 15,
  },
  incorrectTitle: {
    color: "#F87171",
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 8,
  },
  incorrectItem: {
    marginBottom: 8,
  },
  incorrectQ: {
    color: "#E5E7EB",
    fontWeight: "600",
  },
  wrongText: {
    color: "#FB7185",
  },
  correctText: {
    color: "#4ADE80",
  },
  restartButton: {
    backgroundColor: "#22C55E",
    padding: 14,
    borderRadius: 12,
  },
  restartText: {
    textAlign: "center",
    color: "#052E16",
    fontSize: 16,
    fontWeight: "bold",
  },
});