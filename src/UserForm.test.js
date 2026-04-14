import { render, screen } from "@testing-library/react";
import UserForm from "./UserForm";
import userEvent from "@testing-library/user-event";

test("should display 2 imputs and 1 button", () => {
  render(<UserForm />);

  const inputs = screen.getAllByRole("textbox");
  const button = screen.getByRole("button");

  expect(inputs).toHaveLength(2);
  expect(button).toBeInTheDocument();
});

test("should call onAddUser with correct arguments", () => {
  const mock = jest.fn();

  render(<UserForm onAddUser={mock} />);

  const nameInput = screen.getByRole("textbox", { name: /name/i });
  const emailInput = screen.getByRole("textbox", { name: /email/i });
  const button = screen.getByRole("button");

  userEvent.click(nameInput);

  userEvent.keyboard("Jane");

  userEvent.click(emailInput);

  userEvent.keyboard("jane@mail.com");

  userEvent.click(button);

  expect(mock).toHaveBeenCalled();
  expect(mock).toHaveBeenCalledWith({ name: "Jane", email: "jane@mail.com" });
});

test("should clear imputs after submit", () => {
  const mock = jest.fn();

  render(<UserForm onAddUser={mock} />);

  const nameInput = screen.getByRole("textbox", { name: /name/i });
  const emailInput = screen.getByRole("textbox", { name: /email/i });
  const button = screen.getByRole("button");

  userEvent.click(nameInput);

  userEvent.keyboard("Jane");

  userEvent.click(emailInput);

  userEvent.keyboard("jane@mail.com");

  userEvent.click(button);

  expect(nameInput).toHaveValue("");
  expect(emailInput).toHaveValue("");
});
