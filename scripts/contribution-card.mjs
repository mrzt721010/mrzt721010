import { readFileSync, writeFileSync } from 'node:fs';

// Convert Metrics' HTML labels to native SVG text for consistent image rendering.
function makeCard(source) {
 const calendar=source.match(/<svg\b[^>]*viewBox="0,0 480,270"[^>]*>([\s\S]*?)<\/svg>/);
 if(!calendar)throw Error("Calendar geometry not found");
 const text=source.replace(/<[^>]*>/g," ").replace(/\s+/g," ");
 const current=text.match(/Current streak (\d+) days?/);
 const best=text.match(/Best streak (\d+) days?/);
 const highest=text.match(/Highest in a day at (\d+)/);
 const average=text.match(/Average per day at ~?([\d.]+)/);
 if(!best||!highest||!average)throw Error("Calendar statistics missing");
 let geometry=calendar[1].replaceAll('fill="#ebedf0"','fill="#21262d"');
 return `<svg xmlns="http://www.w3.org/2000/svg" width="480" height="330" viewBox="0 0 480 330" role="img" aria-labelledby="title desc">
<title id="title">GitHub contribution calendar</title>
<desc id="desc">Isometric contribution calendar. Current streak ${current?current[1]:"0"} days; best streak ${best[1]} days; highest daily contributions ${highest[1]}; daily average ${average[1]}.</desc>
<rect width="480" height="330" fill="#0d1117"/>
<g font-family="Segoe UI,Arial,sans-serif" fill="#c9d1d9">
<text x="12" y="25" font-size="16">Contributions calendar</text>
<text x="260" y="60" font-size="14">Contribution streaks</text>
<text x="260" y="80" font-size="13" fill="#b1bac4">Current streak: ${current?current[1]:"0"} days</text>
<text x="260" y="99" font-size="13" fill="#b1bac4">Best streak: ${best[1]} days</text>
<text x="260" y="126" font-size="14">Contributions per day</text>
<text x="260" y="146" font-size="13" fill="#b1bac4">Highest: ${highest[1]}</text>
<text x="260" y="165" font-size="13" fill="#b1bac4">Average: ${average[1]}</text>
</g>
<svg x="0" y="40" width="480" height="270" viewBox="0 0 480 270">${geometry}</svg>
</svg>\n`;
}

const output = makeCard(readFileSync('assets/contributions.svg', 'utf8'));
if (output.includes('<foreignObject')) throw new Error('HTML must not appear in the final SVG');
writeFileSync('assets/contributions-card.svg', output);
