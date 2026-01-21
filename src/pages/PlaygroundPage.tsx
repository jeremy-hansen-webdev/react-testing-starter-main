import React from "react";
import ExpandableText from "../components/ExpandableText";
const words = "a".repeat(500
  
);
const PlaygroundPage = () => {
  return (
    <div>
      <ExpandableText text={words} />
    </div>
  );
};

export default PlaygroundPage;
