import React from "react";
import { useSelector } from "react-redux";
import JobsDetail from "./JobsDetail";

const JobsDetailPage = () => {
  const jobs = useSelector((state) => state?.job?.jobsData);
  console.log(jobs, "jobsdetail");
  
  return (
    <div>
      <div>
        {jobs.map((job) => (
          <div key={job?.id}>
            <JobsDetail data={job}/>
          </div>
        ))}
      </div>
    </div>
  );
};

export default JobsDetailPage;
