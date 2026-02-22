import React from "react";
import { getLogo, timeAgo } from "../utils/constants";
import { Building2, ChartPie, Laptop, MapPin } from "lucide-react";
import { removeFromCollection } from "../redux/savedJobSlice";
import { useDispatch } from "react-redux";


const CollectionCard = ({ data }) => {
    console.log(data,"data");
    

    const dispatch = useDispatch()

    const handleRemoveJob = () => {
        dispatch(removeFromCollection(data?.id))
    }

  return (
    <div>
      <div className="max-w-7xl mx-auto flex flex-wrap gap-4">
        <div className="flex w-full">
          <div className="border border-green-50 bg-[#D0E7D2] rounded-2xl px-6 py-3 w-100 sm:1/2 lg:1/4 hover:scale-105 transition-all mb-5 mx-auto mt-10 min-h-55">
            <div className="flex items-center gap-2">
              <div>
                <img src={getLogo(data)} alt="" className="w-10 rounded-full" />
              </div>
              <div>
                <h4 className="text-md">{data?.role}</h4>
                <h5 className="text-md">{data?.company_name}</h5>
              </div>
            </div>
            <div className="flex items-center text-sm gap-2 mt-4">
              <Building2 size={15} />
              <span>{data?.company_name}</span>
            </div>
            {data?.location && (
              <div className="flex text-sm items-center gap-2 mt-2">
                <MapPin size={15} />
                <span>{data?.location}</span>
              </div>
            )}

            {data?.keywords && data?.keywords.length > 0 && (
              <div className="flex text-sm items-center gap-2 mt-2">
                <ChartPie size={15} />
                <span>{data?.keywords.join(" , ")}</span>
              </div>
            )}
            {data?.employment_type && (
              <div className="flex text-sm items-center gap-2 mt-2">
                <Laptop size={15} />
                <span>{data?.employment_type}</span>
              </div>
            )}
            {/* <hr className="mt-3"/> */}
            <div className="flex items-center justify-between">
              <h5 className="text-sm mt-3">{timeAgo(data?.date_posted)}</h5>
              <button className="text-sm px-4 py-2 bg-[#10B981] rounded-md text-white" onClick={handleRemoveJob}>Remove</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CollectionCard;
