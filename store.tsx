import { useReducer } from 'react';
import { createContainer } from 'react-tracked';

export interface Task {
  id: string;
  title: string;
  done: boolean;
}

type State = {
  tasks: Task[];
  input: string;
};

type Action =
  | { type: 'SET_INPUT'; text: string }
  | { type: 'ADD_TASK' }
  | { type: 'TOGGLE_TASK'; id: string };

const initialState: State = {
  tasks: [
    { id: '1', title: 'Harjoittele koodaamista', done: true },
    { id: '2', title: 'Venyttele', done: true },
    { id: '3', title: 'Juo vettä', done: false },
    { id: '4', title: 'Käy kaupassa', done: false },
    { id: '5', title: 'Tee viikkotehtävä', done: true },
  ],
  input: '',
};

const reducer = (state: State, action: Action): State => {
  switch (action.type) {
    case 'SET_INPUT':
      return { ...state, input: action.text };

    case 'ADD_TASK':
      if (!state.input.trim()) return state;
      return {
        ...state,
        tasks: [
          ...state.tasks,
          { id: Date.now().toString(), title: state.input.trim(), done: false },
        ],
        input: '',
      };

    case 'TOGGLE_TASK':
      return {
        ...state,
        tasks: state.tasks.map(t =>
          t.id === action.id ? { ...t, done: !t.done } : t
        ),
      };

    default:
      return state;
  }
};

const useValue = () => useReducer(reducer, initialState);

export const {
  Provider,
  useTrackedState,
  useUpdate: useDispatch,
} = createContainer(useValue);
