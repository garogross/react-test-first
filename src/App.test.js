import { render, screen } from "@testing-library/react";
import App from "./App";
import userEvent from "@testing-library/user-event";

test("should receive a new user and display it on a list", () => {
  render(<App />);
  const nameInput = screen.getByRole("textbox", { name: /name/i });
  const emailInput = screen.getByRole("textbox", { name: /email/i });
  const button = screen.getByRole("button");

  userEvent.click(nameInput);

  userEvent.keyboard("Jane");

  userEvent.click(emailInput);

  userEvent.keyboard("jane@mail.com");

  userEvent.click(button);

  const nameCell = screen.getByRole("cell", { name: "Jane" });
  const emailCell = screen.getByRole("cell", { name: "jane@mail.com" });

  expect(nameCell).toBeInTheDocument();
  expect(emailCell).toBeInTheDocument();
});
