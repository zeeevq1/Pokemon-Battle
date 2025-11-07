import { createContext, useContext, useState } from "react";

const BattleContext = createContext(null);

export const BattleProvider = ({ children }) => {
  const [wins, setWins] = useState(0);
  const [looses, setLooses] = useState(0);
  const [xp, setXp] = useState(0);

  return (
    <BattleContext.Provider
      value={{ wins, setWins, looses, setLooses, xp, setXp }}
    >
      {children}
    </BattleContext.Provider>
  );
};

export const useBattle = () => useContext(BattleContext);
