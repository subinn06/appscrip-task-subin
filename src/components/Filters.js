import React, { useState } from "react";

const BLOCKS = [
  "IDEAL FOR",
  "OCCASION",
  "WORK",
  "FABRIC",
  "SEGMENT",
  "SUITABLE FOR",
  "RAW MATERIALS",
  "PATTERN"
];

const OPTIONS = ["Men", "Women", "Baby & Kids"];

const Filters = ({ onClear = () => {} }) => {
  const [openBlocks, setOpenBlocks] = useState({});
  const [checkedTop, setCheckedTop] = useState(false);

  function toggleBlock(name) {
    setOpenBlocks((prev) => ({ ...prev, [name]: !prev[name] }));
  }

  return (
    <div className="filters-left">
      <label className="custom-checkbox">
        <input
          type="checkbox"
          checked={checkedTop}
          onChange={(e) => setCheckedTop(e.target.checked)}
        />
        <span>CUSTOMIZABLE</span>
      </label>

      <hr />

      {BLOCKS.map((block) => {
        const isOpen = openBlocks[block];

        return (
          <div key={block} className="filter-block">
            <div
              className="filter-block-header"
              onClick={() => toggleBlock(block)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => e.key === "Enter" && toggleBlock(block)}
            > 
              <div>
              <h4 style={{ fontSize: '15px'}}>{block}</h4>
              <p className="muted">All</p>
              </div>
            
              <div className="filter-right">
                <div className={`chev ${isOpen ? "open" : ""}`}>▾</div>
              </div>
            </div>

            {isOpen && (
              <div className="filter-contents">
                <button className="unselect-btn">Unselect all</button>

                <div className="filter-options">
                  {OPTIONS.map((opt) => (
                    <label key={opt}>
                      <input type="checkbox" />
                      <span>{opt}</span>
                    </label>
                  ))}
                </div>
              </div>
            )}
            <hr />
          </div>
        );
      })}
    </div>
  );
}

export default Filters;