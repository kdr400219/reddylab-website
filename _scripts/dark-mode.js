/*
  manages light/dark mode.
*/

{
  // immediately load saved (or default) mode before page renders
  // The Reddy Lab theme is designed dark-first, so dark is the default.
  // A visitor who has used the toggle keeps their choice; a visitor whose
  // system asks for light gets light.
  const saved = window.localStorage.getItem("dark-mode");
  const prefersLight =
    window.matchMedia?.("(prefers-color-scheme: light)").matches ?? false;
  document.documentElement.dataset.dark = saved ?? (prefersLight ? "false" : "true");

  const onLoad = () => {
    // update toggle button to match loaded mode
    document.querySelector(".dark-toggle").checked =
      document.documentElement.dataset.dark === "true";
  };

  // after page loads
  window.addEventListener("load", onLoad);

  // when user toggles mode button
  window.onDarkToggleChange = (event) => {
    const value = event.target.checked;
    document.documentElement.dataset.dark = value;
    window.localStorage.setItem("dark-mode", value);
  };
}
