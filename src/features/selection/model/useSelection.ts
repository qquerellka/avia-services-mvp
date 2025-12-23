import { useMemo, useReducer } from "react";
import type { Service } from "../../../entities/service/model/types";

type State = {
  selectedById: Record<string, Service>;
};

type Action =
  | { type: "ADD"; service: Service }
  | { type: "REMOVE"; id: string }
  | { type: "CLEAR" };

const initialState: State = { selectedById: {} };

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case "ADD": {
      const { service } = action;
      if (state.selectedById[service.id]) return state; // уже добавлено
      return {
        ...state,
        selectedById: { ...state.selectedById, [service.id]: service },
      };
    }
    case "REMOVE": {
      const next = { ...state.selectedById };
      delete next[action.id];
      return { ...state, selectedById: next };
    }
    case "CLEAR":
      return initialState;
    default:
      return state;
  }
}

export function useSelection() {
  const [state, dispatch] = useReducer(reducer, initialState);

  const selectedServices = useMemo(() => Object.values(state.selectedById), [state.selectedById]);

  const totalCents = useMemo(
    () => selectedServices.reduce((sum, s) => sum + s.priceCents, 0),
    [selectedServices]
  );

  const isSelected = (id: string) => Boolean(state.selectedById[id]);

  return {
    selectedById: state.selectedById,
    selectedServices,
    totalCents,
    isSelected,
    add: (service: Service) => dispatch({ type: "ADD", service }),
    remove: (id: string) => dispatch({ type: "REMOVE", id }),
    clear: () => dispatch({ type: "CLEAR" }),
  };
}
