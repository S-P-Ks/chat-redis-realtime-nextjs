import { nanoid } from "nanoid";
import { useEffect, useState } from "react";

const ANIMALS = [
  "wolf",
  "tiger",
  "eagle",
  "shark",
  "panther",
  "falcon",
  "lion",
  "bear",
  "fox",
  "owl",
];
const STORAGE_KEY = "chat_username";

const generateUsername = () => {
  const word = ANIMALS[Math.floor(Math.random() * ANIMALS.length)];
  return `anonymouse-${word}-${nanoid(5)}`;
};

export const useUsername = () => {
  const [username, setusername] = useState("");

  useEffect(() => {
    const main = () => {
      const storeId = localStorage.getItem(STORAGE_KEY);

      if (storeId) {
        setusername(storeId);
        return;
      }

      const username = generateUsername();
      localStorage.setItem(STORAGE_KEY, username);
      setusername(username);
    };

    main();
  }, []);

  return { username };
};
