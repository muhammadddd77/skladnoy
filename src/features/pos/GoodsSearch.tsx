import { useEffect, useRef } from "react";
import type { FormEvent } from "react";
import { MagnifyingGlassIcon } from "@phosphor-icons/react";

type Props = {
  search: string;
  onSearch: (search: string) => void;
  onEnter: () => void;
};

export default function GoodsSearch({ search, onSearch, onEnter }: Props) {
  const input = useRef<HTMLInputElement>(null);

  useEffect(() => {
    function перейтиВПоиск(event: KeyboardEvent) {
      if (event.code !== "Slash" || document.activeElement?.tagName === "INPUT") return;

      event.preventDefault();
      input.current?.focus();
    }

    document.addEventListener("keydown", перейтиВПоиск);
    return () => document.removeEventListener("keydown", перейтиВПоиск);
  }, []);

  function нажатьВвод(event: FormEvent) {
    event.preventDefault();
    onEnter();
  }

  return (
    <form onSubmit={нажатьВвод} className="min-w-0 flex-1">
      <label className="field">
        <MagnifyingGlassIcon />
        <input ref={input} type="search" value={search} onChange={(event) => onSearch(event.target.value)} maxLength={100} placeholder="Название или код" aria-label="Название или код" />
      </label>
    </form>
  );
}
