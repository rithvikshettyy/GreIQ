const fs = require('fs');

// Define meanings for GRE words
const meaningsDictionary = {
  "abound": "to exist in great numbers or amounts",
  "amorphous": "having no definite form or shape",
  "austere": "severe or strict in manner; stern; harsh",
  "belie": "to give a false representation; contradict",
  "capricious": "impulsive and unpredictable",
  "cerebral": "intellectual rather than emotional",
  "congenial": "pleasant and friendly; agreeable",
  "conspicuous": "easily seen or noticed; obvious",
  "cursory": "hasty and superficial",
  "daunting": "seeming difficult to deal with; intimidating",
  "deify": "to make a god of; idolize",
  "didactic": "intended to teach or instruct",
  "disseminate": "to spread or disperse (information, ideas, etc.)",
  "feasible": "capable of being done; practicable",
  "flout": "to openly disregard (a rule, law, convention, etc.)",
  "homogeneous": "of the same kind; uniform",
  "humdrum": "lacking excitement; dull",
  "insipid": "lacking flavor; bland; uninteresting",
  "loquacious": "tending to talk a great deal; talkative",
  "misanthropic": "disliking humankind and avoiding human society",
  "misnomer": "a wrong or inappropriate name or designation",
  "negligent": "failing to take proper care; careless",
  "obsequious": "obedient or attentive in an excessive or servile way",
  "placate": "to make someone less angry or hostile",
  "proclivity": "a tendency to do something; inclination",
  "puerile": "childishly silly and trivial",
  "quixotic": "exceedingly idealistic; unrealistic and impractical",
  "spendthrift": "a person who spends money wastefully",
  "taciturn": "reserved or uncommunicative in speech; saying little",
  "wary": "feeling or showing caution about possible dangers"
  // More meanings will be added here
};

// Read the CSV file
const csvContent = fs.readFileSync('greg_vocab.csv', 'utf-8');
const lines = csvContent.split('\n');

// Initialize groups array
const groups = Array(38).fill().map(() => []);
let currentSection = 0;

// Process each line
for (let i = 2; i < lines.length; i++) {
    const line = lines[i].trim();
    
    // Check if this is a section header line
    if (line.startsWith('Group')) {
        const match = line.match(/Group (\d+)/);
        if (match) {
            currentSection = parseInt(match[1]) - 1;
        }
        continue;
    }
    
    // Skip empty lines and test lines
    if (!line || line.startsWith('Take Test')) {
        continue;
    }

    // Parse the words from the line
    const cells = line.split(',');
    for (let j = 0; j < Math.min(cells.length, 20); j += 2) {
        const word = cells[j].trim();
        if (word && !word.startsWith('Take Test') && !word.startsWith('Group')) {
            const groupNum = currentSection + Math.floor(j / 2);
            if (groupNum < 38) {
                groups[groupNum].push({
                    word,
                    meaning: ''
                });
            }
        }
    }
}

// Create the output
const output = `// GRE Vocabulary Words organized by groups from Greg Mat
export const allGroups = ${JSON.stringify(groups, null, 2)};
`;

// Write to file
fs.writeFileSync('./data/gre_words.js', output);