import useCounter from "./counterLogic";

const App = () => {

  const {
    count,
    Increment,
    Decrement,
    Reset,
    IncrementBy,
    Undo,
    previousCount
  } = useCounter();

  return (
    <div className="min-h-screen w-full bg-[#f4f4f4] flex justify-center items-center">

      <div className="flex flex-col justify-center items-center gap-10">

        <h1 className="text-[40px] text-[#222] font-bold">
          Counter: {count}
        </h1>

        <div className="flex gap-5 ">

          <button onClick={() => IncrementBy(1)}
            className="px-10 py-3 rounded-[5px] bg-black text-white hover:bg-[#444]">
            +1
          </button>

          <button onClick={() => IncrementBy(2)}
            className="px-10 py-3 rounded-[5px] bg-black text-white hover:bg-[#444]">
            +2
          </button>

          <button onClick={() => IncrementBy(5)}
            className="px-10 py-3 rounded-[5px] bg-black text-white hover:bg-[#444]">
            +5
          </button>

        </div>

        <div className="flex gap-10">

          <button onClick={Decrement}
            className="px-8 py-3 rounded-[5px] bg-black text-white hover:bg-[#444]">
            Decrement -
          </button>

          <button onClick={Increment}
            className="px-8 py-3 rounded-[5px] bg-black text-white hover:bg-[#444]">
            Increment +
          </button>

          <button onClick={Reset}
            className="px-8 py-3 rounded-[5px] bg-black text-white hover:bg-[#444]">
            Reset
          </button>

           <button
          onClick={Undo}
          disabled={previousCount === null}
          className="px-10 py-3 rounded-[5px] bg-black text-white hover:bg-[#444]"
        >
          Undo
        </button>

        </div>

      </div>
    </div>
  );
};

export default App;


