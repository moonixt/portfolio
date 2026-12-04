import { CountUp } from "@/app/components/count-up";
import { Scramble } from "@/app/components/scramble";
import { Pill, Wrap } from "@/app/components/ui";
import activity from "@/lib/github-activity.json";
import { profile } from "@/lib/work";

export function Hero() {
  return (
    <section id="topo">
      <Wrap className="pt-28 sm:pt-32">
        <div className="grid gap-8 lg:grid-cols-[1fr_400px] lg:gap-12">
          <div>
            <p className="flex items-center gap-3 text-[12px]">
              <span className="font-semibold tracking-[0.04em] uppercase">Portfólio</span>
              <span className="h-3 w-px bg-white/20" aria-hidden />
              <span className="text-muted">Full stack · {profile.city}</span>
            </p>
            <h1 className="mt-5 text-[2.6rem] leading-[1.02] font-medium tracking-[-0.035em] whitespace-nowrap sm:text-[3.8rem]">
              <Scramble segments={[{ text: "Derek Willian." }]} duration={900} />
            </h1>
            <div className="mt-7 flex flex-wrap gap-2">
              <Pill href="#projetos" solid>
                Ver projetos
              </Pill>
              <Pill href={profile.github}>GitHub</Pill>
            </div>
            <div className="mt-8 flex items-baseline gap-3">
              <span className="text-[44px] leading-none font-medium tracking-[-0.04em] tabular-nums"><CountUp to={activity.repos.total} duration={1800} delay={400} />
              </span>
              <p className="text-[14px] leading-tight text-muted">
                <span className="text-ink/90">repositórios no GitHub</span>
                <br />
                {activity.repos.public} públicos · {activity.repos.private} privados
              </p>
            </div>
          </div>
          <p className="text-[18px] leading-[1.55] text-muted sm:text-[20px] lg:pt-8">
            <Scramble
              delay={250}
              duration={1700}
              segments={[
                { text: "Desenvolvedor full stack.", className: "text-ink" },
                {
                  text: " Construo plataformas de agentes de IA, apps web e desktop, jogos e as ferramentas por trás deles — do front em React e Next.js ao back em Python, Go e .NET.",
                },
              ]}
            />
          </p>
        </div>
      </Wrap>
    </section>
  );
}
