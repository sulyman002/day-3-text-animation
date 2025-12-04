import React, { useEffect, useRef } from "react";
import Lenis from "@studio-freight/lenis";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import gsap from "gsap";

gsap.registerPlugin(ScrollTrigger);

const App = () => {
  const animateTextContainers = useRef([]);
  const paragraphRef = useRef([]);

  useEffect(() => {
    const lenis = new Lenis();

    lenis.on("scroll", ScrollTrigger.update);

    gsap.ticker.add((time) => {
      lenis.raf(time * 1000);
    });

    gsap.ticker.lagSmoothing(0);

    const wordHighlightBgColor = "60, 60, 60";

    const keywords = [
      "frontend",
      "engineer",
      "javascript",
      "typescript",
      "react.js",
      "next.js",
      "node.js",
      "federal",
      "university",
      "technology",
    ];

    paragraphRef.current.forEach((container) => {
      // if (!container) return;

      const paragraphs = container.querySelectorAll("p");

      paragraphs.forEach((paragraph) => {
        const text = paragraph.textContent;
        const words = text.split(/\s+/);

        paragraph.innerHTML = "";

        // words.forEach((word) => {
        //   if (word.trim()) {
        //     const wordContainer = document.createElement("div");
        //     wordContainer.className = "word";

        //     const wordText = document.createElement("span");
        //     wordText.textContent = word;

        //     const normalizedWord = word
        //       .replace(/[.,!?;:()]/g, "")
        //       .toLowerCase();
        //     if (keywords.includes(normalizedWord)) {
        //       wordContainer.classList.add("keyword-wrapper");
        //       wordText.classList.add("keyword", normalizedWord);
        //     }

        //     wordContainer.appendChild(wordText);
        //     paragraph.appendChild(wordContainer);
        //   }
        // });
      });
    });

    animateTextContainers.current.forEach((container) => {
      if (!container) return;

      ScrollTrigger.create({
        trigger: container,
        pin: container,
        start: "top top",
        end: `+=${window.innerHeight * 4}`,
        pinSpacing: true,
        onUpdate: (self) => {
          const progress = self.progress;
          const words = Array.from(
            container.querySelectorAll(".animate-text .word")
          );
          const totalWords = words.length;

          words.forEach((word, index) => {
            const wordText = word.querySelector("span");

            if (progress <= 0.7) {
              const progressTarget = 0.7;
              const revealProgress = Math.min(1, progress / progressTarget);

              const overlapWords = 15;
              const totalAnimationLength = 1 + overlapWords / totalWords;

              const wordStart = index / totalWords;
              const wordEnd = wordStart + overlapWords / totalWords;

              const timelineScale =
                1 /
                Math.min(
                  totalAnimationLength,
                  1 + (totalWords - 1) / totalWords + overlapWords / totalWords
                );

              const adjustedStart = wordStart * timelineScale;
              const adjustedEnd = wordEnd * timelineScale;

              const duration = adjustedEnd - adjustedStart;

              const wordProgress =
                revealProgress <= adjustedStart
                  ? 0
                  : revealProgress >= adjustedEnd
                  ? 1
                  : (revealProgress - adjustedStart) / duration;

              word.computedStyleMap.opacity = wordProgress;

              const backgroundFadeStart =
                wordProgress >= 0.9 ? (wordProgress - 0.9) / 0.1 : 0;

              const backgroundOpacity = Math.max(0, 1 - backgroundFadeStart);
              word.style.backgroundColor = `rgba(${wordHighlightBgColor}, ${backgroundOpacity})`;

              const textRevealThreshold = 0.9;
              const textRevealProgress =
                wordProgress >= textRevealThreshold
                  ? (wordProgress - textRevealThreshold) /
                    (1 - textRevealThreshold)
                  : 0;
              wordText.style.opacity = Math.pow(textRevealProgress, 0.5);
            } else {
              const reverseProgress = (progress - 0.7) / 0.3;
              word.style.opacity = 1;
              const targetTextOpacity = 1;

              const reverseOverlapsWords = 5;
              const reverseWordStart = index / totalWords;
              const reverseWordEnd =
                reverseWordStart + reverseOverlapsWords / totalWords;
              const reverseTimelineScale =
                1 /
                Math.max(
                  1,
                  (totalWords - 1) / totalWords +
                    reverseOverlapsWords / totalWords
                );

              const reverseAdjustedStart =
                reverseWordStart * reverseTimelineScale;
              const reverseAdjustedEnd = reverseWordEnd * reverseTimelineScale;
              const reverseDuration = reverseAdjustedEnd - reverseAdjustedStart;

              const reverseWordProgress =
                reverseProgress <= reverseAdjustedStart
                  ? 0
                  : reverseProgress >= reverseAdjustedEnd
                  ? 1
                  : (reverseProgress - reverseAdjustedStart) / reverseDuration;

              if (reverseProgress > 0) {
                wordText.style.opacity =
                  targetTextOpacity * (1 - reverseWordProgress);
                word.style.backgroundColor = `rgba(${wordHighlightBgColor}, 0)`;
              }
            }
          });
        },
      });
    });

    return () => {
      gsap.ticker.remove((time) => {
        lenis.raf(time * 1000);
      });
    };
  }, []);
  return (
    <div>
      <section className="hero">
        <div className="copy-container">
          <h1 className="">
            Playground for bold ideas and creative interfaces
          </h1>
        </div>
      </section>
      <section
        ref={(el) => {
          if (el && !animateTextContainers.current.includes(el)) {
            animateTextContainers.current.push(el);
          }
        }}
        className="about animate-text-container"
      >
        <div className="copy-container">
          <div
            ref={(el) => {
              if (el && !paragraphRef.current.includes(el)) {
                paragraphRef.current.push(el);
              }
            }}
            className="animate-text"
          >
            <p>
              I'm a self-taught passionate Frontend Engineer currently in my
              penultimate year at the Federal University of Technology, Minna,
              where I'm pursuing a Bachelor of Technology degree.
            </p>
            <p>
              I'm passionate about exploring technology and building solutions
              that make processes more efficient. My core expertise lies in
              JavaScript and TypeScript, and I work extensively with frameworks
              such as React.js, Next.js, and Node.js.
            </p>
          </div>
        </div>
      </section>
      <section
        ref={(el) => {
          if (el && !animateTextContainers.current.includes(el)) {
            animateTextContainers.current.push(el);
          }
        }}
        className="cta"
      >
        <div className="copy-container">
          <h1 className="">
            Join Huebase now to create expressive interfaces.
          </h1>
        </div>
      </section>
      <section
        ref={(el) => {
          if (el && !animateTextContainers.current.includes(el)) {
            animateTextContainers.current.push(el);
          }
        }}
        className="features animate-text-container"
      >
        <div className="copy-container">
          <div
            ref={(el) => {
              if (el && !paragraphRef.current.includes(el)) {
                paragraphRef.current.push(el);
              }
            }}
            className="animate-text"
          >
            <p>
              I'm a self-taught passionate Frontend Engineer currently in my
              penultimate year at the Federal University of Technology, Minna,
              where I'm pursuing a Bachelor of Technology degree.
            </p>
            <p>
              I'm passionate about exploring technology and building solutions
              that make processes more efficient. My core expertise lies in
              JavaScript and TypeScript, and I work extensively with frameworks
              such as React.js, Next.js, and Node.js.
            </p>
          </div>
        </div>
      </section>
      <section
        ref={(el) => {
          if (el && !animateTextContainers.current.includes(el)) {
            animateTextContainers.current.push(el);
          }
        }}
        className="outro"
      >
        <div className="copy-container">
          <h1 className="">Built for designers who shape the web</h1>
        </div>
      </section>
    </div>
  );
};

export default App;
