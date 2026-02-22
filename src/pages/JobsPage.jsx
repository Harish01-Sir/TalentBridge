import React from "react";
import { useDispatch, useSelector } from "react-redux";
import JobCard from "../components/JobCard";
import { NavLink } from "react-router-dom";
import { applyFilters, setLocation, setSearchValue } from "../redux/jobsSlice";


const JobsPage = () => {
  const jobs = useSelector((state) => state.job.jobsData);
  console.log(jobs);

  const { searchValue, location, appliedSearch, appliedLocation } = useSelector(
    (state) => state.job,
  );

  const dispatch = useDispatch();

  const filteredData = jobs.filter((j) => {
    const role = (j?.role || "").toLowerCase().replace(/[^a-z]/g, "");
    const jobLocation = (j?.location || "")
      .toLowerCase()
      .replace(/[^a-z]/g, "");

    const searchText = (appliedSearch || "")
      .toLowerCase()
      .replace(/[^a-z]/g, "");

    const locationText = (appliedLocation || "")
      .toLowerCase()
      .replace(/[^a-z]/g, "");

    const roleMatch = searchText ? role.includes(searchText) : true;
    const locationMatch = locationText
      ? jobLocation.includes(locationText)
      : true;

    return roleMatch && locationMatch;
  });

  return (
    <div className="py-10">
      <div className="flex">
        <h1 className="px-35 text-4xl">All Job Listings</h1>
        <div>
          <input
            value={searchValue}
            onChange={(e) => dispatch(setSearchValue(e.target.value))}
            type="text"
            placeholder="Search by Role"
            className="bg-[#25282C] px-5 py-2 text-white rounded-tl-md rounded-bl-md border-r outline-none drop-shadow-xl"
          />
          <input
            value={location}
            onChange={(e) => dispatch(setLocation(e.target.value))}
            placeholder="Search by Location"
            className="bg-[#25282C] px-5 py-2 text-white outline-none drop-shadow-xl"
          />
          <button
            className="bg-[#10B981] text-white px-8 py-2 rounded-tr-md rounded-br-md cursor-pointer"
            onClick={() => dispatch(applyFilters())}
          >
            Search
          </button>
        </div>
      </div>
      <div className="max-w-7xl flex flex-wrap mx-auto justify-center gap-5">
        {filteredData.length > 0 &&
          filteredData.map((job) => (
            <div key={job?.id}>
            <NavLink to={`/jobs/${job?.id}`} className="w-1/3">
              <JobCard data={job} />
            </NavLink>
            </div>
          ))}
      </div>
    </div>
  );
};

export default JobsPage;
