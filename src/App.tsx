import { useState } from "react";

const list = [
  {
    title: "First accordion",
    desc: "Hello 1",
  },
  {
    title: "second accordion",
    desc: "Hello 2",
  },
  {
    title: "third accordion",
    desc: "Hello 3",
  },
];

const App = () => {
  const [items] = useState(list);
  const [open, setOpen] = useState<number | null>(null);

  const handleClick = (idx: number) => {
    setOpen((prev) => (prev === idx ? null : idx));
  };
  return (
    <main className="min-h-screen flex items-center justify-center">
      <section className="flex flex-col gap-5 border w-full max-w-3xl p-9">
        {items.map((item, index) => (
          <div key={index} className="border p-4">
            <div className="flex items-center justify-between">
              <h2>{item.title}</h2>
              <button className="p-2" onClick={() => handleClick(index)}>
                down
              </button>
            </div>
            <p className={`mt-3 ${open === index ? "" : "hidden"}`}>
              {item.desc}
            </p>
          </div>
        ))}
      </section>
    </main>
  );
};

export default App;
