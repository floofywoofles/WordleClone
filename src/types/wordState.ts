import type { Word } from "./word";

export type WordState = {
    partiallyCorrect: Word[],
    correctParts: Word[],
    incorrectParts: Word[]
};
