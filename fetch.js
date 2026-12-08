// Saves the last year of contributions to assets/activity.json. Needs the GitHub CLI, signed in or GH_TOKEN set.
const {execFileSync}=require('child_process'),fs=require('fs'),path=require('path');
const to=new Date(),from=new Date(to.getTime()-364*864e5);
const query='query($from:DateTime!,$to:DateTime!){user(login:"ZhdankovAlex"){contributionsCollection(from:$from,to:$to){contributionCalendar{weeks{contributionDays{date contributionCount}}}}}}';
const out=execFileSync('gh',['api','graphql','-f','query='+query,'-f','from='+from.toISOString(),'-f','to='+to.toISOString()],{encoding:'utf8'});
const days=JSON.parse(out).data.user.contributionsCollection.contributionCalendar.weeks.flatMap(w=>w.contributionDays);
fs.writeFileSync(path.join(__dirname,'assets','activity.json'),JSON.stringify(Object.fromEntries(days.map(d=>[d.date,d.contributionCount])))+'\n');
