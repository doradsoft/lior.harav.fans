"use client";

import { Site } from "@rabbi-kit/react";
import { HebronTitle, Seal } from "./art";
import { edition } from "./catalog";
import { Profile } from "./profile";
import "./reading-room.css";

export function Website() {
  return (
    <Site
      edition={edition}
      defaultNight={false}
      links={
        <>
          <a href="#top">ראשי</a>
          <a href="#land">ארץ ישראל</a>
          <a href="#responsa">שו״ת</a>
          <a href="#library">שיעורים</a>
          <a href="#about">על הרב</a>
        </>
      }
      signature={
        <>
          <Seal />
          <HebronTitle book={edition.book} />
        </>
      }
    >
      {({ open, night, toggle }) => (
        <Profile edition={edition} open={open} night={night} toggle={toggle} />
      )}
    </Site>
  );
}
