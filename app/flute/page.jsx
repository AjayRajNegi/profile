import { notFound } from "next/navigation";
import React from "react";
import FluteStudio from "../../src/flute/Studio";
export default function FlutePage() {
  if (process.env.NODE_ENV !== "development") notFound();
  return (
    <>
      <meta
        name="flute-project"
        content="d53d9d08-594d-47d1-91ff-ab3c051b052e"
      />
      <FluteStudio />
    </>
  );
}
