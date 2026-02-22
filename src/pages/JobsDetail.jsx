import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { getLogo, timeAgo } from "../utils/constants";
import { Bookmark, Building, Laptop, MapPin, User } from "lucide-react";
import { useParams } from "react-router-dom";
import { addToCollection } from "../redux/savedJobSlice";

const JobsDetail = () => {
  const jobs = useSelector((state) => state?.job?.jobsData);
  console.log(jobs, "jobsdetail");

  const { id } = useParams();
  console.log(id, "id");

  const data = jobs?.find((job) => job?.id === id);

  const plainText = data?.text
    ?.replace(/<br\s*\/?>/gi, "\n") // convert <br> to new line
    ?.replace(/<[^>]+>/g, "");

  const dispatch = useDispatch();

  const handleSaveJobs = () => {
    dispatch(addToCollection(data));
  };

  if (!data) return <h2>Loading....</h2>;

  return (
    <>
      <div className="max-w-4xl mx-auto shadow-sm mt-10">
        <div className="flex justify-center">
          <div className="flex justify-between w-full bg-green-50 p-5">
            <div className="flex items-center gap-4">
              <img src={getLogo(data)} alt="" className="rounded-md" />
              <div className="flex flex-col">
                <h3 className="text-2xl">{data?.role}</h3>
                <div className="flex items-center gap-1">
                  <Building size={15} />
                  <h4>{data?.company_name}</h4>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="border rounded-full w-8 h-8 px-1 py-1 flex justify-center cursor-pointer">
                <Bookmark onClick={handleSaveJobs} />
              </div>
              <button className="px-5 py-2 bg-[#10B981] text-white rounded-md">
                Apply
              </button>
            </div>
          </div>
        </div>
        <div className="flex flex-col w-full mx-auto bg-green-50 p-5 gap-2">
          {data?.location && (
            <div className="flex items-center gap-2">
              <MapPin size={15} />
              <h4>{data?.location}</h4>
            </div>
          )}
          {data?.company_num_employees && (
            <div className="flex items-center gap-2">
              <User size={15} />
              <h4>{data?.company_num_employees}</h4>
            </div>
          )}
          {data?.employment_type && (
            <div className="flex items-center gap-2">
              <Laptop size={15} />
              <h4 className="text-md">{data?.employment_type}</h4>
            </div>
          )}

          <hr className="mt-4" />
          <div className="mt-8 flex flex-col">
            <h2 className="text-xl font-light">Job Description</h2>
            {/* <h4 className="text-md py-3">{data?.text}</h4> */}
            <p className="whitespace-pre-line text-md py-3">{plainText}</p>
            {data?.keywords && <span>{data?.keywords.join(" , ")}</span>}
            {data?.source && <span>{data?.source}</span>}
            {data?.company_num_employees && (
              <span>No of Empployees: {data?.company_num_employees}</span>
            )}
            {data?.date_posted && (
              <span className="mt-5">{timeAgo(data?.date_posted)}</span>
            )}
          </div>
        </div>
      </div>
    </>
  );
};

export default JobsDetail;
