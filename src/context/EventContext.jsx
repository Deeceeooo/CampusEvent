import { createContext, useContext, useReducer } from "react";

const EventContext = createContext();

function eventReducer(state, action) {
  switch (action.type) {
    case "ADD_EVENT":
      return [...state, action.payload];
    case "DELETE_EVENT":
      return state.filter((e) => e.id !== action.payload);
    case "TOGGLE_STATUS":
      return state.map((e) =>
        e.id === action.payload ? { ...e, active: !e.active } : e
      );
    default:
      return state;
  }
}

export function EventProvider({ children }) {
  const [events, dispatch] = useReducer(eventReducer, []);
  return (
    <EventContext.Provider value={{ events, dispatch }}>
      {children}
    </EventContext.Provider>
  );
}

export function useEvents() {
  return useContext(EventContext);
}