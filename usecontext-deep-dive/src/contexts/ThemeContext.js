import { createContext } from 'react';

// 1. Create the context with a default value.
// Ekkada manam context ni create chestunnam.
// Okavela manam Provider ni vaadakapothe, ee default value ('light') use avuthundi.
export const ThemeContext = createContext('light');
