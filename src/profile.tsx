"use client";

import { useState } from "react";
import { Play } from "lucide-react";
import { Heading, SourceLink, sections, type Actions } from "@rabbi-kit/react";
import type { Edition } from "./catalog";
import { HebronTitle } from "./art";
import { Scene, Panorama } from "./landscape";
import { Season } from "./seasons";
import { Evening } from "./evening";

type Props = { edition: Edition } & Actions;
type SceneProps = { edition: Edition; night: boolean; toggle: () => void };

function resource(edition: Edition, id: string) {
  const item = edition.rabbi.resources.find((item) => item.id === id);
  if (!item) throw new Error(`Missing resource: ${id}`);
  return item;
}

function Responsa({ edition }: { edition: Edition }) {
  const [current, select] = useState("oc");
  return (
    <section id="responsa" className="responsa" aria-label="שאלות ותשובות">
      <div className="volumes" role="group" aria-label="ארבעת חלקי השולחן ערוך">
        {Object.entries(sections).map(([key, title], i) => (
          <button
            key={key}
            aria-label={`${edition.book} ${title}`}
            aria-controls="answer"
            aria-pressed={current === key}
            onClick={() => select(key)}
          >
            <HebronTitle book={edition.book} />
            <strong>{title}</strong>
            <i aria-hidden>{"אבגד"[i]}</i>
          </button>
        ))}
      </div>
      <div id="answer" className="answer" aria-live="polite">
        {edition.rabbi.resources
          .filter((item) => item.section)
          .map((item) => (
            <article hidden={item.section !== current} key={item.id}>
              <div className="running-head">
                שו״ת &nbsp; / &nbsp; {sections[item.section!]}
              </div>
              <h2>{item.title}</h2>
              {item.context && <p>{item.context}</p>}
              <blockquote>״{item.excerpt}״</blockquote>
              <a
                className="byline"
                href={item.href}
                target="_blank"
                rel="noreferrer"
              >
                לשאלה ולתשובה באתר ישיבה ↗
              </a>
            </article>
          ))}
      </div>
    </section>
  );
}

function Land({ edition, open }: Props) {
  const [current, select] = useState(0);
  const sources = edition.features.map((id) => resource(edition, id));
  return (
    <section id="land" className="land">
      <div>
        <h2>הארץ המובטחת</h2>
        <div className="subjects" role="group" aria-label="נושאים בארץ ישראל">
          {sources.map(({ reference, id }, i) => (
            <button
              key={id}
              aria-controls="teaching"
              aria-pressed={i === current}
              onClick={() => select(i)}
            >
              {reference}
            </button>
          ))}
        </div>
        <div id="teaching" aria-live="polite">
          {sources.map((item, i) => (
            <article key={item.id} hidden={i !== current}>
              {item.excerpt ? (
                <blockquote>״{item.excerpt}״</blockquote>
              ) : (
                <p>{item.title}</p>
              )}
              <SourceLink item={item} open={open} className="byline">
                {item.format === "watch" ? (
                  <>
                    <Play size={18} fill="currentColor" aria-hidden />
                    {item.context}
                  </>
                ) : (
                  item.title + " ↗"
                )}
              </SourceLink>
            </article>
          ))}
        </div>
      </div>
      <Panorama />
    </section>
  );
}

