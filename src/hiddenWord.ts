import type { Word } from "./types/word";
import type { WordState } from "./types/wordState";

const alphabet: string = "abdefghijklmnopqrstuvwxyz";

export class HiddenWord {
    private word: string;
    private wordState: WordState;

    constructor(word: string){
        this.word = word;
        this.wordState = {
            partiallyCorrect: [],
            correctParts: [],
            incorrectParts: []
        };
    }

    public measureHowCloseLetterIs(letter: string, hiddenWordPosition: number): number {
        return alphabet.indexOf(letter) - alphabet.indexOf(this.word[hiddenWordPosition]!);
    }

    public setState(wordState: WordState): void {
        this.wordState = this.wordState;
    }

    public getWord(): string {
        return this.word;
    }

    public addPartiallyCorrect(word: Word): void {
        this.wordState.partiallyCorrect.push(word);
    }

    public addCorrect(word: Word): void {
        this.wordState.correctParts.push(word);
    }

    public addIncorrect(word: Word): void {
        this.wordState.incorrectParts.push(word);
    }

    public removePartiallyCorrect(letter: string, index: number): void {
        this.wordState.partiallyCorrect = this.wordState.partiallyCorrect.filter((value: {word: string, index: number}) => value.word !== letter && value.index !== index);
    }

    public removeCorrect(letter: string, index: number): void {
        this.wordState.correctParts = this.wordState.correctParts.filter((value: {word: string, index: number}) => value.word !== letter && value.index !== index);
    }
    
    public removeIncorrect(letter: string, index: number): void {
        this.wordState.incorrectParts = this.wordState.incorrectParts.filter((value: {word: string, index: number}) => value.word !== letter && value.index !== index);
    }
    
    public getWordState(): WordState {
        return this.wordState;
    }

    public drawWordState(): void {
        console.log(this.wordState.partiallyCorrect.map((value: {word: string, index: number}) => value.word), "partiallyCorrect");
        console.log(this.wordState.correctParts.map((value: {word: string, index: number}) => value.word), "correctParts");
        console.log(this.wordState.incorrectParts.map((value: {word: string, index: number}) => value.word), "incorrectParts");
    }
}
