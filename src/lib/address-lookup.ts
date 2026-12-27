/**
 * Suggests addresses under a text field while a street address is typed. The
 * field stays a plain text box: if a lookup fails or finds nothing, whatever
 * was typed is sent as it is.
 */
export function suggestAddresses(inputId: string, menuId: string, listId: string) {
  const input = document.getElementById(inputId) as HTMLInputElement | null;
  const menu = document.getElementById(menuId);
  const list = document.getElementById(listId);
  if (!input || !menu || !list) return;

  let timer = 0;
  let request: AbortController | undefined;
  let chosen = "";
  let active = -1;

  input.setAttribute("role", "combobox");
  input.setAttribute("aria-autocomplete", "list");
  input.setAttribute("aria-controls", listId);
  input.setAttribute("aria-expanded", "false");

  const options = () => [...list.children] as HTMLElement[];

  const highlight = (index: number) => {
    active = index;
    options().forEach((option, i) => option.setAttribute("aria-selected", String(i === index)));
    if (index < 0) input.removeAttribute("aria-activedescendant");
    else input.setAttribute("aria-activedescendant", `${listId}-${index}`);
  };

  const show = (addresses: string[]) => {
    list.replaceChildren(
      ...addresses.map((address, i) => {
        const option = document.createElement("li");
        option.id = `${listId}-${i}`;
        option.setAttribute("role", "option");
        option.className =
          "flex min-h-12 cursor-pointer items-center border-b border-line px-4 py-2 text-navy hover:bg-soft-tint aria-selected:bg-soft-tint";
        option.textContent = address;
        option.addEventListener("click", () => choose(address));
        return option;
      }),
    );
    highlight(-1);
    menu.hidden = addresses.length === 0;
    input.setAttribute("aria-expanded", String(!menu.hidden));
  };

  const close = () => {
    clearTimeout(timer);
    request?.abort();
    show([]);
  };

  const choose = (address: string) => {
    input.value = chosen = address;
    close();
  };

  const look = async () => {
    const mine = (request = new AbortController());
    try {
      const res = await fetch(`/api/addresses?q=${encodeURIComponent(input.value.trim())}`, { signal: mine.signal });
      const body = (await res.json()) as { suggestions?: string[] };
      if (!mine.signal.aborted) show(body.suggestions ?? []);
    } catch {
      if (!mine.signal.aborted) close();
    }
  };

  input.addEventListener("input", () => {
    clearTimeout(timer);
    request?.abort();
    const text = input.value.trim();
    // Only street addresses are looked up. City names have their own list.
    if (text.length < 6 || !/^\d+\w?\s+\S/.test(text) || (chosen && text.startsWith(chosen))) return close();
    timer = window.setTimeout(look, 350);
  });

  input.addEventListener("keydown", (e) => {
    const count = options().length;
    if (menu.hidden || !count) return;
    if (e.key === "ArrowDown") highlight((active + 1) % count);
    else if (e.key === "ArrowUp") highlight(active <= 0 ? count - 1 : active - 1);
    else if (e.key === "Enter" && active >= 0) choose(options()[active].textContent ?? "");
    else if (e.key === "Escape") close();
    else return;
    e.preventDefault();
  });

  // Pressing an option keeps the focus in the field, so the list is still there for the click.
  list.addEventListener("mousedown", (e) => e.preventDefault());
  input.addEventListener("blur", (e) => {
    if (!menu.contains(e.relatedTarget as Node | null)) close();
  });
  input.form?.addEventListener("submit", close);
}
