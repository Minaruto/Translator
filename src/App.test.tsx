import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, expect, test, vi } from "vitest";
import { App } from "./App";
import { getAppInfo } from "./appInfo";

vi.mock("./appInfo");

afterEach(cleanup);

test("shows the version reported by the Rust side", async () => {
  vi.mocked(getAppInfo).mockResolvedValue({
    name: "Translator",
    version: "1.2.3",
  });

  render(<App />);

  expect(await screen.findByText("Version 1.2.3")).toBeTruthy();
});

test("tells the user when the Rust side does not answer", async () => {
  vi.mocked(getAppInfo).mockRejectedValue(new Error("no backend"));

  render(<App />);

  expect(await screen.findByText(/could not start properly/)).toBeTruthy();
});
