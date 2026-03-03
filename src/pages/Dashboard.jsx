import React, { useEffect, useReducer, useState } from "react";

const Dasboard = () => {
  const [user, setUser] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const userPerPage = 6;

  const lastIndex = currentPage * userPerPage;
  const firstIndex = lastIndex - userPerPage;

  const currentUser = user.slice(firstIndex, lastIndex);

  const totalPage = Math.ceil(user.length / userPerPage);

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

  const handlePrev = () => {
    setCurrentPage((prev) => prev - 1);
  };

  const handleCurrentPage = (page) => {
    setCurrentPage(page);
  };

  const handleNext = () => {
    setCurrentPage((prev) => prev + 1);
  };

  return (
    <>
      <div>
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

        <div className="mt-10 flex gap-3 justify-center mb-10">
          <button className="px-2 border" onClick={handlePrev}>
            Prev
          </button>
          {Array.from({ length: totalPage }, (_, index) => (
            <button
              className="px-2 border"
              onClick={() => handleCurrentPage(index + 1)}
            >
              {index + 1}
            </button>
          ))}
          <button
            className={`px-2 border`}
            onClick={handleNext}
            disable={currentPage === totalPage}
          >
            Next
          </button>
        </div>
      </div>
    </>
  );
};

export default Dasboard;
