import React from "react";

const Loading = () => {
  return (
    <div className="flex items-center justify-center w-full h-full min-h-[50vh]">
      <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary-200"></div>
    </div>
  );
};

export default Loading;
