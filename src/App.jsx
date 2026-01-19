import React from 'react';
import Emoji from "./Components/Emoji.jsx";
import Theme from "./Components/Theme.jsx";
import Header from "./Components/Header.jsx";
import Dsign from "./Components/Dsign.jsx";
import Chats from "./Components/Chats.jsx";
import End from "./Components/End.jsx";

function App() {
  return (
    <div>
      <Emoji />
      <Theme />
      <Header />
      <Dsign />
      <Chats />
      <End />
    </div>
  );
}

export default App;
