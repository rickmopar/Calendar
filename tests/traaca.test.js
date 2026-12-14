const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const {parseTraacaEvents}=require('../scripts/refresh-events');
test('2027 headings do not inherit December 2026',()=>{
 const events=parseTraacaEvents(fs.readFileSync('raw/traaca-calendar.html','utf8'));
 const chili=events.find(e=>/chili/i.test(e.title));
 assert.ok(events.every(e=>e.endDate>=e.startDate));
 assert.ok(chili);assert.equal(chili.startDate.slice(0,10),'2027-10-02');
 assert.equal(events.filter(e=>/chili/i.test(e.title)&&e.startDate.startsWith('2026')).length,0);
 assert.ok(events.some(e=>e.startDate.startsWith('2026-12-13')));
 assert.ok(events.some(e=>e.startDate.startsWith('2027-01-09')));
});
test('unknown years are not inferred',()=>{
 assert.equal(parseTraacaEvents('<p><b>DECEMBER</b></p><li><b>3 - Chili Cookoff</b></li>').length,0);
});

test('slash-separated Swap Meet dates preserve both days',()=>{
 const events=parseTraacaEvents('<p><b>MARCH 2027</b></p><li>12/13 - TRAACA Swap Meet - (Nansemond/Suffolk Academy)</li>');
 assert.equal(events.length,1);
 assert.equal(events[0].startDate.slice(0,10),'2027-03-12');
 assert.equal(events[0].endDate.slice(0,10),'2027-03-13');
});
