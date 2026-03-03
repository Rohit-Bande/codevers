import React, { useEffect, useReducer, useState } from "react";

const Dasboard = () => {
  const [user, setUser] = useState([]);
  const [inputVal, setInputVal] = useState("");

  const [currentPage, setCurrentPage] = useState(1);

  const getData = async () => {
    try {
      const res = await fetch("https://jsonplaceholder.typicode.com/posts");
      const data = await res.json();
      setUser(data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getData();
  }, []);

  const filteredData = user.filter((item) =>
    item.title.toLowerCase().includes(inputVal.toLowerCase()),
  );

  const userPerPage = 6;

  const lastIndex = currentPage * userPerPage;
  const firstIndex = lastIndex - userPerPage;

  const currentUser = filteredData.slice(firstIndex, lastIndex);

  const totalPage = Math.ceil(user.length / userPerPage);

  const handlePrev = () => {
    setCurrentPage((prev) => prev - 1);
  };

  const handleCurrentPage = (page) => {
    setCurrentPage(page);
  };

  const handleNext = () => {
    setCurrentPage((prev) => prev + 1);
  };

  const handleChange = (e) => {
    setInputVal(e.target.value);
  };

  return (
    <>
      <div>
        <div className="my-10 flex justify-center">
          <input
            type="text"
            value={inputVal}
            onChange={(e) => handleChange(e)}
            className="border "
            placeholder="Search user"
          />
        </div>
        <div className="grid grid-cols-3 gap-5">
          {currentUser.map((item) => {
            return (
              <div className="border p-5">
                <h1>{item.id}</h1>
                <h1>{item.title}</h1>
                <h1>{item.body}</h1>
              </div>
            );
          })}
        </div>

        {!inputVal && (
          <div className="mt-10 flex gap-3 justify-center mb-10">
            <button
              className={`px-2 border disabled:opacity-50 ${currentPage === 1 ? "cursor-not-allowed" : "cursor-pointer"}`}
              disabled={currentPage === 1}
              onClick={handlePrev}
            >
              Prev
            </button>
            {Array.from({ length: totalPage }, (_, index) => (
              <button
                className={`px-2 border ${currentPage === index + 1 ? "bg-amber-300 cursor-pointer" : ""}`}
                onClick={() => handleCurrentPage(index + 1)}
              >
                {index + 1}
              </button>
            ))}
            <button
              className={`px-2 border disabled:opacity-50 ${currentPage === totalPage ? "cursor-not-allowed" : "cursor-pointer"}`}
              onClick={handleNext}
              disabled={currentPage === totalPage}
            >
              Next
            </button>
          </div>
        )}
      </div>
    </>
  );
};

export default Dasboard;
