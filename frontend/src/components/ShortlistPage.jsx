import React, { useState } from "react";
import Shortlist from "./Shortlist";
import PDFReport from "./PDFReport";

const ShortlistPage = () => {
  const [shortlist, setShortlist] = useState([]);

  return (
    <div style={{ display: "flex", gap: "20px", padding: "20px", flexWrap: "wrap" }}>
      {/* Shortlist panel */}
      <div style={{ flex: 1, minWidth: "300px" }}>
        <Shortlist shortlist={shortlist} setShortlist={setShortlist} />
      </div>

      {/* PDF Report panel */}
      <div style={{ flex: 1, minWidth: "300px" }}>
        <PDFReport shortlist={shortlist} />
      </div>
    </div>
  );
};

export default ShortlistPage;
