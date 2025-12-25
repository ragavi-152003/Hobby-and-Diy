import React, { useState } from "react";
import CloseIcon from "@mui/icons-material/Close";

const TopBar = () => {
  const [show, setShow] = useState(true);

  if (!show) return null;

  return (
    <div
      className="topbar d-flex align-items-center justify-content-center position-relative"
    >
      <span className="topbar-text">
        Get 5% Discount For Your First Order
      </span>

      <CloseIcon
        className="topbar-close"
        onClick={() => setShow(false)}
      />
    </div>
  );
};

export default TopBar;
