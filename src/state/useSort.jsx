/*import { useState } from "react";

export function useSort(items) {
  const [key, setKey] = useState("title");
  const list = Array.isArray(items) ? items : null;
  const sorted = list;

  return { sorted, key, choose: setKey };
}*/


import { useState } from "react";

export function useSort(items) {
  const [key, setKey] = useState("title");

  const list = Array.isArray(items) ? items : null;

  const sorted = list
    ? [...list].sort((a, b) => {
        if (key === "rating") {
          return (b.rating ?? 0) - (a.rating ?? 0);
        }

        return (a.title ?? "").localeCompare(b.title ?? "");
      })
    : null;

  return { sorted, key, choose: setKey };
}

