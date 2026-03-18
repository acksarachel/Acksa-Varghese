import {ChangeDetectionStrategy, Component} from '@angular/core';
import {MatIconModule} from '@angular/material/icon';

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: 'app-root',
  imports: [MatIconModule],
  template: `
    <div class="min-h-screen bg-zinc-50 font-sans text-zinc-900 selection:bg-indigo-100 selection:text-indigo-900">
      <!-- Header / Hero -->
      <header class="bg-white border-b border-zinc-200 pt-20 pb-16 px-6 md:px-12">
        <div class="max-w-5xl mx-auto">
          <h1 class="text-4xl md:text-6xl font-bold tracking-tight text-zinc-900">Acksa Varghese</h1>
          <h2 class="text-xl md:text-2xl font-medium text-indigo-600 mt-3">Senior Frontend Developer (Angular)</h2>
          <p class="mt-6 text-lg text-zinc-600 max-w-3xl leading-relaxed">
            Senior Angular Developer with 4+ years of experience at LogicPlum. Skilled in Angular (v12+), TypeScript, RxJS, REST APIs, and component-based architecture. Experienced in developing scalable frontend applications, optimizing performance, and collaborating with cross-functional teams in enterprise environments.
          </p>
          
          <div class="mt-8 flex flex-wrap gap-4 text-sm text-zinc-600">
            <a href="mailto:acksarachel@gmail.com" class="flex items-center gap-2 hover:text-indigo-600 transition-colors">
              <mat-icon class="text-[20px] w-[20px] h-[20px]">email</mat-icon>
              acksarachel&#64;gmail.com
            </a>
            <span class="flex items-center gap-2">
              <mat-icon class="text-[20px] w-[20px] h-[20px]">phone</mat-icon>
              9447849241
            </span>
            <a href="https://linkedin.com/in/acksa-varghese" target="_blank" class="flex items-center gap-2 hover:text-indigo-600 transition-colors">
              <mat-icon class="text-[20px] w-[20px] h-[20px]">link</mat-icon>
              linkedin.com/in/acksa-varghese
            </a>
            <span class="flex items-center gap-2">
              <mat-icon class="text-[20px] w-[20px] h-[20px]">location_on</mat-icon>
              Aluva, Kerala
            </span>
          </div>
        </div>
      </header>

      <main class="max-w-5xl mx-auto px-6 md:px-12 py-16 space-y-24">
        
        <!-- Experience Section -->
        <section>
          <div class="flex items-center gap-3 mb-10">
            <div class="w-10 h-10 rounded-lg bg-indigo-100 text-indigo-600 flex items-center justify-center">
              <mat-icon>work</mat-icon>
            </div>
            <h3 class="text-2xl font-bold text-zinc-900">Work Experience</h3>
          </div>
          
          <div class="space-y-12 border-l-2 border-zinc-200 ml-5 pl-8 relative">
            
            <!-- Job 1 -->
            <div class="relative">
              <div class="absolute -left-[41px] top-1 w-5 h-5 rounded-full border-4 border-zinc-50 bg-indigo-600"></div>
              <div class="flex flex-col md:flex-row md:items-center justify-between gap-2 mb-4">
                <div>
                  <h4 class="text-xl font-bold text-zinc-900">Senior Frontend Developer</h4>
                  <div class="text-lg font-medium text-zinc-700">LogicPlum</div>
                </div>
                <div class="inline-flex items-center rounded-full bg-zinc-100 px-3 py-1 text-sm font-medium text-zinc-800">
                  Nov 2024 - Present
                </div>
              </div>
              <ul class="list-disc list-outside ml-5 space-y-2 text-zinc-600">
                <li>Developed and maintained logic-heavy, data-driven Angular applications (12+ / 19) for enterprise clients.</li>
                <li>Built and optimized WebSocket-based real-time dashboards and notification systems for live monitoring features.</li>
                <li>Designed and implemented custom reusable components to improve development speed and code consistency.</li>
                <li>Optimized application performance and managed complex asynchronous data flows.</li>
                <li>Delivered frontend solutions across 15+ Angular projects, ranging from internal tools to enterprise-scale, logic-heavy applications.</li>
                <li>Collaborated with backend engineers, product managers, and QA teams in Agile/Scrum environments to deliver features on time.</li>
              </ul>
            </div>

            <!-- Job 2 -->
            <div class="relative">
              <div class="absolute -left-[41px] top-1 w-5 h-5 rounded-full border-4 border-zinc-50 bg-zinc-300"></div>
              <div class="flex flex-col md:flex-row md:items-center justify-between gap-2 mb-4">
                <div>
                  <h4 class="text-xl font-bold text-zinc-900">Frontend Developer</h4>
                  <div class="text-lg font-medium text-zinc-700">LogicPlum</div>
                </div>
                <div class="inline-flex items-center rounded-full bg-zinc-100 px-3 py-1 text-sm font-medium text-zinc-800">
                  July 2022 - Nov 2024
                </div>
              </div>
              <ul class="list-disc list-outside ml-5 space-y-2 text-zinc-600">
                <li>Developed and maintained scalable Angular applications with a focus on clean architecture and performance.</li>
                <li>Collaborated with backend and QA teams to deliver production-ready features on schedule.</li>
                <li>Recognized as part of the Top Performing Team (Q1 & Q2 2023) for consistent delivery and quality.</li>
                <li>Collaborated with designers to translate Figma/UI designs into pixel-perfect responsive interfaces.</li>
                <li>Assisted in deploying applications and fixing post-deployment issues.</li>
              </ul>
            </div>

            <!-- Job 3 -->
            <div class="relative">
              <div class="absolute -left-[41px] top-1 w-5 h-5 rounded-full border-4 border-zinc-50 bg-zinc-300"></div>
              <div class="flex flex-col md:flex-row md:items-center justify-between gap-2 mb-4">
                <div>
                  <h4 class="text-xl font-bold text-zinc-900">Junior Frontend Developer</h4>
                  <div class="text-lg font-medium text-zinc-700">LogicPlum</div>
                </div>
                <div class="inline-flex items-center rounded-full bg-zinc-100 px-3 py-1 text-sm font-medium text-zinc-800">
                  July 2021 - July 2022
                </div>
              </div>
              <ul class="list-disc list-outside ml-5 space-y-2 text-zinc-600">
                <li>Assisted in building UI components and implementing business logic in Angular applications.</li>
                <li>Fixed bugs, improved UI responsiveness, and supported feature enhancements.</li>
                <li>Assisted senior developers in building new features and refactoring legacy code.</li>
                <li>Performed unit testing and debugging to improve code quality.</li>
              </ul>
            </div>

            <!-- Job 4 -->
            <div class="relative">
              <div class="absolute -left-[41px] top-1 w-5 h-5 rounded-full border-4 border-zinc-50 bg-zinc-300"></div>
              <div class="flex flex-col md:flex-row md:items-center justify-between gap-2 mb-4">
                <div>
                  <h4 class="text-xl font-bold text-zinc-900">Frontend Developer Intern</h4>
                  <div class="text-lg font-medium text-zinc-700">LogicPlum</div>
                </div>
                <div class="inline-flex items-center rounded-full bg-zinc-100 px-3 py-1 text-sm font-medium text-zinc-800">
                  May 2021 - June 2021
                </div>
              </div>
              <ul class="list-disc list-outside ml-5 space-y-2 text-zinc-600">
                <li>Gained hands-on experience with Angular fundamentals, UI development, and version control workflows.</li>
              </ul>
            </div>

          </div>
        </section>

        <!-- Skills Section -->
        <section>
          <div class="flex items-center gap-3 mb-10">
            <div class="w-10 h-10 rounded-lg bg-indigo-100 text-indigo-600 flex items-center justify-center">
              <mat-icon>code</mat-icon>
            </div>
            <h3 class="text-2xl font-bold text-zinc-900">Core Technical Skills</h3>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <!-- Skill Category -->
            <div class="bg-white rounded-2xl p-6 shadow-sm border border-zinc-200">
              <h4 class="font-bold text-zinc-900 mb-4 flex items-center gap-2">
                <mat-icon class="text-indigo-500 text-[20px] w-[20px] h-[20px]">language</mat-icon>
                Frameworks & Languages
              </h4>
              <div class="flex flex-wrap gap-2">
                <span class="px-3 py-1 bg-zinc-100 text-zinc-700 rounded-lg text-sm font-medium">Angular (v12-20)</span>
                <span class="px-3 py-1 bg-zinc-100 text-zinc-700 rounded-lg text-sm font-medium">TypeScript</span>
                <span class="px-3 py-1 bg-zinc-100 text-zinc-700 rounded-lg text-sm font-medium">JavaScript (ES6+)</span>
                <span class="px-3 py-1 bg-zinc-100 text-zinc-700 rounded-lg text-sm font-medium">HTML5</span>
                <span class="px-3 py-1 bg-zinc-100 text-zinc-700 rounded-lg text-sm font-medium">CSS3</span>
                <span class="px-3 py-1 bg-zinc-100 text-zinc-700 rounded-lg text-sm font-medium">SCSS</span>
              </div>
            </div>

            <!-- Skill Category -->
            <div class="bg-white rounded-2xl p-6 shadow-sm border border-zinc-200">
              <h4 class="font-bold text-zinc-900 mb-4 flex items-center gap-2">
                <mat-icon class="text-indigo-500 text-[20px] w-[20px] h-[20px]">architecture</mat-icon>
                Angular Core
              </h4>
              <div class="flex flex-wrap gap-2">
                <span class="px-3 py-1 bg-zinc-100 text-zinc-700 rounded-lg text-sm font-medium">Standalone Components</span>
                <span class="px-3 py-1 bg-zinc-100 text-zinc-700 rounded-lg text-sm font-medium">Signals</span>
                <span class="px-3 py-1 bg-zinc-100 text-zinc-700 rounded-lg text-sm font-medium">Dependency Injection</span>
                <span class="px-3 py-1 bg-zinc-100 text-zinc-700 rounded-lg text-sm font-medium">Lazy Loading</span>
                <span class="px-3 py-1 bg-zinc-100 text-zinc-700 rounded-lg text-sm font-medium">Routing & Guards</span>
              </div>
            </div>

            <!-- Skill Category -->
            <div class="bg-white rounded-2xl p-6 shadow-sm border border-zinc-200">
              <h4 class="font-bold text-zinc-900 mb-4 flex items-center gap-2">
                <mat-icon class="text-indigo-500 text-[20px] w-[20px] h-[20px]">sync_alt</mat-icon>
                State & Data
              </h4>
              <div class="flex flex-wrap gap-2">
                <span class="px-3 py-1 bg-zinc-100 text-zinc-700 rounded-lg text-sm font-medium">RxJS</span>
                <span class="px-3 py-1 bg-zinc-100 text-zinc-700 rounded-lg text-sm font-medium">Observables</span>
                <span class="px-3 py-1 bg-zinc-100 text-zinc-700 rounded-lg text-sm font-medium">WebSockets</span>
                <span class="px-3 py-1 bg-zinc-100 text-zinc-700 rounded-lg text-sm font-medium">REST APIs</span>
                <span class="px-3 py-1 bg-zinc-100 text-zinc-700 rounded-lg text-sm font-medium">JWT</span>
              </div>
            </div>

            <!-- Skill Category -->
            <div class="bg-white rounded-2xl p-6 shadow-sm border border-zinc-200">
              <h4 class="font-bold text-zinc-900 mb-4 flex items-center gap-2">
                <mat-icon class="text-indigo-500 text-[20px] w-[20px] h-[20px]">palette</mat-icon>
                UI & Styling
              </h4>
              <div class="flex flex-wrap gap-2">
                <span class="px-3 py-1 bg-zinc-100 text-zinc-700 rounded-lg text-sm font-medium">Tailwind CSS</span>
                <span class="px-3 py-1 bg-zinc-100 text-zinc-700 rounded-lg text-sm font-medium">Angular Material</span>
                <span class="px-3 py-1 bg-zinc-100 text-zinc-700 rounded-lg text-sm font-medium">PrimeNG</span>
                <span class="px-3 py-1 bg-zinc-100 text-zinc-700 rounded-lg text-sm font-medium">Bootstrap</span>
              </div>
            </div>

            <!-- Skill Category -->
            <div class="bg-white rounded-2xl p-6 shadow-sm border border-zinc-200">
              <h4 class="font-bold text-zinc-900 mb-4 flex items-center gap-2">
                <mat-icon class="text-indigo-500 text-[20px] w-[20px] h-[20px]">bar_chart</mat-icon>
                Data Visualization
              </h4>
              <div class="flex flex-wrap gap-2">
                <span class="px-3 py-1 bg-zinc-100 text-zinc-700 rounded-lg text-sm font-medium">Highcharts</span>
                <span class="px-3 py-1 bg-zinc-100 text-zinc-700 rounded-lg text-sm font-medium">ApexCharts</span>
                <span class="px-3 py-1 bg-zinc-100 text-zinc-700 rounded-lg text-sm font-medium">D3 Graphs</span>
                <span class="px-3 py-1 bg-zinc-100 text-zinc-700 rounded-lg text-sm font-medium">Google Maps</span>
              </div>
            </div>

            <!-- Skill Category -->
            <div class="bg-white rounded-2xl p-6 shadow-sm border border-zinc-200">
              <h4 class="font-bold text-zinc-900 mb-4 flex items-center gap-2">
                <mat-icon class="text-indigo-500 text-[20px] w-[20px] h-[20px]">build</mat-icon>
                Tools & Testing
              </h4>
              <div class="flex flex-wrap gap-2">
                <span class="px-3 py-1 bg-zinc-100 text-zinc-700 rounded-lg text-sm font-medium">Git / GitHub</span>
                <span class="px-3 py-1 bg-zinc-100 text-zinc-700 rounded-lg text-sm font-medium">Jasmine</span>
                <span class="px-3 py-1 bg-zinc-100 text-zinc-700 rounded-lg text-sm font-medium">Karma</span>
                <span class="px-3 py-1 bg-zinc-100 text-zinc-700 rounded-lg text-sm font-medium">CI/CD</span>
                <span class="px-3 py-1 bg-zinc-100 text-zinc-700 rounded-lg text-sm font-medium">Agile Scrum</span>
              </div>
            </div>
          </div>
        </section>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-12">
          <!-- Education & Internships -->
          <section>
            <div class="flex items-center gap-3 mb-8">
              <div class="w-10 h-10 rounded-lg bg-indigo-100 text-indigo-600 flex items-center justify-center">
                <mat-icon>school</mat-icon>
              </div>
              <h3 class="text-2xl font-bold text-zinc-900">Education & Internships</h3>
            </div>
            
            <div class="space-y-6">
              <div class="bg-white rounded-2xl p-6 shadow-sm border border-zinc-200">
                <div class="flex justify-between items-start mb-2">
                  <h4 class="font-bold text-zinc-900">BTech Computer Science</h4>
                  <span class="text-sm font-medium text-zinc-500">2016 - 2020</span>
                </div>
                <p class="text-zinc-600 mb-2">Nehru College of Engineering and Research Centre</p>
                <div class="inline-flex items-center rounded-md bg-green-50 px-2 py-1 text-xs font-medium text-green-700 ring-1 ring-inset ring-green-600/20">
                  7.85 CGPA
                </div>
              </div>

              <div class="bg-white rounded-2xl p-6 shadow-sm border border-zinc-200">
                <div class="flex justify-between items-start mb-2">
                  <h4 class="font-bold text-zinc-900">MEAN Stack Developer Intern</h4>
                  <span class="text-sm font-medium text-zinc-500">4 months</span>
                </div>
                <p class="text-zinc-600 mb-3">Luminar Technolab</p>
                <ul class="list-disc list-inside text-sm text-zinc-600 space-y-1">
                  <li>Worked on full-stack development using MongoDB, Express, Angular, and Node.js.</li>
                  <li>Built REST APIs and integrated frontend components with backend services.</li>
                </ul>
              </div>
            </div>
          </section>

          <!-- Awards -->
          <section>
            <div class="flex items-center gap-3 mb-8">
              <div class="w-10 h-10 rounded-lg bg-indigo-100 text-indigo-600 flex items-center justify-center">
                <mat-icon>emoji_events</mat-icon>
              </div>
              <h3 class="text-2xl font-bold text-zinc-900">Awards & Recognition</h3>
            </div>
            
            <div class="bg-white rounded-2xl p-6 shadow-sm border border-zinc-200 space-y-4">
              <div class="flex items-start gap-3">
                <mat-icon class="text-yellow-500 mt-0.5">star</mat-icon>
                <div>
                  <h4 class="font-bold text-zinc-900">Best Performing Team Award</h4>
                  <p class="text-sm text-zinc-500">Q1 2023</p>
                </div>
              </div>
              <div class="flex items-start gap-3">
                <mat-icon class="text-yellow-500 mt-0.5">star</mat-icon>
                <div>
                  <h4 class="font-bold text-zinc-900">Best Performing Team Award</h4>
                  <p class="text-sm text-zinc-500">Q2 2023</p>
                </div>
              </div>
              <div class="flex items-start gap-3">
                <mat-icon class="text-indigo-500 mt-0.5">favorite</mat-icon>
                <div>
                  <h4 class="font-bold text-zinc-900">Ambassador of Kindness</h4>
                  <p class="text-sm text-zinc-500">2023</p>
                </div>
              </div>
            </div>
          </section>
        </div>

      </main>
      
      <footer class="bg-zinc-900 text-zinc-400 py-8 text-center text-sm mt-12">
        <p>© 2026 Acksa Varghese. Built with Angular & Tailwind CSS.</p>
      </footer>
    </div>
  `,
})
export class App {}
