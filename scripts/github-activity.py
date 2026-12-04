#!/usr/bin/env python3
"""Atualiza lib/github-activity.json com as contribuições do GitHub (precisa do gh logado).
Uso: python3 scripts/github-activity.py moonixt 2022 2026"""
import json, subprocess, sys, datetime
login, y0, y1 = sys.argv[1], int(sys.argv[2]), int(sys.argv[3])
years, heat = [], None
for y in range(y0, y1 + 1):
    q = 'query{viewer{contributionsCollection(from:"%d-01-01T00:00:00Z",to:"%d-12-31T23:59:59Z"){restrictedContributionsCount contributionCalendar{totalContributions weeks{contributionDays{date contributionCount}}}}}}' % (y, y)
    d = json.loads(subprocess.check_output(["gh", "api", "graphql", "-f", "query=" + q]))["data"]["viewer"]["contributionsCollection"]
    years.append({"year": y, "total": d["contributionCalendar"]["totalContributions"], "private": d["restrictedContributionsCount"]})
    if y == y1:
        w = d["contributionCalendar"]["weeks"]
        heat = {"start": w[0]["contributionDays"][0]["date"], "weeks": [[x["contributionCount"] for x in k["contributionDays"]] for k in w]}
repos = json.loads(subprocess.check_output(["gh", "repo", "list", login, "--limit", "1000", "--json", "isPrivate,isFork"]))
repo_stats = {"total": len(repos), "public": sum(not r["isPrivate"] for r in repos), "private": sum(r["isPrivate"] for r in repos), "forks": sum(r["isFork"] for r in repos)}
json.dump({"login": login, "fetched": datetime.date.today().isoformat(), "years": years, "heat": heat, "repos": repo_stats}, open("lib/github-activity.json", "w"))
