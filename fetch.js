// Saves the data draw.js needs: the last year of contributions (assets/activity.json) and stars with
// the last push of the project repositories (assets/projects.json).
// Needs the GitHub CLI, signed in or GH_TOKEN set. Private contributions only show with a personal token.
const {execFileSync}=require('child_process'),fs=require('fs'),path=require('path');
const gql=(query,vars={})=>JSON.parse(execFileSync('gh',['api','graphql','-f','query='+query,...Object.entries(vars).flatMap(([k,v])=>['-f',k+'='+v])],{encoding:'utf8'})).data.user;
const save=(name,data)=>fs.writeFileSync(path.join(__dirname,'assets',name),JSON.stringify(data)+'\n');
const LOGIN='ZhdankovAlex',REPOS=['job_hunter','rag-from-scratch','web-psql'];

const to=new Date(),from=new Date(to.getTime()-364*864e5);
const cal=gql('query($from:DateTime!,$to:DateTime!){user(login:"'+LOGIN+'"){contributionsCollection(from:$from,to:$to){contributionCalendar{weeks{contributionDays{date contributionCount}}}}}}',{from:from.toISOString(),to:to.toISOString()});
const days=cal.contributionsCollection.contributionCalendar.weeks.flatMap(w=>w.contributionDays);
save('activity.json',Object.fromEntries(days.map(d=>[d.date,d.contributionCount])));

const repos=gql('query{user(login:"'+LOGIN+'"){'+REPOS.map((n,i)=>'r'+i+':repository(name:"'+n+'"){stargazerCount pushedAt}').join(' ')+'}}');
save('projects.json',Object.fromEntries(REPOS.map((n,i)=>[n,{stars:repos['r'+i].stargazerCount,pushed:repos['r'+i].pushedAt}])));
