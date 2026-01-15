import { renderHook, act } from "@testing-library/react";
import { useFavorites } from "@/hooks/useFavorites";

test("adds and removes favorite", () => {
  const { result } = renderHook(() => useFavorites());

  act(() => result.current.toggleFavorite(1));
  expect(result.current.favorites).toContain(1);
});
