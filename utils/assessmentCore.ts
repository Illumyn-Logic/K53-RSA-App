// Shared transitions and scoring for existing practice, demonstration and mocks.
type AnswerSession = {
  questions: readonly { options: readonly unknown[] }[];
  answers: readonly (number | null)[];
  expiresAt: number | null;
};

export function canRecordAnswer(session: AnswerSession, index: number, answer: number, editable: boolean, now = Date.now()): boolean {
  const question = session.questions[index];
  return !!question && Number.isInteger(index) && Number.isInteger(answer) && answer >= 0 && answer < question.options.length &&
    (session.expiresAt === null || now < session.expiresAt) && (editable || session.answers[index] === null);
}

export function answerSummary(questions: readonly { correctAnswer: number; category: string }[], answers: readonly (number | null)[]) {
  return {
    correctAnswers: questions.filter((q, i) => answers[i] === q.correctAnswer).length,
    weakAreas: [...new Set(questions.filter((q, i) => answers[i] !== q.correctAnswer).map(q => q.category))],
  };
}
