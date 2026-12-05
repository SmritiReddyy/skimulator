import { fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import UploadForm from "./UploadForm";

const pdf = () => new File(["%PDF-1.4"], "resume.pdf", { type: "application/pdf" });

function setup(loading = false) {
  const onSubmit = vi.fn();
  const utils = render(<UploadForm loading={loading} onSubmit={onSubmit} />);
  const input = utils.container.querySelector<HTMLInputElement>('input[type="file"]')!;
  return { onSubmit, input };
}

describe("UploadForm", () => {
  it("keeps submit disabled until a file is chosen", () => {
    setup();
    expect(screen.getByRole("button", { name: /analyze resume/i })).toBeDisabled();
  });

  it("submits a browsed file with the job description", async () => {
    const user = userEvent.setup();
    const { onSubmit, input } = setup();
    const file = pdf();

    await user.upload(input, file);
    await user.type(screen.getByLabelText(/job description/i), "Python, FastAPI");
    await user.click(screen.getByRole("button", { name: /analyze resume/i }));

    expect(screen.getByText("resume.pdf")).toBeInTheDocument();
    expect(onSubmit).toHaveBeenCalledWith(file, "Python, FastAPI");
  });

  it("accepts a dropped file", () => {
    const { onSubmit } = setup();
    const file = pdf();
    const zone = screen.getByText(/drop your resume here/i).closest('[role="button"]')!;

    fireEvent.dragOver(zone);
    fireEvent.drop(zone, { dataTransfer: { files: [file] } });
    fireEvent.click(screen.getByRole("button", { name: /analyze resume/i }));

    expect(onSubmit).toHaveBeenCalledWith(file, "");
  });

  it("disables the button and shows progress while loading", async () => {
    const user = userEvent.setup();
    const { onSubmit, input } = setup(true);
    await user.upload(input, pdf());

    const button = screen.getByRole("button", { name: /analyzing/i });
    expect(button).toBeDisabled();
    await user.click(button);
    expect(onSubmit).not.toHaveBeenCalled();
  });
});
