import { CheckCircle, CheckCircle2 } from "lucide-react";
import codeimg from "../assets/code.jpg";
import { checklistItems } from "../constants";

const Workflow = () => {
  return (
    <div className="mt-20">
      <h1 className="tracking-wide text-3xl sm:text-5xl lg:6xl text-center mt-6">
        Accelerate your
        <span className=" from-orange-500 to-orange-800 text-transparent bg-clip-text">
          {" "}
          coding work
        </span>
      </h1>
      <div className="flex flex-wrap justify-center">
        <div className="mt-10 p-2 w-full lg:w-1/2">
          <img src={codeimg} alt="" />
        </div>

        <div className="p-12 w-full lg:w-1/2">
          {checklistItems.map((item, index) => (
            <div key={index} className="flex mb-12">
              <div className="text-green-400 mx-6 bg-neutral-900 h-10 w-10 p-2 justify-center items-center rounded-full">
                <CheckCircle2 />
              </div>
              <div className="mt-1 mb-2 text-xl">
                <h5>{item.title}</h5>
                <p className="text-neutral-500 text-md">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Workflow;
