<a name="top"></a>

<p align="center">
  <img src="assets/banner.png" alt="Aneesh S · Full-Stack Software Engineer" width="100%"/>
</p>

<p align="center">
  <a href="https://www.linkedin.com/in/aneesh-s-3ab00a146/"><strong>LinkedIn ↗</strong></a>
  &nbsp;·&nbsp;
  <a href="https://www.npmjs.com/~lumossparrow"><strong>npm packages ↗</strong></a>
  &nbsp;·&nbsp;
  <a href="https://github.com/white-devil1?tab=repositories"><strong>All repositories ↗</strong></a>
</p>

<p align="center">
  Trivandrum, India · Open to collaboration on Angular and developer-tools projects
</p>

<p align="center">
  <a href="#about">About</a> &nbsp;·&nbsp;
  <a href="#start-here">Start here</a> &nbsp;·&nbsp;
  <a href="#featured">Featured</a> &nbsp;·&nbsp;
  <a href="#all-packages">Packages</a> &nbsp;·&nbsp;
  <a href="#stack">Stack</a> &nbsp;·&nbsp;
  <a href="#github-stats">Stats</a> &nbsp;·&nbsp;
  <a href="#contact">Contact</a>
</p>

## About

I'm **Aneesh S**, a full-stack software engineer with **4+ years** of experience. I work at **Nira Systems**, where I build Angular front ends and .NET services backed by PostgreSQL.

Outside work I build **open-source Angular libraries and developer tools**: small, focused packages that solve one real problem well. My interests are signals, zoneless change detection, performance and developer experience.

## Start here

Each project answers one question developers keep asking.

