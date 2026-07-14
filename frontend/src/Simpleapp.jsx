import "./Simpleapp.css";
import React, { useState } from "react";

function Simple() {
  const [about, setAbout] = useState("");
  const [hobbies, setHobbies] = useState("");
  const [work, setWork] = useState("");
  const [freeTime, setFreeTime] = useState("");
  const [sports, setSports] = useState("");
  const [music, setMusic] = useState("");

  const [items, setItems] = useState([]);

  // Add item to list
  const handleAdd = (text, setText, title) => {
    if (text.trim() !== "") {
      setItems([...items, { title, text }]);
      setText("");
    }
  };

  // Save to MongoDB
  const handleSave = async () => {
    const data = {
      about,
      hobbies,
      work,
      freeTime,
      sports,
      music
    };

    await fetch("http://localhost:5000/save", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });

    alert("Saved to MongoDB");
  };

  return (
    <div className="container">
      <h1>Simple To-Do App</h1>

      <h3>Tell about yourself:</h3>
      <input value={about} onChange={(e) => setAbout(e.target.value)} />
      <button onClick={() => handleAdd(about, setAbout, "About")}>Add</button>

      <h3>Hobbies:</h3>
      <input value={hobbies} onChange={(e) => setHobbies(e.target.value)} />
      <button onClick={() => handleAdd(hobbies, setHobbies, "Hobbies")}>Add</button>

      <h3>Work:</h3>
      <input value={work} onChange={(e) => setWork(e.target.value)} />
      <button onClick={() => handleAdd(work, setWork, "Work")}>Add</button>

      <h3>Free time:</h3>
      <input value={freeTime} onChange={(e) => setFreeTime(e.target.value)} />
      <button onClick={() => handleAdd(freeTime, setFreeTime, "Free Time")}>Add</button>

      <h3>Sports:</h3>
      <input value={sports} onChange={(e) => setSports(e.target.value)} />
      <button onClick={() => handleAdd(sports, setSports, "Sports")}>Add</button>

      <h3>Music:</h3>
      <input value={music} onChange={(e) => setMusic(e.target.value)} />
      <button onClick={() => handleAdd(music, setMusic, "Music")}>Add</button>


      <h1>My List</h1>

      <ul>
        {items.map((item, index) => (
          <li key={index}>
            <strong>{item.title}:</strong> {item.text}
          </li>
        ))}
      </ul>


      <button onClick={handleSave}>
        Save All to MongoDB
      </button>

    </div>
  );
}

export default Simple;