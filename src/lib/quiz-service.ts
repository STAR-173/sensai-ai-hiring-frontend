import { QuizData, MCQQuestion, QuizAnswer } from "@/types/quiz";

// Mock SQL quiz data
const sqlQuizData: QuizData = {
  id: "sql-quiz-001",
  title: "SQL Fundamentals Quiz",
  totalQuestions: 10,
  currentQuestionIndex: 0,
  correctAnswers: 0,
  score: 0,
  progress: 0,
  questions: [
    {
      id: "sql-1",
      questionNumber: 1,
      text: "What SQL command is used to retrieve data from a database?",
      options: [
        { id: "a", text: "SELECT" },
        { id: "b", text: "EXTRACT" },
        { id: "c", text: "GET" },
        { id: "d", text: "OBTAIN" }
      ],
      correctAnswer: "a",
      status: "current",
      selectedAnswer: undefined
    },
    {
      id: "sql-2",
      questionNumber: 2,
      text: "Which SQL clause is used to filter records?",
      options: [
        { id: "a", text: "WHERE" },
        { id: "b", text: "FILTER" },
        { id: "c", text: "HAVING" },
        { id: "d", text: "CONDITION" }
      ],
      correctAnswer: "a",
      status: "unanswered",
      selectedAnswer: undefined
    },
    {
      id: "sql-3",
      questionNumber: 3,
      text: "What is the correct SQL syntax to insert a new record into a table?",
      options: [
        { id: "a", text: "INSERT INTO table_name VALUES (value1, value2, ...)" },
        { id: "b", text: "ADD RECORD TO table_name VALUES (value1, value2, ...)" },
        { id: "c", text: "CREATE RECORD IN table_name VALUES (value1, value2, ...)" },
        { id: "d", text: "NEW RECORD table_name VALUES (value1, value2, ...)" }
      ],
      correctAnswer: "a",
      status: "unanswered",
      selectedAnswer: undefined
    },
    {
      id: "sql-4",
      questionNumber: 4,
      text: "Which SQL command is used to update existing records in a table?",
      options: [
        { id: "a", text: "MODIFY" },
        { id: "b", text: "UPDATE" },
        { id: "c", text: "CHANGE" },
        { id: "d", text: "ALTER" }
      ],
      correctAnswer: "b",
      status: "unanswered",
      selectedAnswer: undefined
    },
    {
      id: "sql-5",
      questionNumber: 5,
      text: "What SQL command is used to delete records from a table?",
      options: [
        { id: "a", text: "REMOVE" },
        { id: "b", text: "DELETE" },
        { id: "c", text: "DROP" },
        { id: "d", text: "ERASE" }
      ],
      correctAnswer: "b",
      status: "unanswered",
      selectedAnswer: undefined
    },
    {
      id: "sql-6",
      questionNumber: 6,
      text: "Which SQL keyword is used to sort the result set?",
      options: [
        { id: "a", text: "SORT" },
        { id: "b", text: "ORDER BY" },
        { id: "c", text: "ARRANGE" },
        { id: "d", text: "SEQUENCE" }
      ],
      correctAnswer: "b",
      status: "unanswered",
      selectedAnswer: undefined
    },
    {
      id: "sql-7",
      questionNumber: 7,
      text: "What is the purpose of the GROUP BY clause in SQL?",
      options: [
        { id: "a", text: "To group rows that have the same values in specified columns" },
        { id: "b", text: "To create groups of tables" },
        { id: "c", text: "To organize the database structure" },
        { id: "d", text: "To group database files" }
      ],
      correctAnswer: "a",
      status: "unanswered",
      selectedAnswer: undefined
    },
    {
      id: "sql-8",
      questionNumber: 8,
      text: "Which SQL function is used to count the number of rows?",
      options: [
        { id: "a", text: "SUM()" },
        { id: "b", text: "COUNT()" },
        { id: "c", text: "TOTAL()" },
        { id: "d", text: "NUMBER()" }
      ],
      correctAnswer: "b",
      status: "unanswered",
      selectedAnswer: undefined
    },
    {
      id: "sql-9",
      questionNumber: 9,
      text: "What does the JOIN clause do in SQL?",
      options: [
        { id: "a", text: "Combines rows from two or more tables based on a related column" },
        { id: "b", text: "Creates a new table" },
        { id: "c", text: "Splits a table into multiple parts" },
        { id: "d", text: "Connects to a database server" }
      ],
      correctAnswer: "a",
      status: "unanswered",
      selectedAnswer: undefined
    },
    {
      id: "sql-10",
      questionNumber: 10,
      text: "Which SQL constraint ensures that a column cannot have NULL values?",
      options: [
        { id: "a", text: "UNIQUE" },
        { id: "b", text: "NOT NULL" },
        { id: "c", text: "PRIMARY KEY" },
        { id: "d", text: "FOREIGN KEY" }
      ],
      correctAnswer: "b",
      status: "unanswered",
      selectedAnswer: undefined
    }
  ]
};

