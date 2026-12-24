const red = "\x1b[38;2;200;40;34m";
const ivory = "\x1b[38;2;241;233;210m";
const reset = "\x1b[0m";

const art = `
${red}                 *
                /|\\
           *---/ | \\---*
              /  |  \\
             /   |   \\
        *---/----+----\\---*
             \\   |   /
              \\  |  /
           *---\\ | /---*
                \\|/
                 *
         /       ${ivory}RED${red}       \\
    _____\\       ${ivory}STAR${red}      /_____
   /      \\______________/      \\
  /   ${ivory}THANK YOU FOR USING REDSTAR${red} \\
 /________________________________\\
             [ 0 0 0 ]
              \\_____/

         ${ivory}01◢◤ nightm@re ◥◣01${reset}
`;

process.stdout.write(`${art}\n`);
