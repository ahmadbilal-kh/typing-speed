import { render, screen, fireEvent } from "@testing-library/react";
import App from "./App";
const passage =
  "Success is not about how fast you move but how consistently you work toward your goals. Every small step takes you closer to achieving something great.";
test("starts, corrects and completes the passage", () => {
  render(<App />);
  const field = screen.getByLabelText(/your text/i);
  expect(field).toBeDisabled();
  fireEvent.click(screen.getByRole("button", { name: /start test/i }));
  expect(field).toBeEnabled();
  fireEvent.change(field, { target: { value: "X" } });
  expect(screen.queryByText(/passage complete/i)).not.toBeInTheDocument();
  fireEvent.change(field, { target: { value: passage } });
  expect(screen.getByText(/passage complete/i)).toBeInTheDocument();
  expect(field).toBeDisabled();
});
test("reset clears input and returns to ready", () => {
  render(<App />);
  fireEvent.click(screen.getByRole("button", { name: /start test/i }));
  const field = screen.getByLabelText(/your text/i);
  fireEvent.change(field, { target: { value: "Success" } });
  fireEvent.click(screen.getByRole("button", { name: /^reset$/i }));
  expect(field).toHaveValue("");
  expect(field).toBeDisabled();
  expect(
    screen.getByRole("button", { name: /start test/i }),
  ).toBeInTheDocument();
});
test("blocks paste and drop", () => {
  render(<App />);
  fireEvent.click(screen.getByRole("button", { name: /start test/i }));
  const field = screen.getByLabelText(/your text/i);
  expect(fireEvent.paste(field)).toBe(false);
  expect(fireEvent.drop(field)).toBe(false);
});