// Mock medical quiz data (keeping for backward compatibility)
const medicalQuizData: QuizData = {
  id: "cardiology-quiz-001",
  title: "Cardiology Quiz",
  totalQuestions: 10,
  currentQuestionIndex: 0,
  correctAnswers: 0,
  score: 0,
  progress: 0,
  questions: [
    {
      id: "med-1",
      questionNumber: 1,
      text: "A 62-year-old man presents with nocturia, urinary frequency, and a weak urinary stream. Digital rectal examination reveals an enlarged, smooth prostate. What is the most likely diagnosis?",
      options: [
        { id: "a", text: "Prostate cancer" },
        { id: "b", text: "Acute prostatitis" },
        { id: "c", text: "Benign prostatic hyperplasia" },
        { id: "d", text: "Prostate abscess" },
        { id: "e", text: "Prostate stones" }
      ],
      correctAnswer: "c",
      status: "current",
      selectedAnswer: undefined
    },
    {
      id: "med-2",
      questionNumber: 2,
      text: "Which of the following is the most common cause of heart failure in developed countries?",
      options: [
        { id: "a", text: "Coronary artery disease" },
        { id: "b", text: "Hypertension" },
        { id: "c", text: "Valvular heart disease" },
        { id: "d", text: "Cardiomyopathy" },
        { id: "e", text: "Congenital heart disease" }
      ],
      correctAnswer: "a",
      status: "unanswered",
      selectedAnswer: undefined
    },
    {
      id: "med-3",
      questionNumber: 3,
      text: "A 45-year-old woman presents with chest pain that is worse with inspiration and relieved by sitting forward. ECG shows ST elevation in multiple leads. What is the most likely diagnosis?",
      options: [
        { id: "a", text: "Acute myocardial infarction" },
        { id: "b", text: "Unstable angina" },
        { id: "c", text: "Pericarditis" },
        { id: "d", text: "Aortic dissection" },
        { id: "e", text: "Pulmonary embolism" }
      ],
      correctAnswer: "c",
      status: "unanswered",
      selectedAnswer: undefined
    },
    {
      id: "med-4",
      questionNumber: 4,
      text: "Which of the following is the most sensitive marker for myocardial infarction?",
      options: [
        { id: "a", text: "Creatine kinase (CK)" },
        { id: "b", text: "Troponin I" },
        { id: "c", text: "Lactate dehydrogenase (LDH)" },
        { id: "d", text: "Aspartate aminotransferase (AST)" },
        { id: "e", text: "Myoglobin" }
      ],
      correctAnswer: "b",
      status: "unanswered",
      selectedAnswer: undefined
    },
    {
      id: "med-5",
      questionNumber: 5,
      text: "A 60-year-old man with a history of hypertension presents with sudden onset of severe chest pain radiating to the back. His blood pressure is 180/100 mmHg. What is the most likely diagnosis?",
      options: [
        { id: "a", text: "Acute myocardial infarction" },
        { id: "b", text: "Aortic dissection" },
        { id: "c", text: "Pulmonary embolism" },
        { id: "d", text: "Pericarditis" },
        { id: "e", text: "Esophageal rupture" }
      ],
      correctAnswer: "b",
      status: "unanswered",
      selectedAnswer: undefined
    },
    {
      id: "med-6",
      questionNumber: 6,
      text: "Which of the following is the most common arrhythmia in adults?",
      options: [
        { id: "a", text: "Atrial fibrillation" },
        { id: "b", text: "Ventricular tachycardia" },
        { id: "c", text: "Atrial flutter" },
        { id: "d", text: "Sick sinus syndrome" },
        { id: "e", text: "Wolff-Parkinson-White syndrome" }
      ],
      correctAnswer: "a",
      status: "unanswered",
      selectedAnswer: undefined
    },
    {
      id: "med-7",
      questionNumber: 7,
      text: "A 70-year-old woman presents with syncope. Her ECG shows a heart rate of 35 beats per minute with regular P waves but no QRS complexes. What is the diagnosis?",
      options: [
        { id: "a", text: "Sick sinus syndrome" },
        { id: "b", text: "Complete heart block" },
        { id: "c", text: "Atrial fibrillation with slow ventricular response" },
        { id: "d", text: "Ventricular tachycardia" },
        { id: "e", text: "Supraventricular tachycardia" }
      ],
      correctAnswer: "b",
      status: "unanswered",
      selectedAnswer: undefined
    },
    {
      id: "med-8",
      questionNumber: 8,
      text: "Which of the following medications is contraindicated in patients with heart failure and reduced ejection fraction?",
      options: [
        { id: "a", text: "ACE inhibitors" },
        { id: "b", text: "Beta-blockers" },
        { id: "c", text: "Calcium channel blockers" },
        { id: "d", text: "Diuretics" },
        { id: "e", text: "Digoxin" }
      ],
      correctAnswer: "c",
      status: "unanswered",
      selectedAnswer: undefined
    },
    {
      id: "med-9",
      questionNumber: 9,
      text: "A 55-year-old man presents with exertional chest pain that is relieved by rest. His stress test shows reversible ischemia. What is the most appropriate next step?",
      options: [
        { id: "a", text: "Immediate coronary angiography" },
        { id: "b", text: "Medical therapy with anti-anginal medications" },
        { id: "c", text: "Coronary artery bypass grafting" },
        { id: "d", text: "Percutaneous coronary intervention" },
        { id: "e", text: "Cardiac MRI" }
      ],
      correctAnswer: "a",
      status: "unanswered",
      selectedAnswer: undefined
    },
    {
      id: "med-10",
      questionNumber: 10,
      text: "Which of the following is the most common cause of sudden cardiac death in young athletes?",
      options: [
        { id: "a", text: "Coronary artery disease" },
        { id: "b", text: "Hypertrophic cardiomyopathy" },
        { id: "c", text: "Dilated cardiomyopathy" },
        { id: "d", text: "Arrhythmogenic right ventricular dysplasia" },
        { id: "e", text: "Long QT syndrome" }
      ],
      correctAnswer: "b",
      status: "unanswered",
      selectedAnswer: undefined
    }
  ]
};

// Quiz data mapping
const quizDataMap: Record<string, QuizData> = {
  "sql-quiz-001": sqlQuizData,
  "cardiology-quiz-001": medicalQuizData
};

export class QuizService {
  static async getQuizData(quizId: string): Promise<QuizData> {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 500));
    
    const quizData = quizDataMap[quizId];
    if (!quizData) {
      throw new Error(`Quiz with ID ${quizId} not found`);
    }
    
    return quizData;
  }

  static isQuestionAnswered(question: MCQQuestion): boolean {
    return question.status === 'correct' || question.status === 'incorrect';
  }

  static getQuestionOptionsForDisplay(question: MCQQuestion): { id: string; text: string }[] {
    // Return options without revealing the correct answer
    return question.options;
  }

  static async submitAnswer(answer: QuizAnswer): Promise<void> {
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 200));
    console.log('Answer submitted:', answer);
  }

  static async updateQuestionStatus(quizId: string, questionId: string, isCorrect: boolean): Promise<void> {
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 100));
    console.log('Question status updated:', { quizId, questionId, isCorrect });
  }
} 