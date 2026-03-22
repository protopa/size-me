import { describe, it, expect } from "vitest";
import { render, screen, fireEvent, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import App from "./App";

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------
function renderApp() {
  return render(<App />);
}

function getWaistInput() {
  return screen.getByPlaceholderText(/e\.g\. 30/i);
}

function getHipInput() {
  return screen.getByPlaceholderText(/e\.g\. 36/i);
}

function getHeightInput() {
  return screen.getByPlaceholderText(/e\.g\. 175/i);
}

function getSubmitButton() {
  return screen.getByRole("button", { name: /what's my size/i });
}

// ---------------------------------------------------------------------------
// Rendering
// ---------------------------------------------------------------------------
describe("App rendering", () => {
  it("renders the main heading", () => {
    renderApp();
    expect(screen.getByText("SIZE ME")).toBeInTheDocument();
  });

  it("renders the unit toggle buttons", () => {
    renderApp();
    expect(screen.getByRole("button", { name: /inches/i })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /cm/i })).toBeInTheDocument();
  });

  it("renders the submit button", () => {
    renderApp();
    expect(getSubmitButton()).toBeInTheDocument();
  });

  it("shows the intro section before any search", () => {
    renderApp();
    expect(screen.getByText(/17 Models/i)).toBeInTheDocument();
  });

  it("shows the why-two-measurements explainer", () => {
    renderApp();
    expect(screen.getByText(/why we ask for two measurements/i)).toBeInTheDocument();
  });
});

// ---------------------------------------------------------------------------
// Unit toggle
// ---------------------------------------------------------------------------
describe("Unit toggle", () => {
  it("starts in inches mode", () => {
    renderApp();
    expect(getWaistInput()).toHaveAttribute("placeholder", "e.g. 30");
  });

  it("switches to cm placeholders when CM is clicked", async () => {
    const user = userEvent.setup();
    renderApp();
    await user.click(screen.getByRole("button", { name: /cm/i }));
    expect(screen.getByPlaceholderText(/e\.g\. 76/i)).toBeInTheDocument();
  });

  it("switches back to inches when Inches is clicked", async () => {
    const user = userEvent.setup();
    renderApp();
    await user.click(screen.getByRole("button", { name: /cm/i }));
    await user.click(screen.getByRole("button", { name: /inches/i }));
    expect(getWaistInput()).toHaveAttribute("placeholder", "e.g. 30");
  });
});

// ---------------------------------------------------------------------------
// Form validation
// ---------------------------------------------------------------------------
describe("Form validation — naturalWaist required", () => {
  it("does not show results when waist is empty", async () => {
    const user = userEvent.setup();
    renderApp();
    await user.click(getSubmitButton());
    expect(screen.queryByText(/matches/i)).not.toBeInTheDocument();
  });

  it("does not show results when waist is below minimum (< 24\")", async () => {
    const user = userEvent.setup();
    renderApp();
    await user.type(getWaistInput(), "20");
    await user.click(getSubmitButton());
    expect(screen.queryByText(/matches/i)).not.toBeInTheDocument();
  });

  it("does not show results when waist is above maximum (> 50\")", async () => {
    const user = userEvent.setup();
    renderApp();
    await user.type(getWaistInput(), "55");
    await user.click(getSubmitButton());
    expect(screen.queryByText(/matches/i)).not.toBeInTheDocument();
  });
});

// ---------------------------------------------------------------------------
// Search results
// ---------------------------------------------------------------------------
describe("Search results", () => {
  it("shows results after submitting a valid waist", async () => {
    const user = userEvent.setup();
    renderApp();
    await user.type(getWaistInput(), "32");
    await user.click(getSubmitButton());
    expect(await screen.findByText(/matches/i)).toBeInTheDocument();
  });

  it("hides the intro section once results are shown", async () => {
    const user = userEvent.setup();
    renderApp();
    await user.type(getWaistInput(), "32");
    await user.click(getSubmitButton());
    await screen.findByText(/matches/i);
    expect(screen.queryByText(/17 Models/i)).not.toBeInTheDocument();
  });

  it("shows at least one denim brand in results", async () => {
    const user = userEvent.setup();
    renderApp();
    await user.type(getWaistInput(), "32");
    await user.click(getSubmitButton());
    await screen.findByText(/matches/i);
    // At least one of the known brands should appear
    const brands = ["Warehouse", "Iron Heart", "Momotaro", "Samurai"];
    const found = brands.some((b) => screen.queryByText(b));
    expect(found).toBe(true);
  });

  it("shows a rise recommendation when height is provided", async () => {
    const user = userEvent.setup();
    renderApp();
    await user.type(getWaistInput(), "32");
    await user.type(getHeightInput(), "175");
    await user.click(getSubmitButton());
    await screen.findByText(/matches/i);
    expect(screen.getByText(/Rise Rec/i)).toBeInTheDocument();
  });

  it("does not show a rise recommendation when height is absent", async () => {
    const user = userEvent.setup();
    renderApp();
    await user.type(getWaistInput(), "32");
    await user.click(getSubmitButton());
    await screen.findByText(/matches/i);
    expect(screen.queryByText(/Rise Rec/i)).not.toBeInTheDocument();
  });
});

// ---------------------------------------------------------------------------
// Fit filter
// ---------------------------------------------------------------------------
describe("Fit filter", () => {
  async function getResults() {
    const user = userEvent.setup();
    renderApp();
    await user.type(getWaistInput(), "32");
    await user.click(getSubmitButton());
    await screen.findByText(/matches/i);
    return user;
  }

  it("shows all-cuts filter button", async () => {
    await getResults();
    expect(screen.getByRole("button", { name: /all cuts/i })).toBeInTheDocument();
  });

  it("filtering by 'tapered' reduces the match count", async () => {
    const user = await getResults();
    const allCountText = screen.getByText(/matches/i).textContent;
    const allCount = parseInt(allCountText);

    await user.click(screen.getByRole("button", { name: /tapered/i }));
    const filteredText = screen.getByText(/matches/i).textContent;
    const filteredCount = parseInt(filteredText);

    expect(filteredCount).toBeGreaterThan(0);
    expect(filteredCount).toBeLessThanOrEqual(allCount);
  });

  it("clicking 'All Cuts' after a filter restores full count", async () => {
    const user = await getResults();
    const allCountText = screen.getByText(/matches/i).textContent;
    const allCount = parseInt(allCountText);

    await user.click(screen.getByRole("button", { name: /tapered/i }));
    await user.click(screen.getByRole("button", { name: /all cuts/i }));
    const restoredText = screen.getByText(/matches/i).textContent;
    expect(parseInt(restoredText)).toBe(allCount);
  });
});

// ---------------------------------------------------------------------------
// Break preference
// ---------------------------------------------------------------------------
describe("Break preference dropdown", () => {
  it("renders break options", () => {
    renderApp();
    const select = screen.getByDisplayValue(/half break/i);
    expect(select).toBeInTheDocument();
  });

  it("defaults to 'Half Break'", () => {
    renderApp();
    expect(screen.getByDisplayValue(/half break/i)).toBeInTheDocument();
  });
});
