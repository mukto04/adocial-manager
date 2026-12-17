"use client";

import Error from "next/error";

// Requests outside every locale (rare: the middleware prefixes almost everything).
export default function GlobalNotFound() {
  return (
    <html lang="en">
      <body>
        <Error statusCode={404} />
      </body>
    </html>
  );
}
