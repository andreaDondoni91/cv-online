import React from "react";
import { render, screen, within } from "@testing-library/react";
import Projects from "./Projects";

const card = (title) => screen.getByRole("heading", { level: 3, name: title }).closest("article");

describe("Projects", () => {
  it("renders every project", () => {
    render(<Projects />);
    expect(screen.getAllByRole("article")).toHaveLength(3);
    expect(screen.getByRole("heading", { level: 3, name: "Switchback" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { level: 3, name: "Eventi della settimana" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { level: 3, name: "Questo portfolio" })).toBeInTheDocument();
  });

  it("links Switchback to its recorded demo, which works without API quota, and marks its repo as private", () => {
    render(<Projects />);
    const switchback = within(card("Switchback"));
    expect(switchback.getByRole("link", { name: /guarda la demo/i })).toHaveAttribute(
      "href",
      "https://switchback-trip.vercel.app/?demo"
    );
    expect(switchback.getByText("repo privato")).toBeInTheDocument();
  });

  it("links the events app to its live deploy and marks its repo as private", () => {
    render(<Projects />);
    const events = within(card("Eventi della settimana"));
    expect(events.getByRole("link", { name: /apri l'app/i })).toHaveAttribute(
      "href",
      "https://events-silk-one.vercel.app/"
    );
    expect(events.getByText("repo privato")).toBeInTheDocument();
  });

  it("links the portfolio to its real repository and doesn't mark it private", () => {
    render(<Projects />);
    const portfolio = within(card("Questo portfolio"));
    expect(portfolio.getByRole("link", { name: /vedi il repo/i })).toHaveAttribute(
      "href",
      "https://github.com/andreaDondoni91/cv-online"
    );
    expect(portfolio.queryByText("repo privato")).not.toBeInTheDocument();
  });

  it("opens every project link safely in a new tab and never renders a dead '#' link", () => {
    render(<Projects />);
    screen.getAllByRole("link").forEach((link) => {
      expect(link.getAttribute("href")).not.toBe("#");
      expect(link).toHaveAttribute("target", "_blank");
      expect(link.getAttribute("rel")).toEqual(expect.stringContaining("noopener"));
    });
  });
});
