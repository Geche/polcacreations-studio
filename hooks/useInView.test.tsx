import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, act } from "@testing-library/react";
import { useInView } from "@/hooks/useInView";

let observeCb: ((entries: Partial<IntersectionObserverEntry>[]) => void) | null = null;
const observe = vi.fn();
const unobserve = vi.fn();

beforeEach(() => {
  observeCb = null;
  observe.mockClear();
  unobserve.mockClear();
  vi.stubGlobal(
    "IntersectionObserver",
    class {
      constructor(cb: (entries: Partial<IntersectionObserverEntry>[]) => void) {
        observeCb = cb;
      }
      observe = observe;
      unobserve = unobserve;
      disconnect = vi.fn();
    },
  );
});

function Probe() {
  const { ref, inView } = useInView<HTMLDivElement>();
  return (
    <div ref={ref} data-testid="probe" className={inView ? "is-visible" : ""}>
      {inView ? "visible" : "hidden"}
    </div>
  );
}

describe("useInView", () => {
  it("starts hidden and observes the node", () => {
    render(<Probe />);
    expect(screen.getByTestId("probe")).toHaveTextContent("hidden");
    expect(observe).toHaveBeenCalledTimes(1);
  });

  it("becomes visible once intersecting and unobserves", () => {
    render(<Probe />);
    act(() => {
      observeCb!([{ isIntersecting: true }]);
    });
    expect(screen.getByTestId("probe")).toHaveTextContent("visible");
    expect(unobserve).toHaveBeenCalledTimes(1);
  });
});
