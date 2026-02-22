import React from "react";
import { useSelector } from "react-redux";
import JobCard from "../components/JobCard";

const FeatureJobs = () => {
  const jobs = useSelector((state) => state.job.jobsData);
  console.log(jobs, "jobs");

  return (
    <div className="mt-5">
      {/* Heading */}
      <h1 className="text-center text-6xl mb-7">Featured Jobs</h1>

      {/* Job Cards Container */}
      <div className="max-w-7xl mx-auto flex flex-wrap justify-center gap-6 px-4">
        {jobs.slice(0, 3).map((j) => (
          <div
            key={j?.id}
            className="w-full sm:w-[45%] lg:w-[30%] min-h-50"
          >
            <JobCard data={j} />
          </div>
        ))}
      </div>
    </div>
  );
};

export default FeatureJobs;