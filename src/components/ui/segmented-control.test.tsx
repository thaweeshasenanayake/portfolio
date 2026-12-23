import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, it, vi } from "vitest";
import { SegmentedControl } from "./segmented-control";

const options = [
  { value: "before", label: "Before" },
  { value: "after", label: "After" },
] as const;

it("reports a new choice but never clears the current one", async () => {
  const onValueChange = vi.fn();
  render(
    <SegmentedControl
      label="Version"
      options={options}
      value="before"
      onValueChange={onValueChange}
    />,
  );

  await userEvent.click(screen.getByText("Before"));
  expect(onValueChange).not.toHaveBeenCalled();

  await userEvent.click(screen.getByText("After"));
  expect(onValueChange).toHaveBeenCalledExactlyOnceWith("after");
});
