import { render, screen } from "@testing-library/react";

import UsersList from "./UsersList";

const renderComponent = () => {
  const users = [
    { name: "Garik", email: "garik@mail.com" },
    { name: "Anna", email: "anna@mail.com" },
  ];

  render(<UsersList users={users} />);

  return { users };
};

test("should render one row per user", () => {
  const { users } = renderComponent();
  // Get all rows
  const allRows = screen.getAllByRole("row");

  // First row is header (<thead>), rest are tbody rows
  const tbodyRows = allRows.slice(1);

  expect(tbodyRows).toHaveLength(users.length);
  // screen.logTestingPlaygroundURL()
});

test("should render email and name for each user", () => {
  const { users } = renderComponent();

  users.forEach((user) => {
    const nameCell = screen.getByRole("cell", { name: user.name });
    const emailCell = screen.getByRole("cell", { name: user.email });

    expect(nameCell).toBeInTheDocument();
    expect(emailCell).toBeInTheDocument();
  });
});
