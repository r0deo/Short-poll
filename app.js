const app = require("express")();

const jobs = {};

app.post("/submit", (req, res) => {
    const jobId = `Jobs:${Date.now()}`;
    jobs[jobId] = 0;
    updateJob(jobId, 0);
    res.json({jobId});
});

app.get("/checkStatus", (req, res) => {
    console.log(jobs[req.query.jobId]);
    res.json({ jobStatus: jobs[req.query.jobId] + "%" });
});

app.listen(8080, () => console.log("listening on 8080"));

function updateJob(jobId, prg) {
    jobs[jobId] = prg;
    console.log(`update ${jobId} to ${prg}%`);
    if (prg === 100) return;
    setTimeout(() => updateJob(jobId, prg + 10), 3000);
}