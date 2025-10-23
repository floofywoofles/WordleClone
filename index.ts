import inquirer from "inquirer";
import { HiddenWord } from "./src/hiddenWord";

const hiddenWord: HiddenWord = new HiddenWord("hello");

async function isWordInDict(word: string): Promise<boolean> {
    const file: string[] = (await Bun.file("/usr/share/dict/words").text()).split("\n");

    return (file.some((value: string )=> value === word)) ? true : false;
}

while(true){
    console.clear();
    hiddenWord.drawWordState();
    const answer = await inquirer.prompt([
        // The error "Parameter 'input' implicitly has an 'any' type." is happening because TypeScript's strict type checking requires all function parameters to have an explicit type unless the type can be inferred. In the inquirer `validate` function, the parameter 'input' doesn't have an explicit type, and TypeScript cannot infer it automatically, so it defaults to 'any', which is not allowed under strict type checking.
        {
            type: "input",
            name: "guess",
            message: "Enter your guess",
            validate: async function (input: string): Promise<true | string> {
                if(input.length === 5) return true;
                if(await isWordInDict(input) && input.length === 5) return true;
                return input.length === 5 ? true : "Invalid guess";
            },
        }
    ])

    console.log(answer.guess, "guess");


    const word: string = answer.guess
    
    for(let i = 0; i < word.length; ++i){
        const ch: string = word[i]!;


        console.log(hiddenWord.measureHowCloseLetterIs(ch, i), "measureHowCloseLetterIs");
        if(hiddenWord.measureHowCloseLetterIs(ch, i) === 2 && hiddenWord.measureHowCloseLetterIs(ch, i) > 0){
            if(hiddenWord.getWordState().incorrectParts.indexOf({word: ch, index: i}) > -1){
                hiddenWord.removeIncorrect(ch, i);
            }
            hiddenWord.addPartiallyCorrect({word: ch, index: i});
        }
        else if(hiddenWord.measureHowCloseLetterIs(ch, i) === 0){
            if(hiddenWord.getWordState().incorrectParts.indexOf({word: ch, index: i}) > -1){
                hiddenWord.removeIncorrect(ch, i);
            }
            if(hiddenWord.getWordState().partiallyCorrect.indexOf({word: ch, index: i}) > -1){
                hiddenWord.removePartiallyCorrect(ch, i);
            }
            hiddenWord.addCorrect({word: ch, index: i});
        }
        else{
            if(hiddenWord.getWordState().partiallyCorrect.indexOf({word: ch, index: i}) > -1){
                hiddenWord.removePartiallyCorrect(ch, i);
            }
            if(hiddenWord.getWordState().correctParts.indexOf({word: ch, index: i}) > -1){
                hiddenWord.removeCorrect(ch, i);
            }
            hiddenWord.addIncorrect({word: ch, index: i});
        }
    }
}
