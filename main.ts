// main.ts — "Charges Fast" CLI
// Prints a one-line roast of the gadget we all carry around.
// Flags: --shout (uppercase the line), --help (usage to stderr, exit 0).

const LINE =
  "My phone dies at four, lags at noon, and costs more than my first car — the only thing it charges fast is my credit card.";

function renderLine(shout: boolean): string {
  return shout ? LINE.toUpperCase() : LINE;
}

function parseFlags(argv: string[]): { shout: boolean; help: boolean; unknown: string[] } {
  const flags = { shout: false, help: false, unknown: [] as string[] };
  for (const arg of argv) {
    if (arg === "--shout") flags.shout = true;
    else if (arg === "--help" || arg === "-h") flags.help = true;
    else if (arg.startsWith("-")) flags.unknown.push(arg);
  }
  return flags;
}

function usage(): void {
  console.error("Usage: node main.ts [--shout] [--help]");
}

function main(): void {
  const flags = parseFlags(process.argv.slice(2));
  if (flags.help) {
    usage();
    process.exit(0);
  }
  for (const arg of flags.unknown) {
    console.error(`warning: ignoring unknown flag ${arg}`);
  }
  console.log(renderLine(flags.shout));
}

main();
