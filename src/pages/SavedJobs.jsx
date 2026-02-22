import React from "react";
import { useSelector } from "react-redux";
import JobCard from "../components/JobCard";
import { BrowserRouter } from "react-router-dom";
import CollectionCard from "../components/CollectionCard";

const SavedJobs = () => {
  const collection = useSelector((state) => state.save.items);
  console.log(collection, "collection");

  // if(!collection) return <h2>Loading...</h2>

  return (
    <div className="mt-4">
      <h1 className="text-3xl text-center">Saved Jobs</h1>
      <div className="max-w-7xl mx-auto flex flex-wrap">
        {collection.map((j) => {
          console.log(j, "j");
          return (
            <div key={j.id} className="w-1/3">
              <CollectionCard data={j} />
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default SavedJobs;