| Project | The problem it solves |
| --- | --- |
| [ng-zoneless-doctor](https://github.com/white-devil1/ng-zoneless-doctor) | What will break in my Angular app if I remove zone.js, and how do I fix each one? |
| [ngx-signal-toast](https://github.com/white-devil1/ngx-signal-toast-workspace) | How do I show toast messages in a zoneless, SSR app without pulling in extra dependencies? |
| [transla-x](https://www.npmjs.com/package/transla-x) | How do I load translations at runtime with one service, one pipe and one interceptor? |

<a name="featured"></a>

## Featured projects

### [ng-zoneless-doctor ↗](https://github.com/white-devil1/ng-zoneless-doctor)

[![npm](https://img.shields.io/npm/v/ng-zoneless-doctor?color=CB3837&logo=npm)](https://www.npmjs.com/package/ng-zoneless-doctor)
[![downloads](https://img.shields.io/npm/dt/ng-zoneless-doctor?color=2b7489)](https://www.npmjs.com/package/ng-zoneless-doctor)
[![CI](https://github.com/white-devil1/ng-zoneless-doctor/actions/workflows/ci.yml/badge.svg)](https://github.com/white-devil1/ng-zoneless-doctor/actions/workflows/ci.yml)
[![license](https://img.shields.io/npm/l/ng-zoneless-doctor)](https://github.com/white-devil1/ng-zoneless-doctor/blob/main/LICENSE)

**A readiness check for zoneless Angular.** It scans your code and your installed libraries, lists every place that depends on zone.js, and gives a score and a fix for each finding. Works with Angular 2 to the latest version and runs in CI.

```bash
npx ng-zoneless-doctor
```

<p align="center">
  <a href="https://github.com/white-devil1/ng-zoneless-doctor">
    <img width="760" alt="ng-zoneless-doctor report in a terminal" src="assets/ng-zoneless-doctor-report.png"/>
  </a>
</p>

<details>
<summary><strong>What it checks</strong></summary>

- NgZone APIs that stop working without zone.js (`onStable`, `isStable`, `Zone.current`)
- State changed inside `setTimeout`, `subscribe`, event listeners or after `await` that will no longer update the view
- Tests that need zone.js (`fakeAsync`, `tick`, `waitForAsync`)
- Libraries in `node_modules` that still depend on zone.js
- zone.js in `angular.json` polyfills, and `provideZoneChangeDetection()`

**Built with:** TypeScript, TypeScript compiler API, Node.js, Vitest, GitHub Actions with npm provenance.

</details>

### [ngx-signal-toast ↗](https://github.com/white-devil1/ngx-signal-toast-workspace)

[![npm](https://img.shields.io/npm/v/ngx-signal-toast?color=CB3837&logo=npm)](https://www.npmjs.com/package/ngx-signal-toast)
[![downloads](https://img.shields.io/npm/dt/ngx-signal-toast?color=2b7489)](https://www.npmjs.com/package/ngx-signal-toast)
[![stars](https://img.shields.io/github/stars/white-devil1/ngx-signal-toast-workspace?style=flat&logo=github)](https://github.com/white-devil1/ngx-signal-toast-workspace)

Signal-first toast notifications for Angular. Zoneless ready, SSR safe, zero dependencies, easy theming.

```bash
npm install ngx-signal-toast
```

## All packages

This list updates itself every day from npm, so new packages show up here on their own.

<!-- PACKAGES:START -->
| Package | What it does | npm |
|---|---|---|
| [**ng-zoneless-doctor**](https://github.com/white-devil1/ng-zoneless-doctor) | Find what will break before you remove zone.js from your Angular app. Readiness score and a fix for each problem. | [![version](https://img.shields.io/npm/v/ng-zoneless-doctor?color=CB3837&label=&logo=npm)](https://www.npmjs.com/package/ng-zoneless-doctor) [![downloads](https://img.shields.io/npm/dt/ng-zoneless-doctor?color=2b7489&label=downloads)](https://www.npmjs.com/package/ng-zoneless-doctor) |
| [**ngx-signal-toast**](https://github.com/white-devil1/ngx-signal-toast-workspace) | Signal-first toast notifications for Angular. Zoneless ready, SSR safe, zero dependencies. | [![version](https://img.shields.io/npm/v/ngx-signal-toast?color=CB3837&label=&logo=npm)](https://www.npmjs.com/package/ngx-signal-toast) [![downloads](https://img.shields.io/npm/dt/ngx-signal-toast?color=2b7489&label=downloads)](https://www.npmjs.com/package/ngx-signal-toast) |
| [**transla-x**](https://www.npmjs.com/package/transla-x) | Angular translation library: service, pipe and interceptor for loading translations at runtime. | [![version](https://img.shields.io/npm/v/transla-x?color=CB3837&label=&logo=npm)](https://www.npmjs.com/package/transla-x) [![downloads](https://img.shields.io/npm/dt/transla-x?color=2b7489&label=downloads)](https://www.npmjs.com/package/transla-x) |

<sub>Updated automatically from [npm](https://www.npmjs.com/~lumossparrow).</sub>
<!-- PACKAGES:END -->

<details>
<summary><strong>Other projects</strong></summary>

| Project | What it does |
| --- | --- |
| [LumiFlow](https://github.com/white-devil1/LumiFlow) | Web app that turns image collections into clean, shareable PDF documents |
| [angular-routemaster](https://github.com/white-devil1/angular-routemaster) | Hands-on tutorial for Angular routing, navigation and lazy loading |

</details>

## Stack

![Angular](https://img.shields.io/badge/Angular-DD0031?style=for-the-badge&logo=angular&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![RxJS](https://img.shields.io/badge/RxJS-B7178C?style=for-the-badge&logo=reactivex&logoColor=white)
![C#](https://img.shields.io/badge/C%23-512BD4?style=for-the-badge&logo=dotnet&logoColor=white)
![.NET](https://img.shields.io/badge/.NET-512BD4?style=for-the-badge&logo=dotnet&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-4169E1?style=for-the-badge&logo=postgresql&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-5FA04E?style=for-the-badge&logo=nodedotjs&logoColor=white)

<details>
<summary><strong>Full stack in text</strong></summary>

**Frontend**
Angular, TypeScript, JavaScript, RxJS, Signals, HTML, CSS, Bootstrap.

**Backend**
C#, .NET, REST APIs, PostgreSQL, microservices.

**Also**
Salesforce (LWC, Apex, SOQL), Git, GitHub Actions, Postman, VS Code.

</details>

## GitHub stats

<p align="center">
  <img height="170" src="https://github-readme-stats.vercel.app/api?username=white-devil1&show_icons=true&theme=tokyonight&bg_color=141E30&hide_border=true&border_radius=8&count_private=true&include_all_commits=true&rank_icon=percentile" alt="GitHub stats"/>
  <img height="170" src="https://streak-stats.demolab.com?user=white-devil1&theme=tokyonight&background=141E30&ring=7aa2f7&fire=DD0031&hide_border=true&border_radius=8" alt="GitHub streak"/>
</p>

<p align="center">
  <img height="150" src="https://github-readme-stats.vercel.app/api/top-langs/?username=white-devil1&layout=donut-vertical&theme=tokyonight&bg_color=141E30&hide_border=true&border_radius=8&langs_count=6&exclude_repo=white-devil1" alt="Top languages"/>
</p>

---

<a name="contact"></a>

## Let's connect

Want to collaborate on an Angular library, report an idea, or talk about developer tools? Say hi.

[![LinkedIn](https://img.shields.io/badge/LinkedIn-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/aneesh-s-3ab00a146/)
[![npm](https://img.shields.io/badge/npm-CB3837?style=for-the-badge&logo=npm&logoColor=white)](https://www.npmjs.com/~lumossparrow)

<p align="center">
  <a href="#top">Back to top ↑</a>
</p>
