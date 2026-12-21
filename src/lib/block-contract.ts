import type { SupportedTeachingLocale } from "@/lib/locales";

export type BlockType =
  | "predict"
  | "parsons"
  | "bughunt"
  | "fillgap"
  | "memoryview"
  | "playground"
  | "match"
  | "sortviz"
  | "quiz"
  | "explainback"
  | "story"
  | "flow";

export type BlockEventName = "started" | "answered" | "hint_used" | "completed";

export interface BlockEvent {
  blockId: string;
  conceptId: string;
  name: BlockEventName;
  result?: "correct" | "incorrect" | "skipped";
  hintsUsed?: number;
  ms: number;
  timestamp: string;
}

export interface BlockI18nStrings {
  prompt: string;
  hints?: string[];
  correctFeedback?: string;
  wrongFeedback?: string;
}

/**
 * Common contract for every interactive lesson block (Section 19.2).
 * Adding a new block type never requires changing the lesson player.
 */
export interface LessonBlock<TProps = Record<string, unknown>> {
  id: string;
  type: BlockType;
  concept_id: string;
  version: number;
  props: TProps;
  i18n: Partial<Record<SupportedTeachingLocale, BlockI18nStrings>>;
  a11y: {
    label: string;
    keyboardHint?: string;
  };
}

export interface PredictBlockProps {
  code: string;
  choices: string[];
  answer: number;
  why_wrong: Record<string, string>;
}

export const SAMPLE_PREDICT_BLOCK: LessonBlock<PredictBlockProps> = {
  id: "py.variable.predict.1",
  type: "predict",
  concept_id: "py.variable",
  version: 1,
  props: {
    code: "age = 20\nage = 21\nprint(age)",
    choices: ["20", "21", "41", "Error"],
    answer: 1,
    why_wrong: {
      "0": "Line 2 overwrites 20 with 21.",
      "2": "There is no addition operator (+) in this code.",
      "3": "This is valid Python — reassigning a variable is allowed.",
    },
  },
  i18n: {
    en: {
      prompt: "What will this code print?",
      hints: [
        "Read the code top to bottom, one line at a time.",
        "Line 2 replaces the value stored in age.",
      ],
      correctFeedback: "Right. age holds 21 because the second line replaced 20.",
      wrongFeedback: "Not yet. Look at line 2. What does = do?",
    },
    te: {
      prompt: "ఈ కోడ్ ఏమి ప్రింట్ చేస్తుంది?",
      hints: [
        "పైనుండి కిందకు ఒక్కో లైన్ చదవండి.",
        "రెండవ లైన్ age లోని పాత విలువను మార్చేస్తుంది.",
      ],
      correctFeedback: "సరిగ్గా చెప్పారు. రెండవ లైన్ 20 ని తీసేసి 21 ని పెట్టింది.",
      wrongFeedback: "ఇంకా కాదు. రెండవ లైన్ చూడండి. = ఏం చేస్తుంది?",
    },
  },
  a11y: {
    label: "Predict the output of reassigning variable age",
    keyboardHint: "Use Tab and Enter to pick an output choice.",
  },
};
