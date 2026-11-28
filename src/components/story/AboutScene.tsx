import { skillGroups } from "../../content/skills";
import { StoryScene } from "./StoryScene";

export function AboutScene() {
  return (
    <StoryScene id="about" scene="about" labelledBy="about-title">
      <div className="mx-auto flex w-full max-w-3xl flex-1 flex-col justify-center">
        <h2
          id="about-title"
          className="font-display text-[clamp(3rem,8vw,8rem)] font-bold uppercase leading-[0.82] tracking-[-0.035em] text-ink"
        >
          CURIOUS BY NATURE.
          <br />
          BUILDER BY CHOICE.
        </h2>

        <div className="mt-8 max-w-[65ch]">
          <p className="text-lg leading-8 text-ink sm:text-xl">
            I'm a software developer who enjoys solving problems, building
            things and exploring how technology can turn ideas into meaningful
            solutions.
          </p>
          <p className="mt-4 text-base leading-7 text-ink">
            I believe in learning by doing, experimenting with new technologies,
            and getting better with every project. Currently pursuing my MCA, I'm
            always looking for the next challenge worth exploring.
          </p>
        </div>

        <div className="mt-16">
          <h3 className="font-mono text-[0.62rem] font-medium uppercase tracking-[0.18em] text-ink">
            Capabilities
          </h3>
          <ul className="mt-4 grid gap-2">
            {skillGroups.map((group) => (
              <li
                key={group.name}
                className="border-t border-ink/10 pt-2 first:border-t-0"
              >
                <p className="font-mono text-[0.62rem] font-medium uppercase tracking-[0.18em] text-ink">
                  {group.name}
                </p>
                <ul className="mt-2 flex flex-wrap gap-x-4 gap-y-1">
                  {group.skills.map((skill) => (
                    <li
                      key={skill.name}
                      className="font-mono text-[0.62rem] uppercase tracking-[0.14em] text-ink"
                    >
                      {skill.name}
                      {skill.status === "exploring" ? " · currently exploring" : ""}
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </StoryScene>
  );
}