// Each opening looks out at a different hour, from right to left.
function WindowHills({ id }: { id: string }) {
  const night = id === "seder" || id === "blessings";
  return (
    <svg
      className="window-sky"
      viewBox="0 0 240 180"
      fill="currentColor"
      aria-hidden
    >
      {night ? (
        Array.from({ length: 18 }, (_, i) => (
          <circle
            key={i}
            cx={(17 + i * 61) % 240}
            cy={(i * 19 + 8) % 62}
            r={i % 3 ? 1.15 : 1.85}
            fill="#ffdc93"
            opacity={i % 4 ? 0.6 : 1}
          />
        ))
      ) : (
        <g fill="#fff2c2" opacity=".8">
          <path d="M80 36H-6V24q19-7 34 0 13-10 28 5 12-2 24 7Zm64-22h110V4Q237-8 219 0q-14-12-34 5-10-2-19 6Z" />
          <path d="M21 44h37m110-23h41" stroke="#fff4ce" strokeWidth="2" />
        </g>
      )}
      <g
        transform={
          id === "purim" || id === "blessings"
            ? "translate(240) scale(-1 1)"
            : undefined
        }
      >
        <path
          fill={night ? "#955e62" : "#c98458"}
          d="M-4 50Q44 22 103 44T244 48v102H-4Z"
        />
        <path
          fill={night ? "#674c60" : "#a56149"}
          d="M-8 66Q49 89 145 50T247 39V145H-8Z"
        />
        <g fill={night ? "#644458" : "#b46c52"}>
          <path d="M11 68V47h14V37h18v9h10v38H11Z" />
          <path
            d="M12 46h14V38h12v21h8v7H12Z"
            fill={night ? "#bd8063" : "#ffe7a4"}
          />
          <path
            d="M30 44h3v5h-3zm-11 6h3v6h-3z"
            fill={night ? "#ffdf86" : "#754156"}
          />
        </g>
        <path
          fill={night ? "#3c4052" : "#725454"}
          d="M0 65Q38 56 95 77T240 63V180H0Z"
        />
        <path
          d="M178 70q33-10 62-19M187 75l53-16M194 80l46-14M0 75l42 5M0 84l52 5"
          fill="none"
          stroke={night ? "#b97967" : "#f5ad6a"}
          strokeWidth="2"
        />
        <path
          d="M58 84Q43 78 60 15 72 68 58 84M73 90Q62 76 75 35q13 43-2 55M195 90Q183 80 197 35q12 46-2 55"
          fill="#314041"
        />
        <path
          d="M0 106Q147 109 240 90v90H0z"
          fill={night ? "#825452" : "#c37b4d"}
        />
        <path d="M0 139H240V184H0Z" fill={night ? "#b96e48" : "#eea864"} />
        <path d="M0 139H240" stroke="#ffca81" strokeWidth="4" />
      </g>
    </svg>
  );
}

function Year({ edition, open }: Props) {
  return (
    <section className="year" id="library">
      <h2>שיעורים לפרשות ולמועדים</h2>
      <div className="arcade">
        {edition.seasons?.map((id) => {
          const item = resource(edition, id);
          return (
            <SourceLink item={item} open={open} key={id}>
              <div className="arch" aria-hidden="true">
                <WindowHills id={id} />
                <Season id={id} />
                <span className="play">
                  <Play size={18} fill="currentColor" />
                </span>
              </div>
              <h3>
                <span className="visually-hidden">לצפייה בשיעור </span>
                {item.title}
              </h3>
            </SourceLink>
          );
        })}
      </div>
    </section>
  );
}

function LiorAbout({ edition }: { edition: Edition }) {
  const letter = edition.letter;
  return (
    <section id="about" className="farewell" aria-label="על הרב">
      <div className="goodbye">
        <h2 className="visually-hidden">{edition.rabbi.name}</h2>
        <p>
          <a href={edition.bioHref} rel="noreferrer" target="_blank">
            הרב דוב ליאור
          </a>{" "}
          הגיע לקריית ארבע ללמד בישיבת ניר. בשנת תשל״ו החל לכהן כרב המקום. כעבור
          קרוב לארבעים שנה, ערב המעבר לירושלים, נזכר במכתבו לתושבים בלידות
          ובחתונות שחגג עמם.
        </p>
        {letter && (
          <figure>
            <blockquote>״{letter.text}״</blockquote>
            <figcaption>
              <a href={letter.href} target="_blank" rel="noreferrer">
                מתוך מכתב הפרידה לתושבי קריית ארבע וחברון, תשע״ה ↗
              </a>
            </figcaption>
          </figure>
        )}
      </div>
      <Evening />
      <a href="#top" className="return">
        לראש העמוד ↑
      </a>
    </section>
  );
}

export function Profile({
  edition,
  open,
  toggle,
  night,
}: SceneProps & Actions) {
  return (
    <main>
      <Scene
        heading={<Heading edition={edition} />}
        toggle={toggle}
        night={night}
      />
      <Land edition={edition} open={open} />
      <Responsa edition={edition} />
      <Year edition={edition} open={open} />
      <LiorAbout edition={edition} />
    </main>
  );
}
