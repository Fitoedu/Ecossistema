"use client";

import { useEffect, useState } from "react";

const STORAGE_KEY = "educafito:cartilha:v1";
const TOTAL_CARTILHA_PAGES = 20;
const QUIZ_QUESTION_COUNT = 5;
const QUIZ_OPTIONS = ["a", "b", "c", "d"];

export interface CartilhaQuizState {
  currentQuestion: number;
  selected: string | null;
  revealed: boolean;
  answers: (string | null)[];
  finished: boolean;
}

interface CartilhaStorageState {
  currentPage: number;
  quiz: CartilhaQuizState;
}

function createInitialQuizState(): CartilhaQuizState {
  return {
    currentQuestion: 0,
    selected: null,
    revealed: false,
    answers: Array(QUIZ_QUESTION_COUNT).fill(null),
    finished: false,
  };
}

function isValidQuizState(value: unknown): value is CartilhaQuizState {
  if (!value || typeof value !== "object") return false;

  const quiz = value as Partial<CartilhaQuizState>;
  return (
    Number.isInteger(quiz.currentQuestion) &&
    (quiz.currentQuestion as number) >= 0 &&
    (quiz.currentQuestion as number) < QUIZ_QUESTION_COUNT &&
    (quiz.selected === null ||
      (typeof quiz.selected === "string" && QUIZ_OPTIONS.includes(quiz.selected))) &&
    typeof quiz.revealed === "boolean" &&
    Array.isArray(quiz.answers) &&
    quiz.answers.length === QUIZ_QUESTION_COUNT &&
    quiz.answers.every(
      (answer) =>
        answer === null ||
        (typeof answer === "string" && QUIZ_OPTIONS.includes(answer)),
    ) &&
    typeof quiz.finished === "boolean"
  );
}

function readStoredState(): CartilhaStorageState | null {
  if (typeof window === "undefined") return null;

  try {
    const stored = window.sessionStorage.getItem(STORAGE_KEY);
    if (!stored) return null;

    const value: unknown = JSON.parse(stored);
    if (!value || typeof value !== "object") return null;

    const state = value as Partial<CartilhaStorageState>;
    const validPage =
      Number.isInteger(state.currentPage) &&
      (state.currentPage as number) >= 1 &&
      (state.currentPage as number) <= TOTAL_CARTILHA_PAGES;

    return {
      currentPage: validPage ? (state.currentPage as number) : 1,
      quiz: isValidQuizState(state.quiz)
        ? state.quiz
        : createInitialQuizState(),
    };
  } catch {
    return null;
  }
}

export default function useCartilhaState() {
  const [currentPage, setCurrentPage] = useState(0);
  const [quizState, setQuizState] = useState(createInitialQuizState);
  const [isHydrated, setIsHydrated] = useState(false);

  // Hydrate browser-only storage after the server-rendered placeholder is shown.
  /* eslint-disable react-hooks/set-state-in-effect */
  useEffect(() => {
    const storedState = readStoredState();
    if (storedState) {
      setCurrentPage(storedState.currentPage - 1);
      setQuizState(storedState.quiz);
    }
    setIsHydrated(true);
  }, []);
  /* eslint-enable react-hooks/set-state-in-effect */

  useEffect(() => {
    if (!isHydrated || typeof window === "undefined") return;

    try {
      const state: CartilhaStorageState = {
        currentPage: currentPage + 1,
        quiz: quizState,
      };
      window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Storage can be unavailable in private browsing or restricted contexts.
    }
  }, [currentPage, isHydrated, quizState]);

  return { currentPage, setCurrentPage, quizState, setQuizState, isHydrated };
}
