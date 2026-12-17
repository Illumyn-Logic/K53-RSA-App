import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import type { Question } from '@/store/useAppStore';
import { QuestionIllustration } from '@/components/study/QuestionIllustration';
import type { ReactNode } from 'react';

export type ChoiceQuestion = Pick<Question, 'id' | 'question' | 'options' | 'signId'>;

type QuestionCardProps = {
  question: Question | ChoiceQuestion;
  selectedAnswer: number | null;
  onSelect: (index: number) => void;
  showExplanation: boolean;
  illustrations?: ReactNode;
};

export function QuestionCard({ question, selectedAnswer, onSelect, showExplanation, illustrations }: QuestionCardProps) {
  const letters = 'ABCDEFGH';
  const feedback = showExplanation && 'correctAnswer' in question ? question : null;

  return (
    <View style={styles.card}>
      <Text style={styles.questionText}>{question.question}</Text>
      {illustrations === undefined ? <QuestionIllustration signId={question.signId} questionId={question.id} /> : illustrations}
      {question.options.map((option, idx) => {
        const isSelected = selectedAnswer === idx;
        const isCorrect = feedback !== null && idx === feedback.correctAnswer;
        let backgroundColor = '#f0f0f0';

        if (selectedAnswer !== null && showExplanation) {
          if (isCorrect) backgroundColor = '#d4edda';
          else if (isSelected) backgroundColor = '#f8d7da';
        } else if (isSelected) {
          backgroundColor = '#cce5ff';
        }

        return (
          <TouchableOpacity
            key={`${question.id}-${idx}`}
            style={[styles.option, { backgroundColor }]}
            accessibilityRole="radio"
            accessibilityState={{ checked: isSelected, disabled: selectedAnswer !== null && showExplanation }}
            aria-checked={isSelected}
            aria-disabled={selectedAnswer !== null && showExplanation}
            accessibilityLabel={letters[idx] + '. ' + option + (showExplanation && isCorrect ? '. Correct answer' : '')}
            onPress={() => onSelect(idx)}
            disabled={selectedAnswer !== null && showExplanation}
          >
            <Text style={styles.optionText}>
              {letters[idx]}. {option}
            </Text>
          </TouchableOpacity>
        );
      })}

      {feedback && (
        <View style={styles.explanationContainer} accessibilityLiveRegion="polite">
          <Text style={styles.explanationTitle}>Explanation</Text>
          <Text style={styles.explanationText}>{feedback.explanation}</Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginVertical: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  questionText: { fontSize: 18, fontWeight: '500', marginBottom: 16 },
  option: {
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 8,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: '#ddd',
  },
  optionText: { fontSize: 16 },
  explanationContainer: {
    marginTop: 16,
    padding: 12,
    backgroundColor: '#f8f9fa',
    borderRadius: 8,
  },
  explanationTitle: { fontWeight: 'bold', marginBottom: 4 },
  explanationText: { fontSize: 14, color: '#333' },
});
