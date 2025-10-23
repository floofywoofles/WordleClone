import inquirer from "inquirer";
import { HiddenWord } from "./src/hiddenWord";

const hiddenWord: HiddenWord = new HiddenWord("hello");
const guesses: string[] = [];

async function isWordInDict(word: string): Promise<boolean> {
    const file: string[] = (await Bun.file("/usr/share/dict/words").text()).split("\n");

    return (file.some((value: string )=> value === word)) ? true : false;
}

while(true){
    console.clear();
    console.log(`Guesses: ${guesses.join(", ")}`);
    if(guesses.includes(hiddenWord.getWord())){
        console.log("You win!");
        break;
    }
    if(guesses.length === 6){
        console.log("You lose!");
        break;
    }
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
                if(guesses.includes(input)) return "You already guessed that word";
                return input.length === 5 ? true : "Invalid guess";
            },
        }
    ])

    console.log(answer.guess, "guess");


    const word: string = answer.guess
    guesses.push(word);

    for(let i = 0; i < word.length; ++i){
        const ch: string = word[i]!;
        const hiddenWordStr: string = hiddenWord.getWord();
        const isCorrectPosition: boolean = ch === hiddenWordStr[i];
        const isInWord: boolean = hiddenWordStr.includes(ch);
        
        if(isCorrectPosition && !hiddenWord.getWordState().correctParts.some((value: any) => value.word === ch && value.index === i)){
            hiddenWord.addCorrect({word: ch, index: i});
        }
        else if(isInWord && !isCorrectPosition && !hiddenWord.getWordState().correctParts.some((value: any) => value.word === ch && value.index === i)){
            if(hiddenWord.getWordState().incorrectParts.some((value: any) => value.word === ch && value.index === i)){
                hiddenWord.removeIncorrect(ch, i);
            }
            if(!hiddenWord.getWordState().partiallyCorrect.some((value: any) => value.word === ch && value.index === i)){
                hiddenWord.addPartiallyCorrect({word: ch, index: i});
            }
        }
        else{
            hiddenWord.addIncorrect({word: ch, index: i});
        }
    }
}
