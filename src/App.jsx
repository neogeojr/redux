import { useState } from "react";
import { store } from "./app/store";
import { Provider } from "react-redux";
import Counter from "./features/counter/Counter";

import "./App.css";

function App() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <Provider store={store}>
        app
        <Counter />
      </Provider>
    </div>
  );
}

export default App;
