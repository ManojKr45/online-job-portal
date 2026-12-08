
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";

function JobCard({ id, title, company, location, salary, type }) {
  const navigate = useNavigate();

  return (
    <div className="border rounded-xl p-5 hover:shadow-md transition">

      <div className="flex justify-between items-start">
        <div>
          <h2 className="text-lg font-semibold">{title}</h2>
          <p className="text-sm text-gray-500 mt-1">{company}</p>
        </div>

        <span className="text-xs bg-gray-100 px-3 py-1 rounded-full">
          {type}
        </span>
      </div>

      <div className="flex flex-wrap gap-4 mt-5 text-sm text-gray-500">
        <span>{location}</span>
        <span>{salary}</span>
      </div>

      <div className="mt-5">
        <Button
          variant="outline"
          className="w-full"
          onClick={() => navigate(`/job/${id}`)}
        >
          View Details
        </Button>
      </div>

    </div>
  );
}

export default JobCard;
