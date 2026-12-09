"use client";

import { useLayoutEffect, useRef, useState } from "react";
import { PropsActions } from "./type";
import { ActionDropdownTheme } from "./theme";

export default function DropdownAction({
  action,
  dropdown,
  variant,
}: PropsActions) {
  const [isOpen, setOpen] = useState(false);
  const refDropdown = useRef<HTMLDivElement | null>(null);
  const initialPosition = {
    positionHorizontal: variant?.positionHorizontal ?? "right",
    positionVertical: variant?.positionVertical ?? "down",
  };
  const [position, setPosition] = useState(initialPosition);

  const theme = ActionDropdownTheme(position);

  const clickAction = () => {
    if (!isOpen) {
      setPosition(initialPosition);
    }
    setOpen((prev) => !prev);
  };

  useLayoutEffect(() => {
    if (isOpen && refDropdown.current) {
      const rectDropdown = refDropdown.current.getBoundingClientRect();
      const { innerWidth, innerHeight } = window;
      setPosition((prev) => {
        let { positionHorizontal, positionVertical } = prev;
        if (
          positionVertical === "down" &&
          innerHeight < rectDropdown.bottom &&
          rectDropdown.height < innerHeight
        ) {
          positionVertical = "up";
        } else if (
          positionVertical === "up" &&
          rectDropdown.top < 0 &&
          rectDropdown.height < innerHeight
        ) {
          positionVertical = "down";
        }
        if (positionHorizontal === "left" && innerWidth < rectDropdown.right) {
          positionHorizontal =
            rectDropdown.width < innerWidth ? "right" : "center";
        } else if (positionHorizontal === "right" && rectDropdown.left < 0) {
          positionHorizontal =
            rectDropdown.width < innerWidth ? "left" : "center";
        }
        if (
          prev.positionHorizontal === positionHorizontal &&
          prev.positionVertical === positionVertical
        ) {
          return prev;
        }
        return { positionHorizontal, positionVertical };
      });
    }
  }, [isOpen]);

  return (
    <div className={theme.base()}>
      <div onClick={clickAction}>{action}</div>
      {isOpen && (
        <div ref={refDropdown} className={theme.dropdown()}>
          {dropdown}
        </div>
      )}
    </div>
  );
}
