import Image from "next/image";
import Link from "next/link";

export default function AboutPage() {
  return (
    <article className="mx-auto mt-12.5 mb-20 w-11/12 max-w-236 scroll-mt-25 pt-12.5 sm:mt-15 sm:mb-39 sm:w-10/12 md:mt-16 lg:mt-17 2xl:pt-27.5">
      <p className="text-light-blue uppercase sm:text-[clamp(13px,5vw,20px)]">
        About Me
      </p>
      <h2 className="text-light text-header-text mt-2.5 text-[clamp(15px,4.6vw,38px)] leading-[150%] font-bold sm:text-[clamp(15px,4.3vw,38px)]">
        My{" "}
        <Link className="text-light-blue-soft" href="#journey">
          Journey
        </Link>{" "}
        &{" "}
        <Link className="text-light-blue-soft" href="#perspective">
          Perspective
        </Link>{" "}
        - Unfiltered
      </h2>
      <section className="mt-10 flex flex-col gap-10 lg:mt-13 lg:flex-row lg:justify-between lg:gap-0 2xl:mt-17.5">
        <ul className="flex flex-col gap-5">
          <li className="text-article-text text-[clamp(14px,4.1vw,20px)] leading-[150%] font-normal md:text-2xl">
            <span className="text-article-soft-text font-semibold">
              Full Name :{" "}
            </span>
            Gobindo Chakraborty
          </li>
          <li className="text-article-text text-[clamp(14px,4.1vw,20px)] leading-[150%] font-normal md:text-2xl">
            <span className="text-article-soft-text font-semibold">
              Date Of Birth :{" "}
            </span>
            02 March, 2003
          </li>
          <li className="text-article-text text-[clamp(14px,4.1vw,20px)] leading-[150%] font-normal md:text-2xl">
            <span className="text-article-soft-text font-semibold">
              Nickname :{" "}
            </span>
            Gobi, GBC
          </li>
          <li className="text-article-text text-[clamp(14px,4.1vw,20px)] leading-[150%] font-normal md:text-2xl">
            <span className="text-article-soft-text font-semibold">
              Father’s Name :{" "}
            </span>
            Khetish Chakraborty
          </li>
          <li className="text-article-text text-[clamp(14px,4.1vw,20px)] leading-[150%] font-normal md:text-2xl">
            <span className="text-article-soft-text font-semibold">
              Mother’s Name :{" "}
            </span>
            Lakshmi Rani Chakraborty
          </li>
          <li className="text-article-text text-[clamp(14px,4.1vw,20px)] leading-[150%] font-normal md:text-2xl">
            <span className="text-article-soft-text font-semibold">
              Website :{" "}
            </span>
            hellogbc.com
          </li>
          <li className="text-article-text text-[clamp(14px,4.1vw,20px)] leading-[150%] font-normal md:text-2xl">
            <span className="text-article-soft-text font-semibold">
              Education :{" "}
            </span>
            SSC (10th grade)
          </li>
          <li className="text-article-text text-[clamp(14px,4.1vw,20px)] leading-[150%] font-normal md:text-2xl">
            <span className="text-article-soft-text font-semibold">
              Nationality :{" "}
            </span>
            Bangladeshi
          </li>
        </ul>
        <div className="flex flex-col">
          <Image
            className="border-light-blue h-auto max-w-80.25 rounded-[10px] border-2"
            src="/assets/images/gbc-profile-bio.jpg"
            alt="GBC Profile Picture of Biography"
            width={1944}
            height={2592}
          />
        </div>
      </section>

      <section
        className="text-article-text mt-10 flex scroll-mt-25 flex-col gap-5 text-[clamp(1rem,4.1vw,1.25rem)] leading-[150%] font-normal sm:mt-22.5 sm:gap-7.5 2xl:text-2xl"
        id="journey"
      >
        <h3 className="text-light-blue-soft font-bold">My Journey : </h3>
        <p>My journey into web development wasn’t exactly a straight line.</p>

        <p>
          After completing my secondary education (SSC) at our local school, I
          enrolled in a Polytechnic Institute to study Computer Science. Around
          that time, COVID-19 started spreading across the world, including
          Bangladesh, and educational institutions were closed. What was
          supposed to be a temporary break eventually turned into almost two and
          a half years away from institutional education.
        </p>

        <p>
          During that time, I didn’t want to sit around doing nothing. I started
          exploring computers and technology through YouTube. I learned the
          basics of Computer Science, explored Graphic Design, and even took on
          a few freelance projects through platforms like Upwork and Fiverr.
        </p>

        <p>
          Eventually, I never returned to institutional education. Life took a
          different direction, and I started exploring different kinds of work.
          Over the years, I’ve worked as a restaurant cleaner, a food delivery
          rider, and in a few other part-time roles.
        </p>

        <p>
          It wasn’t because my family was struggling financially. We have a
          happy joint family, and my father and uncle run a grocery business in
          our village. I simply wanted to contribute in my own way, become more
          independent, and experience different professions. I also enjoy
          meeting new people, making friends, and learning about different walks
          of life.
        </p>

        <p>
          Meanwhile, I continued doing freelance graphic design work. After
          spending considerable time with different Adobe software, I gradually
          realized something about myself. I was spending more time adjusting
          alignments and refining small details than actually enjoying the
          creative process. I liked designing, but I didn’t feel particularly
          passionate about becoming a full-time graphic designer. What I
          genuinely enjoyed was coding and solving problems, especially
          mathematical ones. That’s when I decided to explore Computer Science
          more seriously, particularly web development. I started learning
          through YouTube. My first programming-related lessons were actually
          HTML and CSS rather than C or Python. From there, I moved on to
          JavaScript, Bootstrap, Sass, React, and eventually much more.
        </p>

        <p>
          For the past three and a half years, I’ve been learning from different
          teachers, exploring technologies, experimenting with ideas, and
          gradually figuring out how things work. One thing I’ve learned along
          the way is that the more I understand, the more I realize there’s
          still so much to learn.
        </p>

        <p>
          Looking back, I sometimes think I could have saved quite a bit of time
          by starting with real-world projects earlier instead of spending so
          long going through tutorials. But those years weren’t wasted. They
          gave me the foundation to understand what I’m building today.
        </p>

        <p>
          So far, I’ve built more than eight real-world projects, taking ideas
          from initial research and Figma designs to frontend development, API
          integration, and databases. I’ve worked with technologies such as
          React, Next.js, Node.js, Express.js, MongoDB, and many others.
        </p>

        <p>
          Every project has taught me something different, not just about
          programming, but also about making decisions, solving unexpected
          problems, managing time, and turning an idea into something people can
          actually use.
        </p>

        <p>And here I am today.</p>

        <p>
          After years of learning independently, experimenting, making mistakes,
          and building things, I feel ready for the next chapter: joining a web
          development team. I genuinely enjoy teamwork. It’s a chance to share
          ideas, solve problems together, learn from experienced people, and
          build something better than I could build alone.
        </p>

        <p>
          I’m still learning, and I expect I’ll always be. But now, I’d love to
          put what I’ve learned into practice, contribute to a team, and grow
          alongside other developers.
        </p>

        <p>That’s a little more about me and how I got here.</p>
      </section>

      <section
        className="text-article-text mt-10 flex scroll-mt-25 flex-col gap-5 leading-[150%] font-normal sm:mt-22.5 sm:gap-7.5 sm:text-2xl"
        id="perspective"
      >
        <h3 className="text-light-blue-soft font-bold">My Perspective : </h3>

        <p>My perspective on life is quite simple.</p>

        <p>
          Sometimes, I think about what the world might have looked like 500
          years ago. There were villages, kingdoms, and different territories,
          each with its own people, cultures, and beliefs. Over time, we drew
          more and more borders, separating one group of people from another.
        </p>

        <p>
          I think problems begin when someone starts believing that their way of
          thinking is the only right way.
        </p>

        <p>
          I believe in one world where all people are equal, regardless of where
          they come from, what they believe in, or which side of a border they
          were born on.
        </p>

        <p>
          I was born into a Hindu family, and I’ve grown up around people from
          different religious backgrounds. For the most part, everyone lives
          peacefully together. Of course, sometimes people disagree, and some
          can be rude or unkind. But I don’t want to judge an entire group
          because of the behaviour of a few individuals.
        </p>

        <p>
          I’ve learned something from different religions, beliefs, cultures,
          and the people around me. I’m still learning, and I don’t think I’ll
          ever stop. At the same time, I find it difficult to argue confidently
          about something I haven’t experienced or understood myself.
        </p>

        <p>Here’s something I’ve often wondered about.</p>

        <p>
          Imagine two children being born tomorrow, in two different families,
          on opposite sides of a border. They grow up in different environments,
          learn different beliefs, and develop different ways of looking at the
          world.
        </p>

        <p>
          A few years later, they might be taught that they are enemies. They
          might even end up fighting each other, or worse, killing each other
          over something neither of them has ever consciously chosen.
        </p>

        <p>
          And the strange thing is, we might predict this conflict before either
          of those children is even born.
        </p>

        <p>
          How does that happen? How can we decide which child is supposed to be
          our friend and which one is supposed to be our enemy, simply because
          of where they were born?
        </p>

        <p>I find that difficult to understand about human nature.</p>

        <p>
          I don’t deny that we’ve learned a great deal from religions, beliefs,
          traditions, and the teachers who came before us. There is so much
          wisdom in different ways of thinking, and I’m grateful for what
          humanity has learned from them.
        </p>

        <p>
          But I want to follow my own path, one where people aren’t divided by
          their backgrounds, where differences don’t have to become reasons for
          conflict, and where peace matters more than proving who’s right.
        </p>

        <p>
          A world without unnecessary hatred, where everyone can be friends,
          with a few close friends along the way.
        </p>

        <p>That’s the kind of world I’d like to be part of.</p>
      </section>
    </article>
  );
}
