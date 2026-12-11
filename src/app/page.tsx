import {
  ArrowDownRight,
  Award,
  Calendar,
  Cpu,
  Download,
  ExternalLink,
  Gamepad2,
  GraduationCap,
  MapPin,
  Rocket,
  Sparkles,
  Terminal,
  Zap,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import ProjectsSection from "@/components/ProjectsSection";
import ContactSection from "@/components/ContactSection";
import GitHubIcon from "@/components/GitHubIcon";
import LinkedInIcon from "@/components/LinkedInIcon";
import { CERTIFICATES, MARQUEE_ITEMS, PROFILE, SKILL_GROUPS } from "@/data/portfolio";

export default function Home() {
  return (
    <div id="top" className="min-h-screen">
      <Navbar />

      {/* HERO SECTION */}
      <main>
        <section className="mx-auto max-w-6xl px-4 pb-16 pt-12 sm:pt-16">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full border-2 border-[#111118] bg-[#FFD426] px-4 py-1.5 font-mono text-xs font-bold uppercase tracking-wider shadow-[3px_3px_0px_#111118]">
                <span className="h-2.5 w-2.5 rounded-full bg-[#FF3B8D]" />
                {PROFILE.statusBadge}
              </div>

              <h1 className="mt-6 font-display text-5xl font-bold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl">
                Hey, I&apos;m{" "}
                <span className="relative inline-block rounded-2xl border-2 border-[#111118] bg-[#C8FF00] px-3 py-0.5 shadow-[4px_4px_0px_#111118]">
                  {PROFILE.firstName}
                </span>{" "}
                Arderne.
              </h1>

              <p className="mt-6 max-w-2xl font-display text-2xl font-semibold leading-snug text-[#222230] sm:text-3xl">
                I build{" "}
                <span className="underline decoration-[#FF3B8D] decoration-4 underline-offset-4">
                  full-stack web apps
                </span>
                ,{" "}
                <span className="underline decoration-[#2D5BFF] decoration-4 underline-offset-4">
                  smart IoT dashboards
                </span>{" "}
                &amp;{" "}
                <span className="underline decoration-[#FF5C35] decoration-4 underline-offset-4">
                  Godot games
                </span>
                .
              </p>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-[#454555] sm:text-lg">
                {PROFILE.bio}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <a
                  href="#projects"
                  className="brutal-btn inline-flex items-center gap-2 rounded-2xl bg-[#2D5BFF] px-6 py-3.5 text-base font-bold text-white"
                >
                  Explore Projects
                  <ArrowDownRight className="h-5 w-5" />
                </a>

                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noreferrer"
                  className="brutal-btn inline-flex items-center gap-2 rounded-2xl bg-white px-5 py-3.5 text-base font-bold text-[#111118]"
                >
                  <GitHubIcon className="h-5 w-5" />
                  GitHub
                </a>

                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="brutal-btn inline-flex items-center gap-2 rounded-2xl bg-[#FFD426] px-5 py-3.5 text-base font-bold text-[#111118]"
                >
                  <LinkedInIcon className="h-5 w-5" />
                  LinkedIn
                </a>
              </div>
            </div>

            {/* PLAYFUL DEVELOPER PROFILE CARD */}
            <div className="lg:col-span-5">
              <div className="relative">
                <div className="animate-float absolute -right-2 -top-6 z-10 hidden rounded-2xl border-2 border-[#111118] bg-[#FF3B8D] px-3.5 py-2 font-mono text-xs font-bold text-white shadow-[4px_4px_0px_#111118] sm:block">
                  Lake.dev
                </div>

                <div className="brutal-card overflow-hidden rounded-[2rem] bg-white">
                  <div className="flex items-center justify-between border-b-2 border-[#111118] bg-[#111118] px-5 py-3 text-white">
                    <div className="flex items-center gap-2">
                      <span className="h-3 w-3 rounded-full bg-[#FF5C35]" />
                      <span className="h-3 w-3 rounded-full bg-[#FFD426]" />
                      <span className="h-3 w-3 rounded-full bg-[#C8FF00]" />
                    </div>
                    <span className="flex items-center gap-1.5 font-mono text-xs text-white/80">
                      <Terminal className="h-3.5 w-3.5" />
                      lake.profile.ts
                    </span>
                  </div>

                  <div className="space-y-4 p-6 font-mono text-sm">
                    <div className="rounded-2xl border-2 border-[#111118] bg-[#FFFBF0] p-4 leading-relaxed">
                      <p className="text-[#8B5CF6]">
                        const <span className="font-bold text-[#111118]">lake</span> = {"{"}
                      </p>
                      <p className="pl-4">
                        school:{" "}
                        <span className="font-bold text-[#2D5BFF]">
                          &quot;{PROFILE.school}&quot;
                        </span>
                        ,
                      </p>
                      <p className="pl-4">
                        role:{" "}
                        <span className="font-bold text-[#FF3B8D]">
                          &quot;Software Dev&quot;
                        </span>
                        ,
                      </p>
                      <p className="pl-4">
                        loves:{" "}
                        <span className="font-bold text-[#FF5C35]">
                          [&quot;Web&quot;, &quot;Godot&quot;, &quot;IoT&quot;, &quot;AI&quot;]
                        </span>
                        ,
                      </p>
                      <p className="pl-4">
                        coffeePowered:{" "}
                        <span className="font-bold text-[#111118]">true</span>
                      </p>
                      <p className="text-[#8B5CF6]">{"};"}</p>
                    </div>

                    <div className="grid grid-cols-2 gap-3 font-sans">
                      <div className="rounded-2xl border-2 border-[#111118] bg-[#C8FF00] p-3.5">
                        <div className="font-display text-2xl font-bold">5+</div>
                        <div className="text-xs font-bold text-[#111118]/80">
                          Active Projects
                        </div>
                      </div>
                      <div className="rounded-2xl border-2 border-[#111118] bg-[#FFD426] p-3.5">
                        <div className="font-display text-2xl font-bold">Multi</div>
                        <div className="text-xs font-bold text-[#111118]/80">
                          TS • C# • Godot • Py
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* COLORFUL MARQUEE STRIP */}
        <div className="overflow-hidden border-y-[2.5px] border-[#111118] bg-[#111118] py-3.5 text-white">
          <div className="animate-marquee flex items-center gap-6">
            {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
              <div
                key={`${item}-${idx}`}
                className="flex items-center gap-6 font-display text-base font-bold tracking-wider"
              >
                <span
                  className={
                    idx % 4 === 0
                      ? "text-[#C8FF00]"
                      : idx % 4 === 1
                        ? "text-[#FFD426]"
                        : idx % 4 === 2
                          ? "text-[#FF3B8D]"
                          : "text-white"
                  }
                >
                  {item}
                </span>
                <Sparkles className="h-4 w-4 text-[#FF5C35]" />
              </div>
            ))}
          </div>
        </div>

        {/* INTERACTIVE PROJECTS SECTION */}
        <ProjectsSection />

        {/* ABOUT BENTO GRID */}
        <section id="about" className="mx-auto max-w-6xl px-4 py-12">
          <div className="mb-10">
            <span className="inline-flex items-center gap-2 rounded-full border-2 border-[#111118] bg-[#FF3B8D] px-4 py-1 font-mono text-xs font-bold uppercase tracking-wider text-white shadow-[3px_3px_0px_#111118]">
              <Rocket className="h-3.5 w-3.5" />
              About Me
            </span>
            <h2 className="mt-4 font-display text-4xl font-bold tracking-tight sm:text-5xl">
              Curious Builder Across Stacks
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-12">
            <div className="brutal-card rounded-3xl bg-white p-7 md:col-span-7">
              <h3 className="font-display text-2xl font-bold">
                From web dashboards to procedural worlds
              </h3>
              <p className="mt-4 text-base leading-relaxed text-[#3A3A48]">
                I study Software Development at{" "}
                <strong className="text-[#111118]">{PROFILE.school}</strong> in
                the Netherlands. I enjoy exploring the full spectrum of software
                engineering — whether that&apos;s parsing PDF statements in Node &amp;
                React, monitoring energy-loss telemetry over MQTT, crafting C#
                solutions in Visual Studio, or generating random 2D game worlds
                in Godot.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <span className="inline-flex items-center gap-1.5 rounded-xl border-2 border-[#111118] bg-[#FFFBF0] px-3.5 py-2 text-sm font-bold">
                  <GraduationCap className="h-4 w-4 text-[#2D5BFF]" />
                  {PROFILE.school}
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-xl border-2 border-[#111118] bg-[#FFFBF0] px-3.5 py-2 text-sm font-bold">
                  <MapPin className="h-4 w-4 text-[#FF5C35]" />
                  {PROFILE.location}
                </span>
              </div>
            </div>

            <div className="brutal-card flex flex-col justify-between rounded-3xl bg-[#8B5CF6] p-7 text-white md:col-span-5">
              <div>
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border-2 border-[#111118] bg-[#FFD426] text-[#111118] shadow-[3px_3px_0px_#111118]">
                  <Zap className="h-6 w-6" />
                </div>
                <h3 className="mt-5 font-display text-2xl font-bold">
                  What excites me most
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-white/90">
                  Turning messy real-world ideas into interactive software you
                  can actually click, play, or monitor — and experimenting with
                  local AI tools &amp; automation along the way.
                </p>
              </div>
              <div className="mt-6 flex items-center gap-3">
                <span className="inline-flex items-center gap-1.5 rounded-xl border-2 border-[#111118] bg-white px-3 py-1.5 text-xs font-bold text-[#111118]">
                  <Gamepad2 className="h-4 w-4 text-[#FF3B8D]" />
                  Indie Games
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-xl border-2 border-[#111118] bg-white px-3 py-1.5 text-xs font-bold text-[#111118]">
                  <Cpu className="h-4 w-4 text-[#2D5BFF]" />
                  Smart IoT
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* CERTIFICATES & ACHIEVEMENTS */}
        <section id="certificates" className="mx-auto max-w-6xl px-4 py-12">
          <div className="mb-8">
            <span className="inline-flex items-center gap-2 rounded-full border-2 border-[#111118] bg-[#C8FF00] px-4 py-1 font-mono text-xs font-bold uppercase tracking-wider shadow-[3px_3px_0px_#111118]">
              <Award className="h-3.5 w-3.5" />
              Certificates &amp; Recognition
            </span>
            <h2 className="mt-4 font-display text-4xl font-bold tracking-tight sm:text-5xl">
              Verified Achievements
            </h2>
          </div>

          <div className="space-y-6">
            {CERTIFICATES.map((cert) => (
              <div
                key={cert.id}
                className="brutal-card brutal-card-hover overflow-hidden rounded-3xl bg-white"
              >
                <div className="grid md:grid-cols-12">
                  <div
                    className="flex flex-col justify-between border-b-2 border-[#111118] p-7 md:col-span-4 md:border-b-0 md:border-r-2"
                    style={{ backgroundColor: cert.accent }}
                  >
                    <div>
                      <div className="inline-flex h-14 w-14 items-center justify-center rounded-2xl border-2 border-[#111118] bg-white text-[#111118] shadow-[4px_4px_0px_#111118]">
                        <Award className="h-7 w-7 text-[#FF3B8D]" />
                      </div>
                      <div className="mt-5 inline-block rounded-lg border-2 border-[#111118] bg-white px-3 py-1 font-mono text-xs font-bold uppercase tracking-wide">
                        {cert.badge}
                      </div>
                    </div>

                    <div className="mt-6 space-y-1.5 font-mono text-xs font-bold text-[#111118]">
                      <div className="flex items-center gap-2">
                        <Calendar className="h-4 w-4" />
                        <span>{cert.date}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <GraduationCap className="h-4 w-4" />
                        <span>{cert.institution}</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-col justify-between p-7 md:col-span-8">
                    <div>
                      <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#2D5BFF]">
                        Issued by {cert.issuer}
                      </p>
                      <h3 className="mt-2 font-display text-2xl font-bold sm:text-3xl">
                        {cert.title}
                      </h3>
                      <p className="mt-3 text-base leading-relaxed text-[#3A3A48]">
                        {cert.description}
                      </p>
                    </div>

                    <div className="mt-6 flex flex-wrap gap-3">
                      <a
                        href={cert.pdfPath}
                        target="_blank"
                        rel="noreferrer"
                        className="brutal-btn inline-flex items-center gap-2 rounded-xl bg-[#2D5BFF] px-5 py-2.5 text-sm font-bold text-white"
                      >
                        <ExternalLink className="h-4 w-4" />
                        View Certificate (PDF)
                      </a>
                      <a
                        href={cert.pdfPath}
                        download
                        className="brutal-btn inline-flex items-center gap-2 rounded-xl bg-[#C8FF00] px-5 py-2.5 text-sm font-bold text-[#111118]"
                      >
                        <Download className="h-4 w-4" />
                        Download PDF
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* SKILLS MATRIX */}
        <section id="skills" className="mx-auto max-w-6xl px-4 py-12">
          <div className="mb-8">
            <span className="inline-flex items-center gap-2 rounded-full border-2 border-[#111118] bg-[#FFD426] px-4 py-1 font-mono text-xs font-bold uppercase tracking-wider shadow-[3px_3px_0px_#111118]">
              Toolbox
            </span>
            <h2 className="mt-4 font-display text-4xl font-bold tracking-tight sm:text-5xl">
              Tech I Work With
            </h2>
          </div>

          <div className="grid gap-6 sm:grid-cols-2">
            {SKILL_GROUPS.map((group) => (
              <div
                key={group.title}
                className={`brutal-card overflow-hidden rounded-3xl bg-white ${
                  "featured" in group && group.featured ? "sm:col-span-2" : ""
                }`}
              >
                <div
                  className="border-b-2 border-[#111118] px-6 py-4 font-display text-xl font-bold"
                  style={{ backgroundColor: group.color, color: group.textColor }}
                >
                  {group.title}
                </div>
                <div className="flex flex-wrap gap-2.5 p-6">
                  {group.items.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-xl border-2 border-[#111118] bg-[#FFFBF0] px-3.5 py-1.5 font-mono text-sm font-bold shadow-[2px_2px_0px_#111118]"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* CONTACT SECTION */}
        <ContactSection />
      </main>

      {/* FOOTER */}
      <footer className="border-t-[2.5px] border-[#111118] bg-white py-8">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 text-sm font-bold sm:flex-row">
          <p>
            © 2026 {PROFILE.name}
          </p>
          <div className="flex items-center gap-4">
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-[#111118] hover:text-[#2D5BFF]"
            >
              <GitHubIcon className="h-4 w-4" />
              GitHub
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-[#111118] hover:text-[#2D5BFF]"
            >
              <LinkedInIcon className="h-4 w-4" />
              LinkedIn
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
