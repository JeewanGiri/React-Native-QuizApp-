import { useRouter } from "expo-router";
import { useState } from "react";
import { Pressable, Text, View } from "react-native";

const questions = [
  {
    question: "What is the capital city of Nepal?",
    options: ["Pokhara", "Kathmandu", "Lalitpur", "Biratnagar"],
    answer: "Kathmandu",
  },
  {
    question: "Which is the highest mountain in Nepal?",
    options: ["Kanchenjunga", "Lhotse", "Mount Everest", "Makalu"],
    answer: "Mount Everest",
  },
  {
    question: "Which river is the longest in Nepal?",
    options: ["Koshi", "Gandaki", "Karnali", "Bagmati"],
    answer: "Karnali",
  },
  {
    question: "Which province is Kathmandu located in?",
    options: [
      "Province 1",
      "Bagmati Province",
      "Gandaki Province",
      "Lumbini Province",
    ],
    answer: "Bagmati Province",
  },
  {
    question: "Which is the largest lake in Nepal?",
    options: ["Rara Lake", "Phewa Lake", "Begnas Lake", "Tilicho Lake"],
    answer: "Rara Lake",
  },
  {
    question: "Which region of Nepal is known as the Terai?",
    options: [
      "Mountain region",
      "Hill region",
      "Southern plains",
      "Northern region",
    ],
    answer: "Southern plains",
  },
  {
    question: "Which national park is famous for one-horned rhinos?",
    options: [
      "Sagarmatha National Park",
      "Chitwan National Park",
      "Langtang National Park",
      "Rara National Park",
    ],
    answer: "Chitwan National Park",
  },
  {
    question: "Which mountain is known as Sagarmatha in Nepali?",
    options: ["Lhotse", "Makalu", "Mount Everest", "Annapurna"],
    answer: "Mount Everest",
  },
  {
    question: "Which city is known as the 'City of Lakes'?",
    options: ["Kathmandu", "Pokhara", "Dharan", "Janakpur"],
    answer: "Pokhara",
  },
  {
    question: "Which is the smallest district of Nepal?",
    options: ["Bhaktapur", "Kathmandu", "Lalitpur", "Dolpa"],
    answer: "Bhaktapur",
  },
  {
    question: "Which river forms the eastern boundary of Nepal?",
    options: ["Mahakali", "Koshi", "Gandaki", "Bagmati"],
    answer: "Koshi",
  },
  {
    question: "Which is the largest district of Nepal?",
    options: ["Mustang", "Dolpa", "Humla", "Taplejung"],
    answer: "Dolpa",
  },
  {
    question: "Which mountain range lies in Nepal?",
    options: ["Alps", "Himalayas", "Andes", "Rockies"],
    answer: "Himalayas",
  },
  {
    question: "Which is the deepest lake in Nepal?",
    options: ["Rara Lake", "Phewa Lake", "Shey Phoksundo Lake", "Tilicho Lake"],
    answer: "Shey Phoksundo Lake",
  },
  {
    question: "Which place is the birthplace of Buddha?",
    options: ["Janakpur", "Lumbini", "Kathmandu", "Pokhara"],
    answer: "Lumbini",
  },
  {
    question: "Which river is known for flooding in eastern Nepal?",
    options: ["Karnali", "Koshi", "Bagmati", "Seti"],
    answer: "Koshi",
  },
  {
    question: "Which district is famous for Mount Everest?",
    options: ["Solukhumbu", "Mustang", "Manang", "Dolpa"],
    answer: "Solukhumbu",
  },
  {
    question: "Which is the coldest region in Nepal?",
    options: ["Terai", "Hill region", "Himalayan region", "Valley region"],
    answer: "Himalayan region",
  },
  {
    question: "Which zone was Pokhara part of (old administrative division)?",
    options: ["Mechi", "Gandaki", "Bagmati", "Lumbini"],
    answer: "Gandaki",
  },
  {
    question: "Which river flows through Kathmandu Valley?",
    options: ["Koshi", "Bagmati", "Karnali", "Gandaki"],
    answer: "Bagmati",
  },
];
export default function Quiz() {
  const [current, setCurrent] = useState(0);
  const [score, setScore] = useState(0);
  const router = useRouter();
  const handleAnswer = (option: string) => {
    const isCorrect = option === questions[current].answer;
    if (isCorrect) {
      setScore((prev) => prev + 1);
    }
    const next = current + 1;
    if (next < questions.length) {
      setCurrent(next);
    } else {
      router.push({
        pathname: "/result",
        params: { score: isCorrect ? score + 1 : score },
      });
    }
  };

  return (
    <View
      style={{
        flex: 1,
        padding: 20,
        backgroundColor: "#0f172a", // dark modern bg
        justifyContent: "center",
      }}
    >
      <Text style={{ color: "#94a3b8", marginBottom: 10 }}>
        Question {current + 1} / {questions.length}
      </Text>

      <View
        style={{
          backgroundColor: "#1e293b",
          padding: 20,
          borderRadius: 16,
          marginBottom: 20,
        }}
      >
        <Text
          style={{
            fontSize: 20,
            color: "#f1f5f9",
            fontWeight: "600",
          }}
        >
          {questions[current].question}
        </Text>
      </View>

      {questions[current].options.map((opt, index) => (
        <Pressable
          key={index}
          onPress={() => handleAnswer(opt)}
          style={{
            backgroundColor: "#334155",
            padding: 16,
            borderRadius: 12,
            marginBottom: 12,
          }}
        >
          <Text
            style={{
              color: "#e2e8f0",
              fontSize: 16,
              fontWeight: "500",
            }}
          >
            {opt}
          </Text>
        </Pressable>
      ))}
    </View>
  );
}
